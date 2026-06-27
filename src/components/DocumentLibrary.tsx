/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DocumentItem, ProcessNode, DocStatus } from '../types';

interface DocumentLibraryProps {
  documents: DocumentItem[];
  nodes: ProcessNode[];
  onDeleteDocument: (id: string) => void;
  onAddDocument: (doc: Omit<DocumentItem, 'id'>) => void;
  onClose: () => void;
}

export default function DocumentLibrary({
  documents,
  nodes,
  onDeleteDocument,
  onAddDocument,
  onClose
}: DocumentLibraryProps) {
  const [search, setSearch] = useState('');
  const [selectedProcessId, setSelectedProcessId] = useState('todos');
  const [selectedExt, setSelectedExt] = useState('todos');
  const [selectedStatus, setSelectedStatus] = useState('todos');
  const [docFeedback, setDocFeedback] = useState<string | null>(null);

  // Conseguir nombre del proceso para mostrar en la biblioteca
  const getProcessTitle = (processId: string) => {
    return nodes.find(n => n.id === processId)?.title ?? 'Proceso General';
  };

  // Filtrado de documentos
  const filteredDocs = documents.filter(doc => {
    const matchSearch = doc.name.toLowerCase().includes(search.toLowerCase()) || 
                        doc.responsible.toLowerCase().includes(search.toLowerCase());
    const matchProc = selectedProcessId === 'todos' || doc.processId === selectedProcessId;
    const matchExt = selectedExt === 'todos' || doc.extension === selectedExt;
    const matchStatus = selectedStatus === 'todos' || doc.status === selectedStatus;
    
    return matchSearch && matchProc && matchExt && matchStatus;
  });

  // Simulación de carga desde biblioteca global
  const handleUploadClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      
      const parts = file.name.split('.');
      const ext = (parts.length > 1 ? parts.pop()?.toLowerCase() : 'pdf') as DocumentItem['extension'];

      onAddDocument({
        processId: selectedProcessId === 'todos' ? 'contexto' : selectedProcessId, // Por defecto al contexto o al proceso filtrado
        name: file.name,
        extension: ['pdf', 'docx', 'xlsx', 'jpg', 'jpeg', 'png'].includes(ext) ? ext : 'pdf',
        size: sizeStr,
        dateUploaded: new Date().toISOString().split('T')[0],
        dateDue: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().split('T')[0],
        responsible: 'Andrés Martínez',
        status: DocStatus.Vigente
      });

      setDocFeedback('Documento agregado a la Biblioteca General de forma demostrativa. Requiere integración backend para persistencia total.');
      setTimeout(() => setDocFeedback(null), 6000);
    }
  };

  const handleDownload = (name: string) => {
    alert(`Descargando archivo oficial "${name}" desde el almacenamiento seguro de Transportes Kruse.`);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 flex flex-col gap-5">
      {/* HEADER DE BIBLIOTECA */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-kruse-green flex items-center justify-center">
            <span className="material-symbols-rounded text-[28px]">folder_open</span>
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-kruse-graphite tracking-tight">Biblioteca Documental General</h2>
            <p className="text-xs text-gray-500 font-medium">Repositorio unificado de todos los registros del Sistema de Gestión SST-SV</p>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="px-3.5 py-1.5 text-xs font-bold rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 shadow-xs cursor-pointer flex items-center gap-1"
        >
          <span className="material-symbols-rounded text-[16px]">arrow_back</span>
          Volver al Mapa
        </button>
      </div>

      {/* FEEDBACK BANNER */}
      {docFeedback && (
        <div className="p-3 bg-blue-50 text-blue-800 rounded-xl text-xs font-semibold border border-blue-100">
          {docFeedback}
        </div>
      )}

      {/* CONTROLES / FILTROS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 bg-gray-50 p-3.5 rounded-xl border border-gray-100">
        {/* Buscador */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">Buscar por nombre</label>
          <div className="relative">
            <input 
              type="text"
              placeholder="Buscar archivo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs py-2 pl-7 pr-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-kruse-green font-semibold"
            />
            <span className="material-symbols-rounded text-[16px] text-gray-400 absolute left-2 top-1/2 -translate-y-1/2">
              search
            </span>
          </div>
        </div>

        {/* Filtrar Proceso */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">Filtrar por proceso</label>
          <select
            value={selectedProcessId}
            onChange={(e) => setSelectedProcessId(e.target.value)}
            className="text-xs p-2 border border-gray-300 rounded-lg bg-white font-semibold focus:outline-none focus:border-kruse-green"
          >
            <option value="todos">Todos los procesos</option>
            {nodes.map(n => (
              <option key={n.id} value={n.id}>{n.title}</option>
            ))}
          </select>
        </div>

        {/* Filtrar Extensión */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">Tipo de Archivo</label>
          <select
            value={selectedExt}
            onChange={(e) => setSelectedExt(e.target.value)}
            className="text-xs p-2 border border-gray-300 rounded-lg bg-white font-semibold focus:outline-none focus:border-kruse-green"
          >
            <option value="todos">Todos los tipos</option>
            <option value="pdf">PDF (Documento Oficial)</option>
            <option value="xlsx">XLSX (Planillas / Matrices)</option>
            <option value="docx">DOCX (Procedimientos / Word)</option>
            <option value="png">PNG / JPG (Fotografías / Firmas)</option>
          </select>
        </div>

        {/* Filtrar Estado */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">Vigencia / Alertas</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="text-xs p-2 border border-gray-300 rounded-lg bg-white font-semibold focus:outline-none focus:border-kruse-green"
          >
            <option value="todos">Todos los estados</option>
            <option value={DocStatus.Vigente}>Vigentes (Válido)</option>
            <option value={DocStatus.PorVencer}>Por Vencer (Amarillo)</option>
            <option value={DocStatus.Vencido}>Vencido (Rojo)</option>
            <option value={DocStatus.EnRevision}>En Revisión</option>
          </select>
        </div>
      </div>

      {/* BOTON DE CARGA RAPIDA EN BIBLIOTECA */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-kruse-graphite">
          Se muestran {filteredDocs.length} documentos de un total de {documents.length}
        </span>

        <div>
          <input 
            type="file" 
            id="global-lib-upload"
            className="hidden" 
            onChange={handleUploadClick}
          />
          <label 
            htmlFor="global-lib-upload"
            className="px-4 py-2 bg-kruse-green hover:bg-kruse-green-dark text-white text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-xs flex items-center gap-1.5"
          >
            <span className="material-symbols-rounded text-[16px]">upload</span>
            Subir Nuevo Archivo Oficial
          </label>
        </div>
      </div>

      {/* TABLA DE DOCUMENTOS */}
      <div className="overflow-x-auto border border-gray-200 rounded-xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-gray-600 font-bold border-b border-gray-200">
              <th className="p-3">Nombre del Archivo</th>
              <th className="p-3">Proceso Asociado</th>
              <th className="p-3">Fecha de Carga</th>
              <th className="p-3">Responsable</th>
              <th className="p-3">Estado</th>
              <th className="p-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
            {filteredDocs.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  Ningún archivo coincide con los filtros especificados.
                </td>
              </tr>
            ) : (
              filteredDocs.map(doc => (
                <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      {/* Icono de extensión */}
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                        doc.extension === 'pdf' ? 'bg-red-50 text-red-600 border border-red-100' :
                        doc.extension === 'xlsx' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                        doc.extension === 'docx' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {doc.extension.toUpperCase()}
                      </span>
                      <span className="font-semibold text-kruse-graphite truncate max-w-[220px]" title={doc.name}>
                        {doc.name}
                      </span>
                      <span className="text-[10px] text-gray-400 font-semibold shrink-0">({doc.size})</span>
                    </div>
                  </td>
                  
                  <td className="p-3 text-kruse-green-dark">
                    {getProcessTitle(doc.processId)}
                  </td>
                  
                  <td className="p-3 text-gray-500">
                    {doc.dateUploaded}
                  </td>
                  
                  <td className="p-3">
                    {doc.responsible}
                  </td>
                  
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      doc.status === DocStatus.Vigente ? 'bg-emerald-50 text-emerald-700' :
                      doc.status === DocStatus.PorVencer ? 'bg-amber-50 text-amber-700' :
                      doc.status === DocStatus.Vencido ? 'bg-red-50 text-red-700' :
                      'bg-slate-50 text-slate-700'
                    }`}>
                      {doc.status}
                    </span>
                  </td>
                  
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleDownload(doc.name)}
                        className="p-1 text-kruse-green hover:bg-emerald-50 rounded-md cursor-pointer"
                        title="Ver / Descargar"
                      >
                        <span className="material-symbols-rounded text-[18px]">download</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          if (confirm(`¿Seguro que desea eliminar "${doc.name}" permanentemente?`)) {
                            onDeleteDocument(doc.id);
                          }
                        }}
                        className="p-1 text-red-500 hover:bg-red-50 rounded-md cursor-pointer"
                        title="Eliminar archivo"
                      >
                        <span className="material-symbols-rounded text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
