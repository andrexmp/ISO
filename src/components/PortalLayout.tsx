/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

interface PortalLayoutProps {
  children: React.ReactNode;
  activeModule: string;
}

export default function PortalLayout({ children, activeModule }: PortalLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-kruse-background flex flex-col font-sans text-kruse-graphite antialiased">
      {/* HEADER GLOBAL */}
      <header className="bg-kruse-surface border-b border-gray-200 sticky top-0 z-50 shadow-xs px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo Kruse Hexagonal SVG */}
          <div className="flex items-center gap-2">
            <div className="relative w-10 h-10 flex items-center justify-center bg-kruse-green rounded-lg shadow-sm" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <span className="text-white font-extrabold text-xl tracking-tighter">K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-kruse-graphite">KRUSE</span>
              <span className="text-[10px] text-gray-500 font-semibold tracking-wider -mt-1">PORTAL CORPORATIVO</span>
            </div>
          </div>
          
          <div className="h-6 w-px bg-gray-200 mx-2 hidden md:block"></div>
          
          {/* Menu Toggle */}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Toggle Sidebar"
          >
            <span className="material-symbols-rounded block">menu</span>
          </button>
        </div>

        {/* Info Derecha - Usuario Conectado */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-xs text-gray-500 font-medium">Sábado, 27 de Junio, 2026</span>
            <span className="text-xs text-kruse-green font-semibold">Sistema de Gestión Integrado</span>
          </div>

          <div className="h-8 w-px bg-gray-200 hidden lg:block"></div>

          {/* User Profile Info */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-kruse-green-dark text-white flex items-center justify-center font-bold text-sm shadow-inner">
              AM
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold text-gray-800">Andrés Martínez</span>
              <span className="text-[11px] text-gray-500 mt-0.5">an.martinezperez@gmail.com</span>
            </div>
          </div>

          <button className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all" title="Cerrar Sesión">
            <span className="material-symbols-rounded">logout</span>
          </button>
        </div>
      </header>

      {/* CUERPO DEL PORTAL */}
      <div className="flex flex-1 relative">
        {/* SIDEBAR */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0 -translate-x-full md:w-16 md:translate-x-0'} transition-all duration-300 bg-kruse-graphite text-gray-300 flex flex-col border-r border-slate-800 shrink-0 z-40`}>
          <div className="flex flex-col justify-between flex-1 overflow-y-auto">
            <div className="py-4">
              {/* Seccion de Navegación */}
              <div className="px-3 mb-2">
                <p className={`text-[10px] font-bold text-gray-500 tracking-wider uppercase px-3 ${!sidebarOpen && 'md:hidden'}`}>Navegación</p>
              </div>

              <nav className="space-y-1 px-2">
                <a href="#inicio" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                  <span className="material-symbols-rounded">home</span>
                  <span className={`${!sidebarOpen && 'md:hidden'}`}>Inicio</span>
                </a>
                <a href="#operaciones" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                  <span className="material-symbols-rounded">local_shipping</span>
                  <span className={`${!sidebarOpen && 'md:hidden'}`}>Operaciones</span>
                </a>
                <a href="#flota" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                  <span className="material-symbols-rounded">construction</span>
                  <span className={`${!sidebarOpen && 'md:hidden'}`}>Flota y Equipos</span>
                </a>
                <a href="#conductores" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                  <span className="material-symbols-rounded">badge</span>
                  <span className={`${!sidebarOpen && 'md:hidden'}`}>Conductores</span>
                </a>

                {/* Submenú de Sistema de Gestión (Activo) */}
                <div className="pt-2">
                  <div className={`px-3 py-1.5 flex items-center justify-between text-[10px] font-bold text-gray-500 tracking-wider uppercase ${!sidebarOpen && 'md:hidden'}`}>
                    <span>Sistema de Gestión</span>
                  </div>
                  <div className="mt-1 space-y-1">
                    <a href="#iso" className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium bg-kruse-green text-white transition-colors shadow-xs`}>
                      <span className="material-symbols-rounded">shield</span>
                      <span className={`${!sidebarOpen && 'md:hidden'}`}>Plataforma ISO</span>
                    </a>
                    <a href="#siniestros" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                      <span className="material-symbols-rounded">dangerous</span>
                      <span className={`${!sidebarOpen && 'md:hidden'}`}>Control de Siniestros</span>
                    </a>
                    <a href="#cphs" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                      <span className="material-symbols-rounded">groups</span>
                      <span className={`${!sidebarOpen && 'md:hidden'}`}>Comités Paritarios</span>
                    </a>
                  </div>
                </div>

                <div className="pt-2">
                  <div className={`px-3 py-1.5 text-[10px] font-bold text-gray-500 tracking-wider uppercase ${!sidebarOpen && 'md:hidden'}`}>
                    <span>Utilidades</span>
                  </div>
                  <a href="#reportes" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                    <span className="material-symbols-rounded">bar_chart</span>
                    <span className={`${!sidebarOpen && 'md:hidden'}`}>Reportes</span>
                  </a>
                  <a href="#configuracion" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors text-gray-400">
                    <span className="material-symbols-rounded">settings</span>
                    <span className={`${!sidebarOpen && 'md:hidden'}`}>Configuración</span>
                  </a>
                </div>
              </nav>
            </div>

            {/* Footer de Sidebar */}
            <div className="p-3 border-t border-slate-800">
              <div className={`flex items-center gap-2 p-2 rounded-lg bg-slate-900/50 ${!sidebarOpen && 'md:justify-center'}`}>
                <span className="material-symbols-rounded text-kruse-green">workspace_premium</span>
                <div className={`flex flex-col leading-none ${!sidebarOpen && 'md:hidden'}`}>
                  <span className="text-xs font-bold text-white">ISO 45001 / 39001</span>
                  <span className="text-[9px] text-gray-500 mt-1">Kruse Certificado</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <main className="flex-1 min-w-0 overflow-y-auto p-4 md:p-6 lg:p-8 flex flex-col">
          {/* Breadcrumb */}
          <nav className="mb-4 flex items-center gap-2 text-xs font-medium text-gray-500">
            <span className="hover:text-kruse-green transition-colors cursor-pointer">Inicio</span>
            <span className="material-symbols-rounded text-[14px]">chevron_right</span>
            <span className="hover:text-kruse-green transition-colors cursor-pointer">SST / Sistema de Gestión</span>
            <span className="material-symbols-rounded text-[14px]">chevron_right</span>
            <span className="text-kruse-graphite font-semibold">Plataforma ISO</span>
          </nav>

          {children}
        </main>
      </div>
    </div>
  );
}
