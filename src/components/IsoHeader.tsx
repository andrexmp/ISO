/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ProcessNode, Requirement, DocumentItem, ReqStatus, DocStatus } from '../types';
import { getDynamicDocStatus } from '../utils/progress';

interface IsoHeaderProps {
  nodes: ProcessNode[];
  requirements: Requirement[];
  documents: DocumentItem[];
  onResetMap: () => void;
  onToggleFullscreen: () => void;
  onToggleLibrary: () => void;
  isFullscreen: boolean;
  showLibrary: boolean;
}

export default function IsoHeader({
  nodes,
  requirements,
  documents,
  onResetMap,
  onToggleFullscreen,
  onToggleLibrary,
  isFullscreen,
  showLibrary
}: IsoHeaderProps) {
  // Avance General based strictly on central processes (category != 'lateral' and not a group)
  const centralNodes = nodes.filter(n => n.category !== 'lateral' && !n.id.startsWith('grupo_'));
  const avgProgress = centralNodes.length > 0
    ? Math.round(centralNodes.reduce((acc, curr) => acc + curr.progress, 0) / centralNodes.length)
    : 0;

  const reqCumplidos = requirements.filter(r => r.status === ReqStatus.Cumple).length;
  const totalReqs = requirements.length;

  // Real-time dynamic document counts
  const docsVigentes = documents.filter(d => getDynamicDocStatus(d) === DocStatus.Vigente).length;
  const docsPorVencer = documents.filter(d => getDynamicDocStatus(d) === DocStatus.PorVencer).length;
  const docsVencidos = documents.filter(d => getDynamicDocStatus(d) === DocStatus.Vencido).length;

  return (
    <div className="mb-6 flex flex-col gap-4">
      {/* Título Principal */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-kruse-green-dark uppercase tracking-wider">SSO / Sistema de Gestión</span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-kruse-graphite tracking-tight">Plataforma ISO</h1>
          <p className="text-sm text-gray-500 font-medium">Mapa de procesos y gestión documental (Normas ISO 45001 / ISO 39001)</p>
        </div>

        {/* Botones de Control */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onResetMap}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 shadow-xs transition-colors cursor-pointer"
            title="Ajustar el zoom y posición del mapa al original"
          >
            <span className="material-symbols-rounded text-[18px]">fit_screen</span>
            Ajustar mapa
          </button>

          <button
            onClick={onToggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 shadow-xs transition-colors cursor-pointer"
          >
            <span className="material-symbols-rounded text-[18px]">
              {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
            </span>
            {isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
          </button>

          <button
            onClick={onToggleLibrary}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg shadow-sm transition-all cursor-pointer ${
              showLibrary
                ? 'bg-kruse-graphite text-white'
                : 'bg-kruse-green hover:bg-kruse-green-dark text-white'
            }`}
          >
            <span className="material-symbols-rounded text-[18px]">folder_open</span>
            {showLibrary ? 'Ver mapa de procesos' : 'Biblioteca documental'}
          </button>
        </div>
      </div>

      {/* Tarjetas de Indicadores Rápidos (KPIs) compactos */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* KPI 1: Avance */}
        <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <span className="material-symbols-rounded text-[24px]">donut_large</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Avance General</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-extrabold text-kruse-graphite">{avgProgress}%</span>
              <span className="text-[10px] text-emerald-600 font-semibold">Centrales</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Requisitos */}
        <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <span className="material-symbols-rounded text-[24px]">fact_check</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Requisitos Cumplidos</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-extrabold text-kruse-graphite">
                {reqCumplidos}<span className="text-xs text-gray-400 font-medium">/{totalReqs}</span>
              </span>
              <span className="text-[10px] text-blue-600 font-semibold">
                {Math.round((reqCumplidos / (totalReqs || 1)) * 100)}%
              </span>
            </div>
          </div>
        </div>

        {/* KPI 3: Doc. Vigentes */}
        <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-50 text-kruse-green-dark flex items-center justify-center shrink-0">
            <span className="material-symbols-rounded text-[24px]">task_alt</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Documentos Vigentes</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-extrabold text-kruse-graphite">
                {docsVigentes}<span className="text-xs text-gray-400 font-medium">/{documents.length}</span>
              </span>
              <span className="text-[10px] text-green-700 font-semibold">Vigentes</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Doc. por Vencer */}
        <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <span className="material-symbols-rounded text-[24px]">warning_amber</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Por Vencer / Vencidos</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-extrabold text-kruse-graphite">
                {docsPorVencer + docsVencidos}
              </span>
              <span className="text-[10px] text-amber-600 font-semibold">En Alerta</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
