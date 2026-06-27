/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ProcessNode, 
  Requirement, 
  DocumentItem, 
  ProcessNote, 
  NodeStatus, 
  ReqStatus, 
  DocStatus 
} from '../types';
import { processGroups, calculateProcessProgress, getProcessCompletionGuide } from '../utils/progress';

interface IsoDrawerProps {
  node: ProcessNode;
  nodes: ProcessNode[];
  requirements: Requirement[];
  documents: DocumentItem[];
  notes: ProcessNote[];
  onClose: () => void;
  onUpdateNode: (updatedNode: ProcessNode) => void;
  
  // Requisitos Actions
  onAddRequirement: (req: Omit<Requirement, 'id'>) => void;
  onUpdateRequirement: (req: Requirement) => void;
  onDeleteRequirement: (id: string) => void;

  // Documentos Actions
  onAddDocument: (doc: Omit<DocumentItem, 'id'>) => void;
  onDeleteDocument: (id: string) => void;

  // Notas Actions
  onAddNote: (note: Omit<ProcessNote, 'id'>) => void;
  onUpdateNote: (note: ProcessNote) => void;
  onDeleteNote: (id: string) => void;
}

export default function IsoDrawer({
  node,
  nodes,
  requirements,
  documents,
  notes,
  onClose,
  onUpdateNode,
  onAddRequirement,
  onUpdateRequirement,
  onDeleteRequirement,
  onAddDocument,
  onDeleteDocument,
  onAddNote,
  onUpdateNote,
  onDeleteNote
}: IsoDrawerProps) {
  const [activeTab, setActiveTab] = useState<'resumen' | 'requisitos' | 'documentos' | 'guia' | 'notas'>('resumen');
  
  // Check if it's a consolidated process group band
  const isGroup = node.id.startsWith('grupo_');
  const groupChildIds = isGroup ? (processGroups.find(g => g.id === node.id)?.childIds || []) : [];

  // --- STATE FOR RESUMEN TAB ---
  const [desc, setDesc] = useState(node.description);
  const [obj, setObj] = useState(node.objective);
  const [resp, setResp] = useState(node.responsible);
  const [lastUpdated, setLastUpdated] = useState(node.lastUpdated);
  const [showResumenSaveMsg, setShowResumenSaveMsg] = useState(false);

  // --- STATE FOR REQUISITOS TAB ---
  const [reqSearch, setReqSearch] = useState('');
  const [reqFilter, setReqFilter] = useState<string>('todos');
  const [showAddReq, setShowAddReq] = useState(false);
  const [newReqName, setNewReqName] = useState('');
  const [newReqDesc, setNewReqDesc] = useState('');
  const [newReqResp, setNewReqResp] = useState('');
  const [newReqStatus, setNewReqStatus] = useState<ReqStatus>(ReqStatus.Pendiente);
  const [newReqDue, setNewReqDue] = useState('2026-12-31');
  const [newReqObs, setNewReqObs] = useState('');
  const [editingReqId, setEditingReqId] = useState<string | null>(null);

  // --- STATE FOR DOCUMENTOS TAB ---
  const [isDragOver, setIsDragOver] = useState(false);
  const [docFeedbackMsg, setDocFeedbackMsg] = useState<string | null>(null);
  const [selectedReqForDoc, setSelectedReqForDoc] = useState<string>('');

  // --- STATE FOR NOTAS TAB ---
  const [newNoteContent, setNewNoteContent] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editNoteContent, setEditNoteContent] = useState('');

  // Sincronizar estados locales al cambiar el nodo activo
  useEffect(() => {
    setDesc(node.description);
    setObj(node.objective);
    setResp(node.responsible);
    setLastUpdated(node.lastUpdated);
    
    // Resetear sub-vistas
    setShowAddReq(false);
    setEditingReqId(null);
    setEditingNoteId(null);
    setNewNoteContent('');
    setDocFeedbackMsg(null);
    setSelectedReqForDoc('');
  }, [node]);

  // Guardar cambios en pestaña Resumen
  const handleSaveResumen = (e: React.FormEvent) => {
    e.preventDefault();
    if (isGroup) return; // groups are read-only consolidations

    onUpdateNode({
      ...node,
      description: desc,
      objective: obj,
      responsible: resp,
      lastUpdated: lastUpdated
    });
    setShowResumenSaveMsg(true);
    setTimeout(() => setShowResumenSaveMsg(false), 3000);
  };

  // Resolve consolidated elements
  const nodeRequirements = isGroup 
    ? requirements.filter(r => groupChildIds.includes(r.processId))
    : requirements.filter(r => r.processId === node.id);

  const nodeDocuments = isGroup
    ? documents.filter(d => groupChildIds.includes(d.processId))
    : documents.filter(d => d.processId === node.id);

  const nodeNotes = isGroup
    ? notes.filter(n => groupChildIds.includes(n.processId))
    : notes.filter(n => n.processId === node.id);

  const progressRes = calculateProcessProgress(node.id, requirements, documents);
  const evidenceReqCount = progressRes.details.filter(d => d.requiresEvidence).length;
  const evidenceUploadedCount = progressRes.details.filter(d => d.requiresEvidence && d.hasDocument).length;
  const calc = {
    hasRequirements: progressRes.applicableRequirements > 0,
    reqMetCount: progressRes.completedRequirements,
    reqCount: progressRes.applicableRequirements,
    reqProgress: progressRes.applicableRequirements > 0 ? Math.round((progressRes.completedRequirements / progressRes.applicableRequirements) * 100) : 0,
    evidenceUploadedCount: evidenceUploadedCount,
    evidenceRequiredCount: evidenceReqCount,
    docProgress: evidenceReqCount > 0 ? Math.round((progressRes.details.filter(d => d.requiresEvidence && d.hasDocument && d.documentStatus === DocStatus.Vigente).length / evidenceReqCount) * 100) : 0
  };

  // --- REQUISITOS LOGIC ---
  const filteredRequirements = nodeRequirements
    .filter(r => {
      const matchSearch = r.name.toLowerCase().includes(reqSearch.toLowerCase()) || 
                          r.description.toLowerCase().includes(reqSearch.toLowerCase());
      const matchFilter = reqFilter === 'todos' || r.status === reqFilter;
      return matchSearch && matchFilter;
    });

  const handleCreateReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReqName.trim()) return;

    onAddRequirement({
      processId: node.id,
      name: newReqName,
      description: newReqDesc,
      responsible: newReqResp || node.responsible,
      status: newReqStatus,
      dateRegistered: new Date().toISOString().split('T')[0],
      dateDue: newReqDue,
      observation: newReqObs
    });

    // Reset Form
    setNewReqName('');
    setNewReqDesc('');
    setNewReqResp('');
    setNewReqStatus(ReqStatus.Pendiente);
    setNewReqDue('2026-12-31');
    setNewReqObs('');
    setShowAddReq(false);
  };

  const handleUpdateReqStatus = (req: Requirement, nextStatus: ReqStatus) => {
    onUpdateRequirement({
      ...req,
      status: nextStatus
    });
  };

  const handleUpdateReqObservation = (req: Requirement, obs: string) => {
    onUpdateRequirement({
      ...req,
      observation: obs
    });
  };

  // --- DOCUMENTOS LOGIC ---
  const simulateFileUpload = (fileName: string, fileSize: string) => {
    // Generar formato extensión
    const parts = fileName.split('.');
    const ext = (parts.length > 1 ? parts.pop()?.toLowerCase() : 'pdf') as DocumentItem['extension'];

    const targetProcessId = selectedReqForDoc 
      ? (requirements.find(r => r.id === selectedReqForDoc)?.processId || node.id)
      : (groupChildIds[0] || node.id);

    onAddDocument({
      processId: targetProcessId,
      requirementId: selectedReqForDoc || undefined,
      name: fileName,
      extension: ['pdf', 'docx', 'xlsx', 'jpg', 'jpeg', 'png'].includes(ext) ? ext : 'pdf',
      size: fileSize,
      dateUploaded: new Date().toISOString().split('T')[0],
      dateDue: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().split('T')[0], // 1 año plazo
      responsible: 'Andrés Martínez',
      status: DocStatus.Vigente
    });

    setDocFeedbackMsg('Documento agregado para demostración. El almacenamiento permanente requiere conexión con el servidor del portal.');
    setTimeout(() => setDocFeedbackMsg(null), 6000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      simulateFileUpload(file.name, sizeStr);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      simulateFileUpload(file.name, sizeStr);
    }
  };

  const handleDownloadDoc = (docName: string) => {
    alert(`Simulación de descarga: Descargando archivo "${docName}" de la Plataforma ISO Kruse.`);
  };

  // --- NOTAS LOGIC ---
  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;

    const targetProcessId = isGroup ? (groupChildIds[0] || node.id) : node.id;

    onAddNote({
      processId: targetProcessId,
      author: 'Andrés Martínez',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      content: newNoteContent
    });

    setNewNoteContent('');
  };

  const handleSaveEditNote = (note: ProcessNote) => {
    if (!editNoteContent.trim()) return;
    onUpdateNote({
      ...note,
      content: editNoteContent,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' (editado)'
    });
    setEditingNoteId(null);
    setEditNoteContent('');
  };

  const startEditNote = (note: ProcessNote) => {
    setEditingNoteId(note.id);
    setEditNoteContent(note.content);
  };

  // Helper colors for status pills
  const getStatusText = (status: NodeStatus) => {
    switch (status) {
      case NodeStatus.Completado: return 'Completado';
      case NodeStatus.EnRevision: return 'En Revisión';
      case NodeStatus.Pendiente: return 'Pendiente';
      case NodeStatus.Vencido: return 'Vencido';
      case NodeStatus.NoAplica: return 'No Aplica';
    }
  };

  const getStatusBg = (status: NodeStatus) => {
    switch (status) {
      case NodeStatus.Completado: return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case NodeStatus.EnRevision: return 'bg-amber-50 text-amber-700 border-amber-200';
      case NodeStatus.Pendiente: return 'bg-slate-50 text-slate-700 border-slate-200';
      case NodeStatus.Vencido: return 'bg-red-50 text-red-700 border-red-200';
      case NodeStatus.NoAplica: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="w-full lg:w-[440px] bg-white border-l border-gray-200 flex flex-col h-full shadow-2xl relative z-40">
      {/* HEADER DEL DRAWER */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
        <div className="flex flex-col max-w-[80%]">
          <span className="text-[10px] font-bold text-kruse-green uppercase tracking-wider">
            {node.category === 'lateral' ? 'Cuadro Lateral' : 'Proceso Central'}
          </span>
          <h2 className="text-base font-extrabold text-kruse-graphite leading-tight truncate">
            {node.title}
          </h2>
        </div>
        <button 
          onClick={onClose}
          className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
          aria-label="Cerrar panel"
        >
          <span className="material-symbols-rounded">close</span>
        </button>
      </div>

      {/* PESTAÑAS (5 TABS) */}
      <div className="grid grid-cols-5 border-b border-gray-100 text-[10px] font-bold bg-white text-center">
        {[
          { id: 'resumen', label: 'Resumen', icon: 'info' },
          { id: 'requisitos', label: 'Requisitos', icon: 'fact_check' },
          { id: 'documentos', label: 'Archivos', icon: 'folder' },
          { id: 'guia', label: 'Ruta 100%', icon: 'route' },
          { id: 'notas', label: 'Notas', icon: 'note_alt' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-3 flex flex-col items-center justify-center gap-1 border-b-2 transition-all cursor-pointer ${
              activeTab === tab.id 
                ? 'border-kruse-green text-kruse-green bg-emerald-50/10' 
                : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
            }`}
          >
            <span className="material-symbols-rounded text-[18px]">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* CONTENIDO SCROLLABLE */}
      <div className="flex-1 overflow-y-auto p-4">
        
        {/* ================= TAB 1: RESUMEN ================= */}
        {activeTab === 'resumen' && (
          <form onSubmit={handleSaveResumen} className="space-y-4">
            
            {/* KPI statistics in resumen */}
            <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-gray-100 mb-2">
              <div className="text-center">
                <span className="text-[10px] font-bold text-gray-500 block">Requisitos</span>
                <span className="text-sm font-extrabold text-kruse-graphite">
                  {nodeRequirements.length}
                </span>
              </div>
              <div className="text-center border-x border-gray-200">
                <span className="text-[10px] font-bold text-gray-500 block">Documentos</span>
                <span className="text-sm font-extrabold text-kruse-graphite">
                  {nodeDocuments.length}
                </span>
              </div>
              <div className="text-center">
                <span className="text-[10px] font-bold text-gray-500 block">Anotaciones</span>
                <span className="text-sm font-extrabold text-kruse-graphite">
                  {nodeNotes.length}
                </span>
              </div>
            </div>

            {isGroup && (
              <div className="p-3 bg-emerald-50/40 border border-emerald-100 text-kruse-green-dark text-xs font-semibold rounded-lg flex items-start gap-2">
                <span className="material-symbols-rounded text-emerald-600 text-[18px] shrink-0 mt-0.5">info</span>
                <span>Este es un grupo de procesos consolidado. Toda la información, requisitos y estados se calculan de manera agregada a partir de los procesos componentes.</span>
              </div>
            )}

            <div>
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Nombre Formal</label>
              <div className="p-2.5 bg-gray-50 rounded-lg text-xs font-semibold text-gray-700 border border-gray-100">
                {node.formalName || node.title}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Descripción del Proceso</label>
              <textarea 
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full text-xs p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-medium leading-relaxed"
                rows={3}
                disabled={isGroup}
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Objetivo del Estándar</label>
              <textarea 
                value={obj}
                onChange={(e) => setObj(e.target.value)}
                className="w-full text-xs p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-medium leading-relaxed"
                rows={2}
                disabled={isGroup}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Responsable</label>
                <input 
                  type="text"
                  value={resp}
                  onChange={(e) => setResp(e.target.value)}
                  className="w-full text-xs p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-semibold"
                  disabled={isGroup}
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Estado (Automático)</label>
                <div className={`p-2 rounded-lg border text-xs font-bold text-center capitalize ${getStatusBg(node.status)}`}>
                  {getStatusText(node.status)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Avance del Proceso</label>
                <div className="flex flex-col gap-1.5 mt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-600">Completado</span>
                    <span className="text-xs font-extrabold text-kruse-green">{node.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div 
                      className="bg-kruse-green h-2 rounded-full transition-all duration-300"
                      style={{ width: `${node.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">Última Actualización</label>
                <input 
                  type="date"
                  value={lastUpdated}
                  onChange={(e) => setLastUpdated(e.target.value)}
                  className="w-full text-xs p-1.5 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-semibold"
                  disabled={isGroup}
                  required
                />
              </div>
            </div>

            {/* Cálculo Detallado (Breakdown) */}
            {calc.hasRequirements && (
              <div className="bg-emerald-50/20 p-3.5 rounded-xl border border-emerald-100/50 space-y-2 mt-4 text-xs font-medium text-gray-600">
                <span className="text-[10px] font-bold text-kruse-green uppercase tracking-wider block mb-1">
                  Desglose de Cálculo Automático
                </span>
                <p className="text-[10.5px] leading-relaxed">
                  El avance del proceso se calcula ponderando el <strong className="text-gray-800">70% de cumplimiento de requisitos</strong> y el <strong className="text-gray-800">30% de la vigencia de evidencias documentales</strong>.
                </p>
                <div className="space-y-1.5 pt-2 border-t border-emerald-100/30">
                  <div className="flex justify-between items-center text-[11px]">
                    <span>Requisitos Cumplidos:</span>
                    <strong className="text-gray-800">{calc.reqMetCount} de {calc.reqCount} ({calc.reqProgress}%)</strong>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span>Evidencias Documentadas:</span>
                    <strong className="text-gray-800">{calc.evidenceUploadedCount} de {calc.evidenceRequiredCount} ({calc.docProgress}%)</strong>
                  </div>
                </div>
              </div>
            )}

            {!isGroup && (
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                {showResumenSaveMsg ? (
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <span className="material-symbols-rounded text-[16px]">check_circle</span>
                    Cambios guardados en local
                  </span>
                ) : (
                  <span className="text-[11px] text-gray-400 font-medium">Estadísticas actualizadas al guardar</span>
                )}
                
                <button 
                  type="submit"
                  className="px-4 py-2 bg-kruse-green hover:bg-kruse-green-dark text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  Guardar Resumen
                </button>
              </div>
            )}
          </form>
        )}

        {/* ================= TAB 2: REQUISITOS ================= */}
        {activeTab === 'requisitos' && (
          <div className="space-y-4">
            
            {/* Header / Buscar */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input 
                  type="text"
                  placeholder="Buscar requisitos..."
                  value={reqSearch}
                  onChange={(e) => setReqSearch(e.target.value)}
                  className="w-full text-xs py-1.5 pl-7 pr-3 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-medium"
                />
                <span className="material-symbols-rounded text-[16px] text-gray-400 absolute left-2 top-1/2 -translate-y-1/2">
                  search
                </span>
              </div>

              <select
                value={reqFilter}
                onChange={(e) => setReqFilter(e.target.value)}
                className="text-xs p-1.5 border border-gray-300 rounded-lg bg-white font-semibold"
              >
                <option value="todos">Todos</option>
                <option value={ReqStatus.Cumple}>Cumple</option>
                <option value={ReqStatus.NoCumple}>No Cumple</option>
                <option value={ReqStatus.Pendiente}>Pendiente</option>
                <option value={ReqStatus.EnRevision}>En Revisión</option>
                <option value={ReqStatus.NoAplica}>No Aplica</option>
              </select>
            </div>

            {/* Botón para Mostrar Formulario de Agregar */}
            {!showAddReq && (
              <button
                onClick={() => setShowAddReq(true)}
                className="w-full py-2 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-xs font-bold text-kruse-green hover:bg-emerald-50 hover:border-kruse-green transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-rounded text-[18px]">add</span>
                Agregar Nuevo Requisito ISO
              </button>
            )}

            {/* FORMULARIO AGREGAR REQUISITO */}
            {showAddReq && (
              <form onSubmit={handleCreateReq} className="bg-slate-50 p-3 rounded-xl border border-gray-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-kruse-graphite uppercase">Nuevo Requisito</span>
                  <button 
                    type="button"
                    onClick={() => setShowAddReq(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <span className="material-symbols-rounded text-[16px]">close</span>
                  </button>
                </div>

                <input 
                  type="text"
                  placeholder="Nombre del Requisito (ej. Matriz de Riesgos)"
                  value={newReqName}
                  onChange={(e) => setNewReqName(e.target.value)}
                  className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white font-semibold"
                  required
                />

                <textarea 
                  placeholder="Descripción u orientación normativa..."
                  value={newReqDesc}
                  onChange={(e) => setNewReqDesc(e.target.value)}
                  className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white font-medium"
                  rows={2}
                />

                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="text"
                    placeholder="Responsable"
                    value={newReqResp}
                    onChange={(e) => setNewReqResp(e.target.value)}
                    className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white font-semibold"
                  />
                  <input 
                    type="date"
                    value={newReqDue}
                    onChange={(e) => setNewReqDue(e.target.value)}
                    className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newReqStatus}
                    onChange={(e) => setNewReqStatus(e.target.value as ReqStatus)}
                    className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white font-bold"
                  >
                    <option value={ReqStatus.Pendiente}>Pendiente</option>
                    <option value={ReqStatus.Cumple}>Cumple</option>
                    <option value={ReqStatus.NoCumple}>No Cumple</option>
                    <option value={ReqStatus.EnRevision}>En Revisión</option>
                    <option value={ReqStatus.NoAplica}>No Aplica</option>
                  </select>
                  
                  <button 
                    type="submit"
                    className="w-full bg-kruse-green hover:bg-kruse-green-dark text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    Guardar Requisito
                  </button>
                </div>
              </form>
            )}

            {/* LISTADO DE REQUISITOS */}
            <div className="space-y-3">
              {filteredRequirements.length === 0 ? (
                <div className="text-center py-6 text-xs text-gray-400 font-medium">
                  No se encontraron requisitos para este filtro.
                </div>
              ) : (
                filteredRequirements.map(req => {
                  const reqDocs = documents.filter(d => d.requirementId === req.id);
                  const processName = isGroup ? (nodes.find(n => n.id === req.processId)?.title || req.processId) : null;
                  return (
                    <div 
                      key={req.id} 
                      className="bg-white p-3 rounded-xl border border-gray-200 hover:shadow-xs transition-all flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-col">
                          {processName && (
                            <span className="text-[9px] font-bold text-kruse-green-dark bg-emerald-50 px-1.5 py-0.5 rounded-md mb-1 self-start">
                              {processName}
                            </span>
                          )}
                          <h4 className="text-xs font-extrabold text-kruse-graphite">{req.name}</h4>
                          <span className="text-[10px] text-gray-500 font-medium mt-0.5">Resp: {req.responsible}</span>
                        </div>
                        
                        {/* Status Select Badge */}
                        <select
                          value={req.status}
                          onChange={(e) => handleUpdateReqStatus(req, e.target.value as ReqStatus)}
                          className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md border focus:outline-none cursor-pointer ${
                            req.status === ReqStatus.Cumple ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            req.status === ReqStatus.NoCumple ? 'bg-red-50 text-red-700 border-red-200' :
                            req.status === ReqStatus.EnRevision ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            req.status === ReqStatus.NoAplica ? 'bg-gray-50 text-gray-500 border-gray-200' :
                            'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value={ReqStatus.Cumple}>Cumple</option>
                          <option value={ReqStatus.NoCumple}>No Cumple</option>
                          <option value={ReqStatus.Pendiente}>Pendiente</option>
                          <option value={ReqStatus.EnRevision}>En Revisión</option>
                          <option value={ReqStatus.NoAplica}>No Aplica</option>
                        </select>
                      </div>

                      <p className="text-[11px] text-gray-600 leading-normal font-medium">
                        {req.description}
                      </p>

                      {/* Observación inline editable */}
                      <div className="mt-1">
                        <label className="text-[9px] font-extrabold text-gray-400 uppercase tracking-wider block mb-0.5">Observaciones</label>
                        <input
                          type="text"
                          value={req.observation}
                          onChange={(e) => handleUpdateReqObservation(req, e.target.value)}
                          placeholder="Añadir observaciones..."
                          className="w-full text-[10px] p-1 border border-gray-200 rounded-md focus:outline-none focus:border-kruse-green font-medium"
                        />
                      </div>

                      {/* Documentos Relacionados */}
                      {reqDocs.length > 0 && (
                        <div className="mt-1.5 bg-slate-50 p-1.5 rounded-lg border border-gray-100">
                          <span className="text-[9px] font-bold text-gray-400 uppercase block mb-1">Archivos Vinculados:</span>
                          <div className="space-y-1">
                            {reqDocs.map(doc => (
                              <div key={doc.id} className="flex items-center justify-between text-[10px]">
                                <span className="text-gray-700 font-medium truncate max-w-[80%] flex items-center gap-1">
                                  <span className="material-symbols-rounded text-[12px] text-gray-400">description</span>
                                  {doc.name}
                                </span>
                                <button 
                                  onClick={() => handleDownloadDoc(doc.name)}
                                  className="text-kruse-green hover:underline font-bold"
                                >
                                  Ver
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[10px]">
                        <span className="text-gray-400 font-bold">Vence: {req.dateDue || 'No expira'}</span>
                        <button
                          onClick={() => {
                            if (confirm(`¿Está seguro de eliminar el requisito "${req.name}"?`)) {
                              onDeleteRequirement(req.id);
                            }
                          }}
                          className="text-red-500 hover:text-red-700 font-bold flex items-center gap-0.5 cursor-pointer"
                        >
                          <span className="material-symbols-rounded text-[14px]">delete</span>
                          Eliminar
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* ================= TAB 3: DOCUMENTOS ================= */}
        {activeTab === 'documentos' && (
          <div className="space-y-4">
            
            {/* Feedback Message */}
            {docFeedbackMsg && (
              <div className="p-3 bg-blue-50 text-blue-800 rounded-xl text-xs font-semibold leading-relaxed border border-blue-100">
                {docFeedbackMsg}
              </div>
            )}

            {/* Vincular archivo a un requisito */}
            <div>
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block mb-1">
                Vincular carga al requisito:
              </label>
              <select
                value={selectedReqForDoc}
                onChange={(e) => setSelectedReqForDoc(e.target.value)}
                className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white font-semibold"
              >
                <option value="">-- Archivo general del proceso --</option>
                {nodeRequirements
                  .map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))
                }
              </select>
            </div>

            {/* DRAG & DROP AREA */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                isDragOver 
                  ? 'border-kruse-green bg-emerald-50/50' 
                  : 'border-gray-300 hover:border-kruse-green hover:bg-gray-50/30'
              }`}
            >
              <span className="material-symbols-rounded text-gray-400 text-3xl mb-2">upload_file</span>
              <p className="text-xs font-bold text-gray-700">Arrastre archivos aquí o haga clic</p>
              <p className="text-[10px] text-gray-400 font-medium mt-1">Soporta PDF, DOCX, XLSX, PNG, JPG hasta 10MB</p>
              
              <input 
                type="file" 
                id="file-upload-drawer"
                className="hidden" 
                onChange={handleFileChange}
              />
              <label 
                htmlFor="file-upload-drawer"
                className="mt-3 px-3 py-1.5 bg-kruse-green hover:bg-kruse-green-dark text-white text-[10px] font-bold rounded-lg cursor-pointer transition-colors shadow-xs"
              >
                Seleccionar Archivo
              </label>
            </div>

            {/* LISTADO DE DOCUMENTOS DE ESTE PROCESO */}
            <div className="space-y-2">
              <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block">
                Archivos Controlados ({nodeDocuments.length})
              </span>

              {nodeDocuments.length === 0 ? (
                <div className="text-center py-6 text-xs text-gray-400 font-medium">
                  No hay documentos registrados para este estándar.
                </div>
              ) : (
                nodeDocuments.map(doc => {
                  const processName = isGroup ? (nodes.find(n => n.id === doc.processId)?.title || doc.processId) : null;
                  return (
                    <div 
                      key={doc.id}
                      className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between gap-3 hover:shadow-xs transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        {/* Icon Extension */}
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 font-extrabold text-[10px] ${
                          doc.extension === 'pdf' ? 'bg-red-50 text-red-700 border border-red-100' :
                          doc.extension === 'xlsx' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                          doc.extension === 'docx' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                          'bg-slate-50 text-slate-700 border border-slate-100'
                        }`}>
                          {doc.extension.toUpperCase()}
                        </div>

                        <div className="flex flex-col min-w-0">
                          {processName && (
                            <span className="text-[9px] font-bold text-kruse-green-dark bg-emerald-50 px-1.5 py-0.5 rounded-md self-start mb-0.5">
                              {processName}
                            </span>
                          )}
                          <span className="text-xs font-bold text-kruse-graphite truncate" title={doc.name}>
                            {doc.name}
                          </span>
                          <span className="text-[9px] text-gray-400 font-semibold mt-0.5">
                            {doc.size} • Cargado el {doc.dateUploaded}
                          </span>
                        </div>
                      </div>

                    {/* Acciones */}
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => handleDownloadDoc(doc.name)}
                        className="w-7 h-7 rounded-lg text-kruse-green hover:bg-emerald-50 flex items-center justify-center cursor-pointer"
                        title="Ver / Descargar"
                      >
                        <span className="material-symbols-rounded text-[18px]">download</span>
                      </button>

                      <button 
                        onClick={() => {
                          if (confirm(`¿Está seguro de eliminar el archivo "${doc.name}"?`)) {
                            onDeleteDocument(doc.id);
                          }
                        }}
                        className="w-7 h-7 rounded-lg text-red-500 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                        title="Eliminar"
                      >
                        <span className="material-symbols-rounded text-[18px]">delete</span>
                      </button>
                    </div>
                  </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* ================= TAB 3.5: GUÍA PENDIENTES / RUTA AL 100% ================= */}
        {activeTab === 'guia' && (() => {
          const progressResult = calculateProcessProgress(node.id, requirements, documents);
          const completionGuide = getProcessCompletionGuide(progressResult);
          
          return (
            <div className="space-y-4">
              <div className="bg-emerald-50/20 p-3.5 rounded-xl border border-emerald-100/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-kruse-green uppercase tracking-wider block">
                    Avance de Cumplimiento
                  </span>
                  <span className="text-sm font-extrabold text-kruse-green bg-emerald-50 px-2 py-0.5 rounded-full">
                    {progressResult.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div 
                    className="bg-kruse-green h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressResult.progress}%` }}
                  />
                </div>
                <p className="text-[10.5px] leading-relaxed text-gray-500 font-medium">
                  {progressResult.progress === 100 
                    ? "Este proceso se encuentra en cumplimiento total del estándar. ¡Excelente!"
                    : `Faltan ${completionGuide.length} acciones clave para alcanzar el 100% de cumplimiento.`}
                </p>
              </div>

              {/* Guía de Tareas Pendientes */}
              <div className="space-y-3">
                <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block">
                  Ruta de Tareas Pendientes ({completionGuide.length})
                </span>

                {completionGuide.length === 0 ? (
                  <div className="text-center py-10 px-4 bg-emerald-50/30 rounded-xl border border-emerald-100/50 flex flex-col items-center justify-center gap-3">
                    <span className="material-symbols-rounded text-kruse-green text-4xl animate-bounce">emoji_events</span>
                    <div className="text-center">
                      <h4 className="text-xs font-extrabold text-kruse-graphite">¡Proceso al 100% de Cumplimiento!</h4>
                      <p className="text-[10px] text-gray-500 font-medium mt-1">
                        Todos los requisitos se encuentran acreditados y sus evidencias están vigentes. No hay acciones pendientes.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {completionGuide.map((item, idx) => {
                      return (
                        <div 
                          key={idx}
                          className={`p-3 rounded-xl border transition-all flex flex-col gap-2 bg-white ${
                            item.actionType === 'replace_document' ? 'border-red-200 shadow-xs' :
                            item.actionType === 'review_document' ? 'border-amber-200 shadow-xs' :
                            'border-slate-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex flex-col min-w-0">
                              <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-wider">
                                Requisito ISO {idx + 1}
                              </span>
                              <h4 className="text-xs font-extrabold text-kruse-graphite truncate mt-0.5" title={item.requirementName}>
                                {item.requirementName}
                              </h4>
                            </div>
                            
                            <span className={`text-[9px] px-2 py-0.5 rounded-full font-extrabold select-none shrink-0 capitalize ${
                              item.actionType === 'replace_document' ? 'bg-red-50 text-red-700' :
                              item.actionType === 'review_document' ? 'bg-amber-50 text-amber-700' :
                              'bg-slate-50 text-gray-600'
                            }`}>
                              {item.actionType === 'replace_document' ? 'Vencido' :
                               item.actionType === 'review_document' ? 'Por Vencer / En Revisión' :
                               'Pendiente'}
                            </span>
                          </div>

                          <div className="text-[11px] leading-relaxed font-medium space-y-1">
                            <p className="text-gray-600">
                              <strong className="text-gray-700">Estado:</strong> {item.reason}
                            </p>
                            <p className="text-gray-600">
                              <strong className="text-gray-700">Recomendación:</strong> {item.recommendedAction}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-gray-100 flex justify-end">
                            {item.actionType === 'attach_evidence' || item.actionType === 'replace_document' ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedReqForDoc(item.requirementId);
                                  setActiveTab('documentos');
                                }}
                                className="px-2.5 py-1 bg-kruse-green hover:bg-kruse-green-dark text-white text-[10px] font-extrabold rounded-md transition-all flex items-center gap-1 cursor-pointer shadow-xs"
                              >
                                <span className="material-symbols-rounded text-[12px]">upload</span>
                                {item.actionLabel}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveTab('requisitos');
                                  setReqSearch(item.requirementName);
                                }}
                                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-kruse-graphite text-[10px] font-extrabold rounded-md transition-all flex items-center gap-1 cursor-pointer"
                              >
                                <span className="material-symbols-rounded text-[12px]">search</span>
                                {item.actionLabel}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* ================= TAB 4: NOTAS ================= */}
        {activeTab === 'notas' && (
          <div className="space-y-4">
            
            {/* Formulario Agregar Nota */}
            <form onSubmit={handleAddNoteSubmit} className="flex flex-col gap-2">
              <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">
                Nueva Nota de Gestión
              </label>
              <textarea 
                placeholder="Escriba un comentario, bitácora de actualización, minutas rápidas, etc..."
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                className="w-full text-xs p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-medium"
                rows={3}
                required
              />
              <button 
                type="submit"
                className="self-end px-4 py-1.5 bg-kruse-green hover:bg-kruse-green-dark text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-xs"
              >
                Registrar Nota
              </button>
            </form>

            <div className="h-px bg-gray-100 my-2"></div>

            {/* Listado de Notas */}
            <div className="space-y-3">
              <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider block">
                Historial de Comentarios ({nodeNotes.length})
              </span>

              {nodeNotes.length === 0 ? (
                <div className="text-center py-6 text-xs text-gray-400 font-medium">
                  No hay notas registradas para este proceso.
                </div>
              ) : (
                nodeNotes.map(note => {
                  const processName = isGroup ? (nodes.find(n => n.id === note.processId)?.title || note.processId) : null;
                  return (
                    <div 
                      key={note.id}
                      className="p-3 bg-slate-50/50 rounded-xl border border-gray-200 flex flex-col gap-1.5"
                    >
                      {processName && (
                        <span className="text-[9px] font-bold text-kruse-green-dark bg-emerald-50 px-1.5 py-0.5 rounded-md self-start">
                          {processName}
                        </span>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-kruse-green-dark">{note.author}</span>
                        <span className="text-[9px] text-gray-400 font-semibold">{note.date}</span>
                      </div>

                    {editingNoteId === note.id ? (
                      <div className="flex flex-col gap-1.5 mt-1">
                        <textarea 
                          value={editNoteContent}
                          onChange={(e) => setEditNoteContent(e.target.value)}
                          className="w-full text-xs p-2 border border-gray-300 rounded-lg bg-white"
                          rows={2}
                        />
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => setEditingNoteId(null)}
                            className="px-2 py-1 text-[10px] bg-gray-200 text-gray-700 rounded-md font-bold"
                          >
                            Cancelar
                          </button>
                          <button
                            onClick={() => handleSaveEditNote(note)}
                            className="px-2.5 py-1 text-[10px] bg-kruse-green text-white rounded-md font-bold"
                          >
                            Guardar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs text-kruse-graphite leading-relaxed whitespace-pre-wrap font-medium">
                          {note.content}
                        </p>

                        <div className="flex justify-end gap-2 text-[10px] pt-1.5 border-t border-gray-100/50 mt-1">
                          <button
                            onClick={() => startEditNote(note)}
                            className="text-gray-500 hover:text-kruse-green font-bold flex items-center gap-0.5 cursor-pointer"
                          >
                            <span className="material-symbols-rounded text-[14px]">edit</span>
                            Editar
                          </button>
                          
                          <button
                            onClick={() => {
                              if (confirm('¿Está seguro de eliminar esta anotación?')) {
                                onDeleteNote(note.id);
                              }
                            }}
                            className="text-red-500 hover:text-red-700 font-bold flex items-center gap-0.5 cursor-pointer"
                          >
                            <span className="material-symbols-rounded text-[14px]">delete</span>
                            Eliminar
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ); })
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
