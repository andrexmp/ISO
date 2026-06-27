/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import PortalLayout from './components/PortalLayout';
import IsoHeader from './components/IsoHeader';
import IsoMap from './components/IsoMap';
import IsoDrawer from './components/IsoDrawer';
import DocumentLibrary from './components/DocumentLibrary';
import { 
  ProcessNode, 
  Requirement, 
  DocumentItem, 
  ProcessNote, 
  NodeStatus, 
  ReqStatus, 
  DocStatus 
} from './types';
import { 
  initialNodes, 
  initialRequirements, 
  initialDocuments, 
  initialNotes 
} from './data/kruse-iso-data';
import { recalculateAllProgress, calculateGroupProgress, processGroups, syncRequirementsStatus } from './utils/progress';

const LOCAL_STORAGE_KEY_V1 = 'kruse_iso_module_v1';
const LOCAL_STORAGE_KEY_V2 = 'kruse_iso_module_v2';

export default function App() {
  // --- CORE SYSTEM STATES ---
  const [nodes, setNodes] = useState<ProcessNode[]>([]);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [notes, setNotes] = useState<ProcessNote[]>([]);
  
  // Navigation & Viewport states
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [showLibrary, setShowLibrary] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Zoom & Pan persistentes (no se pierden al abrir o cerrar paneles)
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  // --- INITIAL LOAD & LOCALSTORAGE PERSISTENCE ---
  useEffect(() => {
    let loadedNodes = initialNodes;
    let loadedReqs = initialRequirements;
    let loadedDocs = initialDocuments;
    let loadedNotes = initialNotes;
    
    try {
      const savedDataV2 = localStorage.getItem(LOCAL_STORAGE_KEY_V2);
      if (savedDataV2) {
        const parsed = JSON.parse(savedDataV2);
        if (parsed.requirements && parsed.documents && parsed.notes) {
          loadedReqs = parsed.requirements;
          loadedDocs = parsed.documents;
          loadedNotes = parsed.notes;
          if (parsed.nodes) {
            loadedNodes = parsed.nodes;
          }
        }
      } else {
        // Try V1
        const savedDataV1 = localStorage.getItem(LOCAL_STORAGE_KEY_V1);
        if (savedDataV1) {
          const parsed = JSON.parse(savedDataV1);
          if (parsed.requirements && parsed.documents && parsed.notes) {
            loadedReqs = parsed.requirements;
            loadedDocs = parsed.documents;
            loadedNotes = parsed.notes;
            if (parsed.nodes) {
              loadedNodes = parsed.nodes;
            }
          }
        }
      }
    } catch (err) {
      console.warn("Could not read from localStorage, using seed data.", err);
    }
    
    // Force a full recalculation to overwrite manual values and migrate to V2
    const syncedReqs = syncRequirementsStatus(loadedReqs, loadedDocs);
    const recalculatedNodes = recalculateAllProgress(loadedNodes, syncedReqs, loadedDocs);
    setNodes(recalculatedNodes);
    setRequirements(syncedReqs);
    setDocuments(loadedDocs);
    setNotes(loadedNotes);
    
    // Save migrated state
    try {
      const payload = {
        nodes: recalculatedNodes,
        requirements: syncedReqs,
        documents: loadedDocs,
        notes: loadedNotes
      };
      localStorage.setItem(LOCAL_STORAGE_KEY_V2, JSON.stringify(payload));
    } catch (err) {
      console.error("Failed to write to localStorage", err);
    }
  }, []);

  // Helper function to save to localStorage
  const saveStateToStorage = (
    currentNodes: ProcessNode[],
    currentReqs: Requirement[],
    currentDocs: DocumentItem[],
    currentNotes: ProcessNote[]
  ) => {
    try {
      const payload = {
        nodes: currentNodes,
        requirements: currentReqs,
        documents: currentDocs,
        notes: currentNotes
      };
      localStorage.setItem(LOCAL_STORAGE_KEY_V2, JSON.stringify(payload));
    } catch (err) {
      console.error("Failed to write to localStorage", err);
    }
  };

  // --- NODE UPDATES (RESUMEN TAB) ---
  const handleUpdateNode = (updatedNode: ProcessNode) => {
    const nextNodes = nodes.map(n => n.id === updatedNode.id ? updatedNode : n);
    setNodes(nextNodes);
    saveStateToStorage(nextNodes, requirements, documents, notes);
  };

  // --- REQUISITOS CRUD ---
  const handleAddRequirement = (newReq: Omit<Requirement, 'id'>) => {
    const nextId = 'req_' + Date.now();
    const createdReq: Requirement = {
      ...newReq,
      id: nextId
    };
    const nextReqs = syncRequirementsStatus([createdReq, ...requirements], documents);
    setRequirements(nextReqs);
    
    const nextNodes = recalculateAllProgress(nodes, nextReqs, documents);
    setNodes(nextNodes);
    saveStateToStorage(nextNodes, nextReqs, documents, notes);
  };

  const handleUpdateRequirement = (updatedReq: Requirement) => {
    const nextReqs = syncRequirementsStatus(
      requirements.map(r => r.id === updatedReq.id ? updatedReq : r),
      documents
    );
    setRequirements(nextReqs);
    
    const nextNodes = recalculateAllProgress(nodes, nextReqs, documents);
    setNodes(nextNodes);
    saveStateToStorage(nextNodes, nextReqs, documents, notes);
  };

  const handleDeleteRequirement = (id: string) => {
    const nextReqs = syncRequirementsStatus(
      requirements.filter(r => r.id !== id),
      documents
    );
    setRequirements(nextReqs);
    
    const nextNodes = recalculateAllProgress(nodes, nextReqs, documents);
    setNodes(nextNodes);
    saveStateToStorage(nextNodes, nextReqs, documents, notes);
  };

  // --- DOCUMENTOS CRUD ---
  const handleAddDocument = (newDoc: Omit<DocumentItem, 'id'>) => {
    const nextId = 'doc_' + Date.now();
    const createdDoc: DocumentItem = {
      ...newDoc,
      id: nextId,
      isCurrent: true
    };

    // Replace previous document if there was any current one for this process & requirement
    let nextDocs = documents;
    if (createdDoc.requirementId) {
      nextDocs = documents.map(d => {
        if (
          d.processId === createdDoc.processId &&
          d.requirementId === createdDoc.requirementId &&
          d.isCurrent !== false
        ) {
          return {
            ...d,
            isCurrent: false,
            replacedAt: new Date().toISOString().split('T')[0],
            replacedBy: nextId
          };
        }
        return d;
      });
    }
    nextDocs = [createdDoc, ...nextDocs];
    setDocuments(nextDocs);

    // Sync requirement status immediately
    const nextReqs = syncRequirementsStatus(requirements, nextDocs);
    setRequirements(nextReqs);
    
    const nextNodes = recalculateAllProgress(nodes, nextReqs, nextDocs);
    setNodes(nextNodes);
    saveStateToStorage(nextNodes, nextReqs, nextDocs, notes);
  };

  const handleDeleteDocument = (id: string) => {
    const nextDocs = documents.filter(d => d.id !== id);
    setDocuments(nextDocs);
    
    // Sync requirement status immediately
    const nextReqs = syncRequirementsStatus(requirements, nextDocs);
    setRequirements(nextReqs);

    const nextNodes = recalculateAllProgress(nodes, nextReqs, nextDocs);
    setNodes(nextNodes);
    saveStateToStorage(nextNodes, nextReqs, nextDocs, notes);
  };

  // --- NOTAS CRUD ---
  const handleAddNote = (newNote: Omit<ProcessNote, 'id'>) => {
    const nextId = 'note_' + Date.now();
    const createdNote: ProcessNote = {
      ...newNote,
      id: nextId
    };
    const nextNotes = [createdNote, ...notes];
    setNotes(nextNotes);
    saveStateToStorage(nodes, requirements, documents, nextNotes);
  };

  const handleUpdateNote = (updatedNote: ProcessNote) => {
    const nextNotes = notes.map(n => n.id === updatedNote.id ? updatedNote : n);
    setNotes(nextNotes);
    saveStateToStorage(nodes, requirements, documents, nextNotes);
  };

  const handleDeleteNote = (id: string) => {
    const nextNotes = notes.filter(n => n.id !== id);
    setNotes(nextNotes);
    saveStateToStorage(nodes, requirements, documents, nextNotes);
  };

  // --- ACTIONS ---
  const handleResetMap = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleToggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Seleccionar proceso
  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeId(nodeId);
  };

  const handleCloseDrawer = () => {
    setSelectedNodeId(null);
  };

  // Encontrar el proceso actualmente seleccionado (soporta grupos virtuales)
  let activeNode = nodes.find(n => n.id === selectedNodeId);
  if (!activeNode && selectedNodeId && selectedNodeId.startsWith('grupo_')) {
    const group = processGroups.find(g => g.id === selectedNodeId);
    if (group) {
      const progress = calculateGroupProgress(group.id, nodes);
      let status = NodeStatus.Pendiente;
      if (progress === 100) status = NodeStatus.Completado;
      else if (progress > 0) status = NodeStatus.EnRevision;

      activeNode = {
        id: group.id,
        title: group.title,
        formalName: group.title,
        category: 'general' as any,
        description: `Consolidado de los procesos que conforman el grupo de ${group.title}.`,
        objective: 'Monitorear el avance agregado y consolidado de los procesos integrados.',
        responsible: 'Coordinador del Sistema de Gestión Integrado',
        status,
        progress,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
    }
  }

  return (
    <PortalLayout activeModule="iso">
      {/* CONTENEDOR FLUIDO INTERNO */}
      <div className={`flex flex-col flex-1 ${isFullscreen ? 'fixed inset-0 bg-kruse-background z-50 p-6 overflow-y-auto' : ''}`}>
        
        {/* ENCABEZADO COMPACTO DE LA PLATAFORMA */}
        <IsoHeader 
          nodes={nodes}
          requirements={requirements}
          documents={documents}
          onResetMap={handleResetMap}
          onToggleFullscreen={handleToggleFullscreen}
          onToggleLibrary={() => setShowLibrary(!showLibrary)}
          isFullscreen={isFullscreen}
          showLibrary={showLibrary}
        />

        {/* COMPONENTE PRINCIPAL (VISTA MAPA O VISTA BIBLIOTECA) */}
        <div className="flex flex-1 gap-6 items-stretch min-h-0 relative">
          
          {showLibrary ? (
            /* BIBLIOTECA DOCUMENTAL */
            <div className="flex-1 min-w-0">
              <DocumentLibrary 
                documents={documents}
                nodes={nodes}
                onDeleteDocument={handleDeleteDocument}
                onAddDocument={handleAddDocument}
                onClose={() => setShowLibrary(false)}
              />
            </div>
          ) : (
            /* MAPA DE PROCESOS INTERACTIVO */
            <div className="flex-1 flex flex-col min-w-0">
              <IsoMap 
                nodes={nodes}
                requirements={requirements}
                documents={documents}
                selectedNodeId={selectedNodeId}
                onSelectNode={handleSelectNode}
                zoom={zoom}
                setZoom={setZoom}
                pan={pan}
                setPan={setPan}
              />
            </div>
          )}

          {/* PANEL LATERAL FLOTANTE O INTEGRADO (DRAWER) */}
          {activeNode && !showLibrary && (
            <div className="shrink-0">
              <IsoDrawer 
                node={activeNode}
                nodes={nodes}
                requirements={requirements}
                documents={documents}
                notes={notes}
                onClose={handleCloseDrawer}
                onUpdateNode={handleUpdateNode}
                
                // Requisitos
                onAddRequirement={handleAddRequirement}
                onUpdateRequirement={handleUpdateRequirement}
                onDeleteRequirement={handleDeleteRequirement}
                
                // Documentos
                onAddDocument={handleAddDocument}
                onDeleteDocument={handleDeleteDocument}
                
                // Notas
                onAddNote={handleAddNote}
                onUpdateNote={handleUpdateNote}
                onDeleteNote={handleDeleteNote}
              />
            </div>
          )}
        </div>

      </div>
    </PortalLayout>
  );
}
