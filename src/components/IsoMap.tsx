/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ProcessNode, NodeStatus, Requirement, DocumentItem } from '../types';
import { calculateGroupProgress, calculateProcessProgress, getPrimaryMissingMessage } from '../utils/progress';

const SHOW_ISO_CERTIFICATIONS = false;

interface IsoMapProps {
  nodes: ProcessNode[];
  requirements: Requirement[];
  documents: DocumentItem[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  zoom: number;
  setZoom: (z: number | ((prev: number) => number)) => void;
  pan: { x: number; y: number };
  setPan: (p: { x: number; y: number } | ((prev: { x: number; y: number }) => { x: number; y: number })) => void;
}

export default function IsoMap({
  nodes,
  requirements,
  documents,
  selectedNodeId,
  onSelectNode,
  zoom,
  setZoom,
  pan,
  setPan
}: IsoMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStart = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  const [mobileSearch, setMobileSearch] = useState('');

  // Encontrar el estado de progreso para un nodo específico de forma dinámica
  const getNodeProgressAndStatus = (id: string) => {
    const node = nodes.find(n => n.id === id);
    if (!node) {
      return {
        progress: 0,
        status: NodeStatus.Pendiente,
        briefMessage: 'Sin requisitos'
      };
    }
    const result = calculateProcessProgress(id, requirements, documents);
    return {
      progress: result.progress,
      status: result.status,
      briefMessage: getPrimaryMissingMessage(result)
    };
  };

  // Ajustar controles flotantes de zoom
  const handleZoomIn = () => setZoom(z => Math.min(z + 0.15, 2));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.15, 0.5));
  const handleZoomReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };
  const handleZoomFit = () => {
    // Escala para ajustar según el ancho de pantalla
    const width = window.innerWidth;
    if (width < 768) {
      setZoom(0.55);
      setPan({ x: 0, y: 30 });
    } else if (width < 1024) {
      setZoom(0.75);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(0.95);
      setPan({ x: 0, y: 0 });
    }
  };

  // Manejar el arrastre (Pointer Events)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Evitar arrastrar si se hace clic en un botón o input
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input') || target.closest('a')) {
      return;
    }
    
    setIsDragging(true);
    pointerStart.current = { x: e.clientX, y: e.clientY };
    panStart.current = { ...pan };
    
    if (containerRef.current) {
      containerRef.current.setPointerCapture(e.pointerId);
    }
    e.preventDefault();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    
    const dx = e.clientX - pointerStart.current.x;
    const dy = e.clientY - pointerStart.current.y;
    
    // Límites de arrastre para evitar que se pierda completamente el mapa
    const limitX = 800;
    const limitY = 600;
    
    setPan({
      x: Math.max(-limitX, Math.min(limitX, panStart.current.x + dx)),
      y: Math.max(-limitY, Math.min(limitY, panStart.current.y + dy))
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (containerRef.current) {
        containerRef.current.releasePointerCapture(e.pointerId);
      }
    }
  };

  // Centrar el mapa al inicio
  useEffect(() => {
    handleZoomFit();
  }, []);

  // Estilo de estados
  const getStatusColorClass = (status: NodeStatus) => {
    switch (status) {
      case NodeStatus.Completado:
        return 'bg-emerald-500 text-white';
      case NodeStatus.EnRevision:
        return 'bg-amber-500 text-white';
      case NodeStatus.Vencido:
        return 'bg-red-500 text-white';
      case NodeStatus.NoAplica:
        return 'bg-gray-400 text-white';
      default:
        return 'bg-slate-400 text-white';
    }
  };

  const getStatusBorderClass = (id: string) => {
    const isSel = selectedNodeId === id;
    if (isSel) {
      return 'border-kruse-green ring-3 ring-kruse-green/40 shadow-md';
    }
    return 'border-gray-200 hover:border-kruse-green hover:shadow-xs';
  };

  // Renderizar un cuadro lateral interactivo
  const renderLateralCard = (id: string, title: string, items: string[], side: 'left' | 'right') => {
    const { progress, status } = getNodeProgressAndStatus(id);
    const isSel = selectedNodeId === id;
    
    return (
      <div 
        role="button"
        tabIndex={0}
        aria-selected={isSel}
        aria-label={`Proceso lateral: ${title}`}
        onClick={() => onSelectNode(id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectNode(id);
          }
        }}
        className={`w-full bg-white rounded-xl border text-left transition-all duration-200 cursor-pointer overflow-hidden ${getStatusBorderClass(id)}`}
      >
        {/* Header del cuadro */}
        <div className={`px-3 py-2 flex items-center justify-between transition-colors ${
          isSel ? 'bg-kruse-green text-white' : 'bg-kruse-green-dark text-white'
        }`}>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-rounded text-[18px] text-white">check_circle</span>
            <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
          </div>
        </div>
        
        {/* Contenido (Lista visible con viñetas) */}
        <div className="p-3 bg-white">
          <ul className="space-y-1">
            {items.map((item, idx) => (
              <li key={idx} className="text-[11px] text-kruse-graphite flex items-start gap-1.5 leading-tight font-medium">
                <span className="text-kruse-green font-bold shrink-0 text-xs">•</span>
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* MAP VIEWPORT CONTAINER */}
      <div 
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex-1 min-h-[500px] lg:min-h-[640px] bg-kruse-map-background border border-gray-200 rounded-2xl shadow-inner overflow-hidden select-none touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* GRID CANVAS */}
        <div 
          className="absolute origin-center kruse-map-wrapper p-8"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            width: '1240px',
            left: 'calc(50% - 620px)',
            top: '20px'
          }}
        >
          {/* MAP CONTAINER 3 COLUMNS */}
          <div className="grid grid-cols-[240px_1fr_240px] gap-6 items-start">
            
            {/* 1. COLUMNA IZQUIERDA (ENTRADAS) */}
            <div className="flex flex-col gap-4">
              <div className="bg-kruse-graphite text-white text-[10px] font-extrabold px-3 py-1.5 rounded-lg tracking-wider uppercase text-center shadow-xs">
                ← ENTRADAS DEL SISTEMA
              </div>
              
              {renderLateralCard('contexto', 'Contexto', [
                'Comprensión de la organización',
                'Necesidades partes interesadas',
                'Determinación del alcance',
                'Sistema de Gestión SST-SV'
              ], 'left')}

              {renderLateralCard('liderazgo', 'Liderazgo', [
                'Liderazgo y compromiso',
                'Política de SST-SV',
                'Roles y responsabilidades',
                'Consulta y participación'
              ], 'left')}

              {renderLateralCard('planeacion', 'Planeación', [
                'Riesgos y oportunidades',
                'Identificación de peligros',
                'Evaluación de riesgos viales',
                'Requisitos legales SST'
              ], 'left')}

              {renderLateralCard('soporte', 'Soporte', [
                'Recursos y perfiles',
                'Competencia y capacitación',
                'Toma de conciencia',
                'Información documentada'
              ], 'left')}

              {renderLateralCard('operaciones', 'Operaciones', [
                'Planificación operacional',
                'Preparación ante emergencias',
                'Gestión del cambio vial',
                'Compras y proveedores'
              ], 'left')}
            </div>

            {/* 2. COLUMNA CENTRAL (MAPA PRINCIPAL) */}
            <div className="flex flex-col gap-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
              {/* Título Principal */}
              <div className="text-center py-2.5 bg-kruse-graphite text-white rounded-xl shadow-xs">
                <span className="text-sm font-extrabold tracking-wide uppercase">
                  MAPA DE PROCESOS TRANSPORTES KRUSE SPA.
                </span>
              </div>

              {/* A. BANDA PROCESOS ESTRATEGICOS */}
              <div className="border border-emerald-100 rounded-xl overflow-hidden shadow-xs">
                <button
                  onClick={() => onSelectNode('grupo_estrategicos')}
                  className={`w-full py-2 px-3 text-xs font-extrabold tracking-wider uppercase flex items-center justify-between transition-all duration-200 cursor-pointer ${
                    selectedNodeId === 'grupo_estrategicos'
                      ? 'bg-kruse-green text-white ring-3 ring-kruse-green/40 shadow-xs'
                      : 'bg-kruse-green-dark hover:bg-kruse-green text-white'
                  }`}
                >
                  <span className="flex-1 text-center font-extrabold">PROCESOS ESTRATÉGICOS Y DE GESTIÓN</span>
                  <span className="text-[10px] font-extrabold bg-white/20 px-2 py-0.5 rounded-full shrink-0 ml-2">
                    {calculateGroupProgress('grupo_estrategicos', nodes)}%
                  </span>
                </button>
                
                {/* Política Integrada */}
                <div className="p-3 bg-emerald-50/50 flex flex-col gap-3">
                  <button
                    onClick={() => onSelectNode('politica_integrada_sst_sv')}
                    className={`w-full p-2 rounded-lg border text-center transition-all cursor-pointer flex flex-col justify-between items-center gap-1 min-h-[58px] ${
                      selectedNodeId === 'politica_integrada_sst_sv'
                        ? 'bg-kruse-green text-white border-kruse-green ring-3 ring-kruse-green/30'
                        : 'bg-white hover:bg-emerald-100 text-kruse-green-dark border-emerald-200'
                    }`}
                  >
                    <span className="font-extrabold text-xs">Política Integrada SST – SV</span>
                    <div className="flex items-center justify-center gap-2 mt-0.5">
                      <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-bold ${
                        selectedNodeId === 'politica_integrada_sst_sv' ? 'bg-white/20 text-white' : 'bg-emerald-55 text-kruse-green-dark'
                      }`}>
                        {getNodeProgressAndStatus('politica_integrada_sst_sv').progress}%
                      </span>
                      <span className={`text-[8px] font-bold ${selectedNodeId === 'politica_integrada_sst_sv' ? 'text-white/80' : 'text-gray-500'}`}>
                        {getNodeProgressAndStatus('politica_integrada_sst_sv').briefMessage}
                      </span>
                    </div>
                  </button>

                  {/* 5 Procesos Estratégicos */}
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { id: 'analisis_contexto', label: 'Análisis de Contexto' },
                      { id: 'gestion_riesgos_oportunidades', label: 'Gestión de Riesgos' },
                      { id: 'planificacion_estrategica', label: 'Planif. Estratégica' },
                      { id: 'seguridad_salud_medio_ambiente', label: 'HSE / Prevención' },
                      { id: 'revision_alta_direccion', label: 'Revisión Dirección' }
                    ].map(proc => {
                      const isSel = selectedNodeId === proc.id;
                      const { progress, briefMessage } = getNodeProgressAndStatus(proc.id);
                      return (
                        <button
                          key={proc.id}
                          onClick={() => onSelectNode(proc.id)}
                          className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col justify-between items-center gap-1 min-h-[72px] ${
                            isSel
                              ? 'bg-kruse-green text-white border-kruse-green ring-3 ring-kruse-green/30 shadow-xs'
                              : 'bg-white hover:bg-slate-50 text-kruse-graphite border-gray-200'
                          }`}
                        >
                          <span className="text-[9px] leading-tight font-extrabold break-words max-h-[34px] overflow-hidden">
                            {proc.label}
                          </span>
                          <div className="flex flex-col items-center gap-0.5 mt-auto">
                            <span className={`text-[8px] px-1.5 py-0.2 rounded-full font-bold ${
                              isSel ? 'bg-white/20 text-white' : 'bg-emerald-50 text-kruse-green-dark'
                            }`}>
                              {progress}%
                            </span>
                            <span className={`text-[7px] font-extrabold leading-none ${isSel ? 'text-white/80' : 'text-gray-500'} truncate max-w-[55px]`} title={briefMessage}>
                              {briefMessage}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Flecha Descendente */}
              <div className="flex justify-center -my-3">
                <span className="material-symbols-rounded text-kruse-green text-2xl animate-pulse">arrow_downward</span>
              </div>

              {/* B. BANDA PROCESOS OPERATIVOS */}
              <div className="border border-emerald-100 rounded-xl overflow-hidden shadow-xs">
                <button
                  onClick={() => onSelectNode('grupo_operativos')}
                  className={`w-full py-2 px-3 text-xs font-extrabold tracking-wider uppercase flex items-center justify-between transition-all duration-200 cursor-pointer ${
                    selectedNodeId === 'grupo_operativos'
                      ? 'bg-kruse-green text-white ring-3 ring-kruse-green/40 shadow-xs'
                      : 'bg-kruse-green-dark hover:bg-kruse-green text-white'
                  }`}
                >
                  <span className="flex-1 text-center font-extrabold">PROCESOS OPERATIVOS</span>
                  <span className="text-[10px] font-extrabold bg-white/20 px-2 py-0.5 rounded-full shrink-0 ml-2">
                    {calculateGroupProgress('grupo_operativos', nodes)}%
                  </span>
                </button>
                
                <div className="p-3 bg-emerald-50/50 flex flex-col gap-3">
                  {/* Control Operacional */}
                  <button
                    onClick={() => onSelectNode('control_operacional')}
                    className={`w-full p-2 rounded-lg border text-center transition-all cursor-pointer flex flex-col justify-between items-center gap-1 min-h-[58px] ${
                      selectedNodeId === 'control_operacional'
                        ? 'bg-kruse-green text-white border-kruse-green ring-3 ring-kruse-green/30'
                        : 'bg-white hover:bg-emerald-100 text-kruse-green-dark border-emerald-200'
                    }`}
                  >
                    <span className="font-extrabold text-xs">Control Operacional</span>
                    <div className="flex items-center justify-center gap-2 mt-0.5">
                      <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-bold ${
                        selectedNodeId === 'control_operacional' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-kruse-green-dark'
                      }`}>
                        {getNodeProgressAndStatus('control_operacional').progress}%
                      </span>
                      <span className={`text-[8px] font-bold ${selectedNodeId === 'control_operacional' ? 'text-white/80' : 'text-gray-500'}`}>
                        {getNodeProgressAndStatus('control_operacional').briefMessage}
                      </span>
                    </div>
                  </button>

                  {/* 4 Etapas Horizontales con Flechas */}
                  <div className="flex items-center gap-1 justify-between">
                    {[
                      { id: 'planificacion_operaciones', label: '1. Planif. Operación' },
                      { id: 'carga_origen', label: '2. Carga Origen' },
                      { id: 'traslado', label: '3. Traslado en Ruta' },
                      { id: 'descarga_destino', label: '4. Descarga Destino' }
                    ].map((step, idx) => {
                      const isSel = selectedNodeId === step.id;
                      const { progress, briefMessage } = getNodeProgressAndStatus(step.id);
                      return (
                        <React.Fragment key={step.id}>
                          {idx > 0 && (
                            <span className="material-symbols-rounded text-kruse-green font-bold text-xs shrink-0 select-none">
                              arrow_forward
                            </span>
                          )}
                          <button
                            onClick={() => onSelectNode(step.id)}
                            className={`flex-1 p-1.5 min-h-[66px] rounded-lg border text-center transition-all cursor-pointer flex flex-col justify-between items-center gap-1 ${
                              isSel
                                ? 'bg-kruse-green text-white border-kruse-green ring-3 ring-kruse-green/30 shadow-xs'
                                : 'bg-white hover:bg-slate-50 text-kruse-graphite border-gray-200'
                            }`}
                          >
                            <span className="text-[9px] leading-tight font-extrabold">
                              {step.label}
                            </span>
                            <div className="flex flex-col items-center gap-0.5 mt-auto">
                              <span className={`text-[8px] px-1.5 py-0.2 rounded-full font-bold ${
                                isSel ? 'bg-white/20 text-white' : 'bg-emerald-50 text-kruse-green-dark'
                              }`}>
                                {progress}%
                              </span>
                              <span className={`text-[7px] font-extrabold leading-none ${isSel ? 'text-white/80' : 'text-gray-500'} truncate max-w-[55px]`} title={briefMessage}>
                                {briefMessage}
                              </span>
                            </div>
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Flecha Descendente */}
              <div className="flex justify-center -my-3">
                <span className="material-symbols-rounded text-kruse-green text-2xl">arrow_downward</span>
              </div>

              {/* C. BANDA PROCESOS DE SOPORTE */}
              <div className="border border-emerald-100 rounded-xl overflow-hidden shadow-xs">
                <button
                  onClick={() => onSelectNode('grupo_soporte')}
                  className={`w-full py-2 px-3 text-xs font-extrabold tracking-wider uppercase flex items-center justify-between transition-all duration-200 cursor-pointer ${
                    selectedNodeId === 'grupo_soporte'
                      ? 'bg-kruse-green text-white ring-3 ring-kruse-green/40 shadow-xs'
                      : 'bg-kruse-green-dark hover:bg-kruse-green text-white'
                  }`}
                >
                  <span className="flex-1 text-center font-extrabold">PROCESOS DE SOPORTE</span>
                  <span className="text-[10px] font-extrabold bg-white/20 px-2 py-0.5 rounded-full shrink-0 ml-2">
                    {calculateGroupProgress('grupo_soporte', nodes)}%
                  </span>
                </button>
                
                <div className="p-3 bg-emerald-50/50 flex flex-col gap-2">
                  {/* Fila 1 */}
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { id: 'mantencion', label: 'Mantención' },
                      { id: 'abastecimiento_combustible', label: 'Abast. Combustible' },
                      { id: 'capital_humano', label: 'Capital Humano' },
                      { id: 'control_de_gestion', label: 'Ctrl Gestión' },
                      { id: 'adquisiciones', label: 'Adquisiciones' }
                    ].map(proc => {
                      const isSel = selectedNodeId === proc.id;
                      const { progress, briefMessage } = getNodeProgressAndStatus(proc.id);
                      return (
                        <button
                          key={proc.id}
                          onClick={() => onSelectNode(proc.id)}
                          className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col justify-between items-center min-h-[66px] ${
                            isSel
                              ? 'bg-kruse-green text-white border-kruse-green ring-3 ring-kruse-green/30'
                              : 'bg-white hover:bg-slate-50 text-kruse-graphite border-gray-200'
                          }`}
                        >
                          <span className="text-[9px] leading-tight font-extrabold truncate w-full">
                            {proc.label}
                          </span>
                          <div className="flex flex-col items-center gap-0.5 mt-auto">
                            <span className={`text-[8px] px-1.5 py-0.2 rounded-full font-bold ${
                              isSel ? 'bg-white/20 text-white' : 'bg-emerald-50 text-kruse-green-dark'
                            }`}>
                              {progress}%
                            </span>
                            <span className={`text-[7px] font-extrabold leading-none ${isSel ? 'text-white/80' : 'text-gray-500'} truncate max-w-[55px]`} title={briefMessage}>
                              {briefMessage}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Fila 2 */}
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { id: 'informacion_documentada', label: 'Info Documentada' },
                      { id: 'administracion_finanzas', label: 'Admin y Finanzas' },
                      { id: 'gestion_social', label: 'Gestión Social' },
                      { id: 'comunicaciones', label: 'Comunicaciones' },
                      { id: 'infraestructura_recursos', label: 'Infraestructura' }
                    ].map(proc => {
                      const isSel = selectedNodeId === proc.id;
                      const { progress, briefMessage } = getNodeProgressAndStatus(proc.id);
                      return (
                        <button
                          key={proc.id}
                          onClick={() => onSelectNode(proc.id)}
                          className={`p-1.5 rounded-lg border text-center transition-all cursor-pointer flex flex-col justify-between items-center min-h-[66px] ${
                            isSel
                              ? 'bg-kruse-green text-white border-kruse-green ring-3 ring-kruse-green/30'
                              : 'bg-white hover:bg-slate-50 text-kruse-graphite border-gray-200'
                          }`}
                        >
                          <span className="text-[9px] leading-tight font-extrabold truncate w-full">
                            {proc.label}
                          </span>
                          <div className="flex flex-col items-center gap-0.5 mt-auto">
                            <span className={`text-[8px] px-1.5 py-0.2 rounded-full font-bold ${
                              isSel ? 'bg-white/20 text-white' : 'bg-emerald-50 text-kruse-green-dark'
                            }`}>
                              {progress}%
                            </span>
                            <span className={`text-[7px] font-extrabold leading-none ${isSel ? 'text-white/80' : 'text-gray-500'} truncate max-w-[55px]`} title={briefMessage}>
                              {briefMessage}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* D. EVALUACION DEL DESEMPEÑO Y MEJORAMIENTO (CENTRAL BOTTOM) */}
              <div
                className={`w-full text-left rounded-xl border overflow-hidden transition-all ${
                  selectedNodeId === 'grupo_evaluacion' || selectedNodeId === 'evaluacion_desempeno_mejoramiento'
                    ? 'border-kruse-green ring-3 ring-kruse-green/30 shadow-xs'
                    : 'border-emerald-100 hover:border-kruse-green'
                }`}
              >
                <button
                  onClick={() => onSelectNode('grupo_evaluacion')}
                  className={`w-full py-2 px-3 text-xs font-extrabold tracking-wider uppercase flex items-center justify-between transition-all duration-200 cursor-pointer text-white ${
                    selectedNodeId === 'grupo_evaluacion'
                      ? 'bg-kruse-green'
                      : 'bg-kruse-green-dark hover:bg-kruse-green'
                  }`}
                >
                  <span className="flex-1 text-center font-extrabold">EVALUACIÓN DEL DESEMPEÑO Y MEJORAMIENTO</span>
                  <span className="text-[10px] font-extrabold bg-white/20 px-2 py-0.5 rounded-full shrink-0 ml-2">
                    {calculateGroupProgress('grupo_evaluacion', nodes)}%
                  </span>
                </button>
                
                <button
                  onClick={() => onSelectNode('evaluacion_desempeno_mejoramiento')}
                  className="w-full text-left p-3 bg-emerald-50/30 grid grid-cols-2 gap-4 hover:bg-emerald-100/40 transition-colors"
                >
                  {/* Columna 1 */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-kruse-graphite font-bold">
                      <span className="material-symbols-rounded text-kruse-green text-[14px]">done</span>
                      Seguimiento, medición y análisis
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-kruse-graphite font-bold">
                      <span className="material-symbols-rounded text-kruse-green text-[14px]">done</span>
                      Evaluación del cumplimiento
                    </div>
                  </div>

                  {/* Columna 2 */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-kruse-graphite font-bold">
                      <span className="material-symbols-rounded text-kruse-green text-[14px]">done</span>
                      Incidentes y no conformidades
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-kruse-graphite font-bold">
                      <span className="material-symbols-rounded text-kruse-green text-[14px]">done</span>
                      Acciones correctivas y mejora
                    </div>
                  </div>
                </button>

                {/* Resumen de Estado de Evaluación */}
                <div className="bg-white/60 py-1.5 px-3 border-t border-emerald-100 flex items-center justify-between text-[10px]">
                  <span className="text-gray-500 font-bold">Avance de Evaluación:</span>
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-50 text-kruse-green-dark px-1.5 py-0.5 rounded-full font-bold">
                      {getNodeProgressAndStatus('evaluacion_desempeno_mejoramiento').progress}%
                    </span>
                    <span className="text-gray-700 font-extrabold">
                      • {getNodeProgressAndStatus('evaluacion_desempeno_mejoramiento').briefMessage}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sellos de Certificación ISO Discretos al pie del mapa */}
              {SHOW_ISO_CERTIFICATIONS && (
                <div className="flex justify-center gap-8 pt-2 mt-1 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white text-[9px] font-extrabold shadow-sm">
                      ISO
                    </div>
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[10px] font-bold text-kruse-graphite">45001</span>
                      <span className="text-[8px] text-gray-500 font-bold uppercase">SST Certificado</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-kruse-green-dark flex items-center justify-center text-white text-[9px] font-extrabold shadow-sm">
                      ISO
                    </div>
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[10px] font-bold text-kruse-graphite">39001</span>
                      <span className="text-[8px] text-gray-500 font-bold uppercase">Vial Certificado</span>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* 3. COLUMNA DERECHA (RESULTADOS) */}
            <div className="flex flex-col gap-4">
              <div className="bg-kruse-graphite text-white text-[10px] font-extrabold px-3 py-1.5 rounded-lg tracking-wider uppercase text-center shadow-xs">
                RESULTADOS DEL SISTEMA →
              </div>

              {renderLateralCard('contexto', 'Contexto', [
                'Contexto verificado',
                'Satisfacción partes interesadas',
                'Eficacia operacional',
                'Cultura preventiva'
              ], 'right')}

              {renderLateralCard('planeacion', 'Planeación', [
                'Riesgos viales controlados',
                'Objetivos de seguridad logrados',
                'Programa SST completado',
                'Matriz legal vigente'
              ], 'right')}

              {renderLateralCard('soporte', 'Soporte', [
                'Competencia de conductores',
                'Registros auditados',
                'Flujos comunicativos estables',
                'Información disponible'
              ], 'right')}

              {renderLateralCard('operaciones', 'Operación', [
                'Cero incidentes graves',
                'Control en ruta continuo',
                'Cambios seguros',
                'Contratistas alineados'
              ], 'right')}

              {renderLateralCard('evaluacion_desempeno_lat', 'Evaluación Desempeño', [
                'Revisiones semestrales',
                'Cumplimiento legal',
                'Auditorías conformes',
                'Mejora continua'
              ], 'right')}
            </div>

          </div>
        </div>
      </div>

      {/* CONTROLES DE ZOOM FLOTANTES */}
      <div className="flex items-center justify-between mt-3 px-1 gap-4">
        {/* Leyenda de navegación */}
        <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500 font-medium select-none">
          <span className="material-symbols-rounded text-[16px] text-gray-400">drag_pan</span>
          Arraste el lienzo para navegar • Use la rueda del mouse o los controles de zoom
        </div>

        {/* Zoom controls button group */}
        <div className="flex items-center bg-white border border-gray-200 p-1 rounded-xl shadow-xs gap-1 ml-auto">
          <button 
            onClick={handleZoomOut}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 active:bg-gray-200 cursor-pointer transition-colors"
            title="Alejar"
          >
            <span className="material-symbols-rounded">zoom_out</span>
          </button>
          
          <button 
            onClick={handleZoomReset}
            className="px-2.5 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-gray-600 hover:bg-gray-100 active:bg-gray-200 cursor-pointer transition-colors"
            title="Volver a escala original (100%)"
          >
            {Math.round(zoom * 100)}%
          </button>

          <button 
            onClick={handleZoomIn}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 active:bg-gray-200 cursor-pointer transition-colors"
            title="Acercar"
          >
            <span className="material-symbols-rounded">zoom_in</span>
          </button>

          <div className="w-px h-6 bg-gray-200 mx-1"></div>

          <button 
            onClick={handleZoomFit}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 active:bg-gray-200 cursor-pointer transition-colors"
            title="Ajustar a pantalla"
          >
            <span className="material-symbols-rounded">fit_screen</span>
          </button>
        </div>
      </div>

      {/* SECCIÓN ALTERNATIVA MÓVIL (TEXTUAL LIST ACCESS) */}
      <div className="mt-6 md:hidden bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-sm font-bold text-kruse-graphite mb-2.5 flex items-center gap-1.5">
          <span className="material-symbols-rounded text-kruse-green text-[18px]">list_alt</span>
          Acceso rápido a procesos (Móvil)
        </h3>
        
        {/* Caja de Buscador */}
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Buscar proceso..."
            value={mobileSearch}
            onChange={(e) => setMobileSearch(e.target.value)}
            className="w-full text-xs py-2 pl-8 pr-3 border border-gray-300 rounded-lg focus:outline-none focus:border-kruse-green font-medium"
          />
          <span className="material-symbols-rounded text-gray-400 text-[16px] absolute left-2.5 top-1/2 -translate-y-1/2">
            search
          </span>
          {mobileSearch && (
            <button 
              onClick={() => setMobileSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <span className="material-symbols-rounded text-[16px]">close</span>
            </button>
          )}
        </div>

        {/* Lista de Procesos */}
        <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
          {nodes
            .filter(node => 
              node.title.toLowerCase().includes(mobileSearch.toLowerCase()) ||
              (node.formalName && node.formalName.toLowerCase().includes(mobileSearch.toLowerCase()))
            )
            .map(node => (
              <button
                key={node.id}
                onClick={() => {
                  onSelectNode(node.id);
                  // Opcional: centrar en el viewport en móvil si es necesario
                }}
                className={`w-full text-left p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-colors ${
                  selectedNodeId === node.id
                    ? 'bg-kruse-green text-white border-kruse-green'
                    : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-kruse-graphite'
                }`}
              >
                <div className="flex flex-col leading-tight max-w-[75%]">
                  <span className="truncate">{node.title}</span>
                  <span className={`text-[9px] mt-0.5 uppercase ${selectedNodeId === node.id ? 'text-white/85' : 'text-gray-500'}`}>
                    {node.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                    selectedNodeId === node.id ? 'bg-white/20' : getStatusColorClass(node.status)
                  }`}>
                    {node.progress}%
                  </span>
                  <span className="material-symbols-rounded text-[14px]">chevron_right</span>
                </div>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
