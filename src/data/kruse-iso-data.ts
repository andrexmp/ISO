/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProcessNode, Requirement, DocumentItem, ProcessNote, NodeStatus, ReqStatus, DocStatus } from '../types';

export const initialNodes: ProcessNode[] = [
  // --- LATERAL COLUMNS ---
  {
    id: 'contexto',
    title: 'Contexto de la Organización',
    formalName: 'Sistema de Gestión SST-SV - Contexto',
    category: 'lateral',
    description: 'Análisis sistemático de los factores internos y externos, necesidades de las partes interesadas y alcance del sistema integrado de gestión.',
    objective: 'Determinar los límites y aplicabilidad del Sistema de Gestión de la Seguridad y Salud en el Trabajo (SST - ISO 45001) y Seguridad Vial (SV - ISO 39001).',
    responsible: 'Gerente de Seguridad y Salud Ocupacional (SSO)',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-15'
  },
  {
    id: 'liderazgo',
    title: 'Liderazgo y Participación',
    formalName: 'Liderazgo y Participación de los Trabajadores',
    category: 'lateral',
    description: 'Compromiso de la alta dirección, definición de políticas, establecimiento de roles y el fomento de la consulta y participación de los trabajadores.',
    objective: 'Asegurar que la alta dirección demuestre liderazgo activo y garantice la participación de los comités paritarios.',
    responsible: 'Gerente General / Comité Paritario de Higiene y Seguridad (CPHS)',
    status: NodeStatus.Completado,
    progress: 95,
    lastUpdated: '2026-06-20'
  },
  {
    id: 'planeacion',
    title: 'Planeación',
    formalName: 'Planificación de SST y Seguridad Vial',
    category: 'lateral',
    description: 'Identificación de peligros, evaluación de riesgos laborales y viales, determinación de requisitos legales y establecimiento de objetivos corporativos.',
    objective: 'Identificar de manera preventiva riesgos y oportunidades que afecten la seguridad de la flota y el personal.',
    responsible: 'Jefe de Prevención de Riesgos',
    status: NodeStatus.EnRevision,
    progress: 75,
    lastUpdated: '2026-06-18'
  },
  {
    id: 'soporte',
    title: 'Soporte',
    formalName: 'Recursos, Competencia y Comunicación de Apoyo',
    category: 'lateral',
    description: 'Gestión de recursos, perfiles de cargo, capacitación, concientización laboral, flujos de comunicación y control de información documentada.',
    objective: 'Garantizar el soporte logístico, administrativo y de capital humano competente para el funcionamiento correcto de las operaciones.',
    responsible: 'Gerente de Personas y Administración',
    status: NodeStatus.Completado,
    progress: 85,
    lastUpdated: '2026-06-22'
  },
  {
    id: 'operaciones',
    title: 'Operación',
    formalName: 'Planificación y Control Operacional de Transportes',
    category: 'lateral',
    description: 'Controles operacionales en ruta, protocolos de carga y descarga, planes de emergencia, gestión del cambio y control de contratistas.',
    objective: 'Establecer e implementar procesos necesarios para cumplir los requisitos de la prestación de servicios de transporte terrestre.',
    responsible: 'Gerente de Operaciones y Logística',
    status: NodeStatus.EnRevision,
    progress: 80,
    lastUpdated: '2026-06-24'
  },
  {
    id: 'evaluacion_desempeno_lat',
    title: 'Evaluación del Desempeño',
    formalName: 'Auditoría y Revisión Directiva',
    category: 'lateral',
    description: 'Monitoreo de indicadores clave, evaluación de cumplimiento legal, realización de auditorías internas y revisiones ejecutivas.',
    objective: 'Evaluar sistemáticamente la eficacia del sistema de gestión y el cumplimiento de las metas anuales SST-SV.',
    responsible: 'Jefe de Auditoría y Control de Gestión',
    status: NodeStatus.Pendiente,
    progress: 40,
    lastUpdated: '2026-06-10'
  },

  // --- CENTRAL MAP TOP (ESTRATEGICOS) ---
  {
    id: 'politica_integrada_sst_sv',
    title: 'Política Integrada SST - SV',
    formalName: 'Política Integrada de Seguridad, Salud en el Trabajo y Seguridad Vial',
    category: 'estrategico',
    description: 'Declaración oficial que establece las directrices de Kruse en materias de prevención de accidentes viales y salud laboral de los conductores.',
    objective: 'Guiar el comportamiento corporativo hacia el cero daño, cero accidentes y el cumplimiento estricto de la legislación aplicable.',
    responsible: 'Gerente General / Directorio',
    status: NodeStatus.Completado,
    progress: 100,
    lastUpdated: '2026-05-01'
  },
  {
    id: 'analisis_contexto',
    title: 'Análisis de Contexto',
    formalName: 'Análisis de Contexto Estratégico',
    category: 'estrategico',
    description: 'Análisis continuo de factores externos como cambios normativos, condiciones de rutas nacionales y del mercado de transporte.',
    objective: 'Identificar tendencias de entorno que requieran mitigaciones proactivas en nuestro modelo operativo de transporte.',
    responsible: 'Gerente de Seguridad y Salud Ocupacional (SSO)',
    status: NodeStatus.Completado,
    progress: 95,
    lastUpdated: '2026-05-10'
  },
  {
    id: 'gestion_riesgos_oportunidades',
    title: 'Gestión de Riesgos y Oport.',
    formalName: 'Gestión de Riesgos y Oportunidades del Negocio',
    category: 'estrategico',
    description: 'Evaluación corporativa de amenazas estratégicas, desviaciones normativas y oportunidades de mejora tecnológica en la flota.',
    objective: 'Garantizar la resiliencia del negocio del transporte y la mitigación de fallos operacionales catastróficos.',
    responsible: 'Jefe de Auditoría y Control de Gestión',
    status: NodeStatus.EnRevision,
    progress: 80,
    lastUpdated: '2026-06-12'
  },
  {
    id: 'planificacion_estrategica',
    title: 'Planificación Estratégica',
    formalName: 'Planificación Estratégica del Portal Kruse',
    category: 'estrategico',
    description: 'Establecimiento de las metas anuales de transporte, renovación de flota pesada, inversiones en seguridad y expansión de sucursales.',
    objective: 'Alinear los recursos físicos, financieros y humanos con las expectativas de crecimiento seguro del holding.',
    responsible: 'Gerente General',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-05-20'
  },
  {
    id: 'seguridad_salud_medio_ambiente',
    title: 'Seguridad, Salud y Medio Ambiente',
    formalName: 'Gestión Integrada de Seguridad, Salud y Medio Ambiente (HSE)',
    category: 'estrategico',
    description: 'Coordinación centralizada de las campañas preventivas, dotación de implementos de seguridad (EPP) y control de huella de carbono en ruta.',
    objective: 'Promover espacios de trabajo limpios y conductores sanos bajo un estándar ambientalmente responsable.',
    responsible: 'Gerente de Seguridad y Salud Ocupacional (SSO)',
    status: NodeStatus.Completado,
    progress: 92,
    lastUpdated: '2026-06-21'
  },
  {
    id: 'revision_alta_direccion',
    title: 'Revisión por la Alta Dirección',
    formalName: 'Revisión Directiva del Sistema de Gestión',
    category: 'estrategico',
    description: 'Evaluación ejecutiva semestral de los resultados, auditorías, no conformidades y cambios necesarios en las políticas de Kruse.',
    objective: 'Mantener la idoneidad y adecuación de los estándares corporativos ante variaciones operacionales.',
    responsible: 'Gerente General',
    status: NodeStatus.EnRevision,
    progress: 70,
    lastUpdated: '2026-06-11'
  },

  // --- CENTRAL MAP MIDDLE (OPERATIVOS) ---
  {
    id: 'control_operacional',
    title: 'Control Operacional',
    formalName: 'Control Operacional Global de Flotas',
    category: 'operativo',
    description: 'Supervisión centralizada del cumplimiento de velocidades, bitácoras de descanso, check-lists de pre-ruta y cumplimiento legal.',
    objective: 'Garantizar el apego estricto a las normas de seguridad vial durante todas las fases operacionales.',
    responsible: 'Jefe de Operaciones',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-25'
  },
  {
    id: 'planificacion_operaciones',
    title: 'Planificación de las operaciones',
    formalName: 'Planificación de Servicios de Transporte',
    category: 'operativo',
    description: 'Asignación técnica de rutas, selección de conductores con competencias adecuadas, programación horaria de descansos y asignación de tractos.',
    objective: 'Programar viajes seguros que eviten la fatiga laboral y maximicen la eficiencia del combustible.',
    responsible: 'Planificador de Despachos',
    status: NodeStatus.Completado,
    progress: 95,
    lastUpdated: '2026-06-22'
  },
  {
    id: 'carga_origen',
    title: 'Carga en Origen',
    formalName: 'Protocolo de Seguridad en Carga',
    category: 'operativo',
    description: 'Verificación del correcto estibamiento, peso por eje, amarre de carga, control de fatiga del conductor inicial y firma de guías.',
    objective: 'Asegurar que ningún camión Kruse inicie ruta con desbalances de carga o fallas mecánicas iniciales.',
    responsible: 'Supervisor de Patio / Despachador',
    status: NodeStatus.Completado,
    progress: 92,
    lastUpdated: '2026-06-20'
  },
  {
    id: 'traslado',
    title: 'Traslado',
    formalName: 'Control y Monitoreo en Ruta',
    category: 'operativo',
    description: 'Monitoreo GPS activo 24/7, control de velocidad máxima en autopistas, alertas de desvíos, reporte de condiciones de ruta y fatiga.',
    objective: 'Efectuar la navegación vial de la flota de manera segura bajo las velocidades legales establecidas.',
    responsible: 'Operador de Central de Monitoreo',
    status: NodeStatus.EnRevision,
    progress: 88,
    lastUpdated: '2026-06-25'
  },
  {
    id: 'descarga_destino',
    title: 'Descarga en Destino',
    formalName: 'Protocolo de Descarga e Inspección de Retorno',
    category: 'operativo',
    description: 'Inspección de entrega de carga, ingreso seguro a instalaciones del cliente, control de descarga de materiales e inspección visual post-ruta.',
    objective: 'Finalizar la prestación de servicio con cero incidentes de descarga y verificar el estado físico del camión.',
    responsible: 'Supervisor de Destino / Conductor',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-23'
  },

  // --- CENTRAL MAP SUPPORT (SOPORTE) ---
  {
    id: 'mantencion',
    title: 'Mantención',
    formalName: 'Mantenimiento Preventivo y Correctivo de Flota',
    category: 'soporte',
    description: 'Planificación de pautas de mantención, revisión técnica de camiones, cambio de neumáticos, sistemas de frenos y dirección.',
    objective: 'Garantizar el 100% de disponibilidad de flota pesada en óptimas condiciones mecánicas.',
    responsible: 'Jefe de Taller y Mantenimiento',
    status: NodeStatus.Completado,
    progress: 95,
    lastUpdated: '2026-06-20'
  },
  {
    id: 'abastecimiento_combustible',
    title: 'Abastecimiento de combustible',
    formalName: 'Control de Abastecimiento y Consumo de Combustible',
    category: 'soporte',
    description: 'Gestión de cargas en puntos propios y convenios de carretera, control de rendimiento (km/l) por conductor y camión.',
    objective: 'Abastecer de forma oportuna, segura y eficiente la energía para la operación vial de Kruse.',
    responsible: 'Encargado de Abastecimiento',
    status: NodeStatus.Completado,
    progress: 100,
    lastUpdated: '2026-06-24'
  },
  {
    id: 'capital_humano',
    title: 'Capital Humano',
    formalName: 'Gestión de Personas, Capacitación y Bienestar',
    category: 'soporte',
    description: 'Contratación de conductores profesionales, control de licencias A5, capacitación vial interactiva, inducciones de fatiga y salud.',
    objective: 'Disponer de capital humano calificado, con altos estándares de conducta y bienestar integral.',
    responsible: 'Gerente de Personas',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-18'
  },
  {
    id: 'control_de_gestion',
    title: 'Control de Gestión',
    formalName: 'Monitoreo de Indicadores y Resultados',
    category: 'soporte',
    description: 'Elaboración de tableros de rendimiento (KPI) de siniestralidad vial, horas de descanso, capacitaciones y multas.',
    objective: 'Proveer visibilidad cuantitativa sobre el desempeño operativo y financiero del portal.',
    responsible: 'Jefe de Auditoría y Control de Gestión',
    status: NodeStatus.EnRevision,
    progress: 75,
    lastUpdated: '2026-06-14'
  },
  {
    id: 'adquisiciones',
    title: 'Adquisiciones',
    formalName: 'Compras Corporativas e Inventario',
    category: 'soporte',
    description: 'Gestión de compras de repuestos críticos, adquisición de EPP certificados, control de herramientas de taller e insumos.',
    objective: 'Garantizar el stock permanente de repuestos homologados de seguridad.',
    responsible: 'Jefe de Adquisiciones',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-19'
  },
  {
    id: 'informacion_documentada',
    title: 'Información Documentada',
    formalName: 'Control de Documentos del SG SST-SV',
    category: 'soporte',
    description: 'Codificación, control de versiones, revisión ejecutiva de documentos, almacenamiento digital y biblioteca de procedimientos.',
    objective: 'Mantener la integridad de los registros normativos y resguardar la última versión oficial de las políticas.',
    responsible: 'Administrador de Gestión Documental',
    status: NodeStatus.Completado,
    progress: 100,
    lastUpdated: '2026-06-25'
  },
  {
    id: 'administracion_finanzas',
    title: 'Administración y Finanzas',
    formalName: 'Finanzas y Administración de Holding Kruse',
    category: 'soporte',
    description: 'Control de caja, pago a proveedores de transporte, cobro de facturas y financiamiento para la renovación periódica de flota.',
    objective: 'Sostener la viabilidad financiera necesaria para ejecutar inversiones en tecnología de seguridad vial.',
    responsible: 'Gerente de Administración y Finanzas',
    status: NodeStatus.Completado,
    progress: 95,
    lastUpdated: '2026-06-20'
  },
  {
    id: 'gestion_social',
    title: 'Gestión Social',
    formalName: 'Relacionamiento Comunitario y Entorno Social',
    category: 'soporte',
    description: 'Vínculo con municipalidades, juntas de vecinos aledañas a rutas críticas, control de ruidos y programas de responsabilidad social.',
    objective: 'Minimizar las externalidades negativas de las rutas y establecer lazos de mutuo beneficio con el entorno social.',
    responsible: 'Jefe de Comunicaciones y RSE',
    status: NodeStatus.Completado,
    progress: 80,
    lastUpdated: '2026-05-15'
  },
  {
    id: 'comunicaciones',
    title: 'Comunicaciones',
    formalName: 'Comunicaciones Internas y Corporativas',
    category: 'soporte',
    description: 'Diseño y difusión de afiches preventivos, diarios murales digitales, comunicados oficiales de alertas climáticas en ruta y campañas radiales.',
    objective: 'Fomentar la conciencia preventiva en todos los niveles operativos del portal mediante canales eficaces.',
    responsible: 'Coordinador de Comunicaciones Internas',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-22'
  },
  {
    id: 'infraestructura_recursos',
    title: 'Infraestructura y Recursos',
    formalName: 'Gestión de Instalaciones, Patios de Carga y Recursos',
    category: 'soporte',
    description: 'Mantención de patios de estacionamiento, luminarias de seguridad, zonas de descanso de conductores, casino de alimentación y talleres.',
    objective: 'Brindar instalaciones seguras, limpias e higiénicas para el desarrollo óptimo del trabajo.',
    responsible: 'Jefe de Infraestructura',
    status: NodeStatus.Completado,
    progress: 90,
    lastUpdated: '2026-06-18'
  },

  // --- CENTRAL MAP BOTTOM (EVALUACION Y MEJORAMIENTO) ---
  {
    id: 'evaluacion_desempeno_mejoramiento',
    title: 'Evaluación del Desempeño y Mejoramiento',
    formalName: 'Evaluación y Mejoramiento Continuo SST-SV',
    category: 'evaluacion',
    description: 'Contiene las actividades de medición, análisis de accidentes viales, no conformidades, auditorías internas de seguridad y acciones correctivas.',
    objective: 'Cerrar el ciclo de mejora continua PHVA garantizando que las fallas operacionales gatillen investigaciones formales y mitigaciones.',
    responsible: 'Jefe de Prevención de Riesgos / Jefatura de SSO',
    status: NodeStatus.EnRevision,
    progress: 72,
    lastUpdated: '2026-06-25'
  }
];

export const initialRequirements: Requirement[] = [
  // Contexto (Lateral)
  {
    id: 'req_contexto_1',
    processId: 'contexto',
    name: 'Manual SG-SST',
    description: 'Manual general donde se describe el Sistema de Gestión de Seguridad y Salud en el Trabajo bajo norma ISO 45001.',
    responsible: 'Gerente de SSO',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-10',
    dateDue: '2027-01-10',
    observation: 'Manual actualizado para el periodo 2026. Cumple con la estructura de alto nivel.',
    requiresEvidence: true
  },
  {
    id: 'req_contexto_2',
    processId: 'contexto',
    name: 'Política SST-SV',
    description: 'Política general que declara el compromiso de Kruse con la seguridad de sus colaboradores y conductores en ruta.',
    responsible: 'Gerente General',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-15',
    dateDue: '2027-01-15',
    observation: 'Firmada y publicada en las sucursales principales.',
    requiresEvidence: true
  },
  {
    id: 'req_contexto_3',
    processId: 'contexto',
    name: 'Análisis FODA',
    description: 'Documento de matriz de Fortalezas, Oportunidades, Debilidades y Amenazas enfocado en los aspectos logísticos y laborales.',
    responsible: 'Jefe de Prevención',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-12',
    dateDue: '2027-02-12',
    observation: 'Se incluye matriz de riesgos asociados a los factores de entorno.',
    requiresEvidence: true
  },

  // Liderazgo (Lateral)
  {
    id: 'req_lider_1',
    processId: 'liderazgo',
    name: 'Política SST Corporativa',
    description: 'Declaración corporativa sobre la protección activa frente a riesgos laborales de conductores.',
    responsible: 'Gerente General',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-15',
    dateDue: '2027-01-15',
    observation: 'Actualizado y firmado por alta dirección.',
    requiresEvidence: false
  },
  {
    id: 'req_lider_2',
    processId: 'liderazgo',
    name: 'Organigrama Integrado',
    description: 'Estructura organizacional con indicación clara de jerarquías y reportes de seguridad vial y SSO.',
    responsible: 'Gerente de Personas',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-05',
    dateDue: '2027-01-05',
    observation: 'Refleja la nueva Jefatura de Monitoreo.',
    requiresEvidence: true
  },
  {
    id: 'req_lider_5',
    processId: 'liderazgo',
    name: 'Actas de Constitución CPHS',
    description: 'Recopilación de actas de constitución y mensuales del Comité Paritario de Higiene y Seguridad.',
    responsible: 'Secretario del CPHS',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-11',
    dateDue: '2027-01-11',
    observation: 'Comité constituido formalmente ante la Inspección del Trabajo.',
    requiresEvidence: true
  },

  // Planeación (Lateral)
  {
    id: 'req_plan_1',
    processId: 'planeacion',
    name: 'Matriz de identificación de peligros IPER',
    description: 'Registro IPER principal para todas las operaciones viales de camiones de Kruse.',
    responsible: 'Jefe de Prevención',
    status: ReqStatus.EnRevision,
    dateRegistered: '2026-03-15',
    dateDue: '2026-09-15',
    observation: 'Se está modificando para incorporar nuevas rutas de la zona norte.',
    requiresEvidence: true
  },

  // Soporte (Lateral)
  {
    id: 'req_sop_1',
    processId: 'soporte',
    name: 'Descriptor de Procesos de Apoyo',
    description: 'Fichas técnicas que estructuran los procesos de soporte y su relación con seguridad.',
    responsible: 'Jefe de Operaciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-15',
    dateDue: '2027-02-15',
    observation: 'Define claramente las interacciones logísticas.',
    requiresEvidence: false
  },

  // Operaciones (Lateral)
  {
    id: 'req_ope_2',
    processId: 'operaciones',
    name: 'Plan de Emergencia Vial',
    description: 'Protocolo de acción rápida ante choques viales, volcamiento de tolvas, derrames e incendios.',
    responsible: 'Jefe de Prevención',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-10',
    dateDue: '2027-03-10',
    observation: 'Distribución física de teléfonos de emergencia completada.',
    requiresEvidence: true
  },

  // Evaluación Desempeño (Lateral)
  {
    id: 'req_eva_1',
    processId: 'evaluacion_desempeno_lat',
    name: 'Procedimiento de seguimiento de KPI',
    description: 'PR-EVA-001 que establece la medición bimestral de desviaciones de velocidad de choferes.',
    responsible: 'Jefe de Control de Gestión',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-01',
    dateDue: '2027-02-01',
    observation: 'Lecturas automatizadas mediante telemetría satelital.',
    requiresEvidence: false
  },

  // --- CENTRAL NODES (PROCESOS CENTRALES) ---

  // 1. política_integrada_sst_sv
  {
    id: 'req_politica_1',
    processId: 'politica_integrada_sst_sv',
    name: 'Publicación y difusión de la Política Integrada',
    description: 'Publicación de la política integrada SST-SV firmada en murales, sucursales y sitio web.',
    responsible: 'Gerente General',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-15',
    dateDue: '2027-01-15',
    observation: 'Poli-integrada difundida y visible para todos los conductores.',
    requiresEvidence: true
  },
  {
    id: 'req_politica_2',
    processId: 'politica_integrada_sst_sv',
    name: 'Revisión anual de pertinencia de la política',
    description: 'Informe de revisión de la política integrada por parte de la alta dirección.',
    responsible: 'Gerente de SSO',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-05-10',
    dateDue: '2027-05-10',
    observation: 'Aprobada sin modificaciones para el presente ciclo.',
    requiresEvidence: false
  },

  // 2. analisis_contexto
  {
    id: 'req_analisis_c1',
    processId: 'analisis_contexto',
    name: 'Identificación de partes interesadas',
    description: 'Procedimiento e informe de consulta de partes interesadas (conductores, clientes mineros, proveedores).',
    responsible: 'Gerente de SSO',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-12',
    dateDue: '2027-02-12',
    observation: 'Analizado el impacto de las comunidades colindantes a las sucursales.',
    requiresEvidence: true
  },
  {
    id: 'req_analisis_c2',
    processId: 'analisis_contexto',
    name: 'Matriz FODA de transporte integrado',
    description: 'Matriz con fortalezas y debilidades viales e internas del sector transportes.',
    responsible: 'Jefe de Prevención',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-15',
    dateDue: '2027-02-15',
    observation: 'Revisión periódica de riesgos geográficos y climáticos.',
    requiresEvidence: false
  },

  // 3. gestion_riesgos_oportunidades
  {
    id: 'req_riesgos_1',
    processId: 'gestion_riesgos_oportunidades',
    name: 'Matriz de riesgos corporativos del negocio',
    description: 'Evaluación anual de riesgos financieros, operacionales, climáticos y de seguridad vial.',
    responsible: 'Jefe de Control de Gestión',
    status: ReqStatus.EnRevision,
    dateRegistered: '2026-04-12',
    dateDue: '2026-10-12',
    observation: 'Incorpora el riesgo de interrupciones climáticas invernales.',
    requiresEvidence: true
  },
  {
    id: 'req_riesgos_2',
    processId: 'gestion_riesgos_oportunidades',
    name: 'Plan de contingencia por interrupción de rutas',
    description: 'Protocolo de acción ante desvíos por desastres naturales, accidentes graves o cortes de ruta.',
    responsible: 'Jefe de Operaciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-04-15',
    dateDue: '2027-04-15',
    observation: 'Vías alternativas validadas con los despachadores de patio.',
    requiresEvidence: false
  },

  // 4. planificacion_estrategica
  {
    id: 'req_plan_est_1',
    processId: 'planificacion_estrategica',
    name: 'Definición de objetivos estratégicos SST-SV',
    description: 'Establecimiento cuantitativo de metas de accidentabilidad y siniestros de Kruse.',
    responsible: 'Gerente de SSO',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-15',
    dateDue: '2026-12-31',
    observation: 'Fijado un límite de menos de 1.5% de siniestralidad anual.',
    requiresEvidence: true
  },
  {
    id: 'req_plan_est_2',
    processId: 'planificacion_estrategica',
    name: 'Aprobación de presupuestos de seguridad vial',
    description: 'Asignación de recursos financieros para adquisición de sensores de somnolencia e IA facial.',
    responsible: 'Gerente General',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-20',
    dateDue: '2026-12-31',
    observation: 'Presupuestos visados para la primera etapa de telemetría inteligente.',
    requiresEvidence: false
  },

  // 5. seguridad_salud_medio_ambiente
  {
    id: 'req_hse_1',
    processId: 'seguridad_salud_medio_ambiente',
    name: 'Plan de gestión ambiental en ruta',
    description: 'Monitoreo de emisiones de la flota pesada y almacenamiento de residuos peligrosos en talleres.',
    responsible: 'Gerente de SSO',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-10',
    dateDue: '2027-03-10',
    observation: 'Control de huella de carbono incorporado en el balance semestral.',
    requiresEvidence: true
  },
  {
    id: 'req_hse_2',
    processId: 'seguridad_salud_medio_ambiente',
    name: 'Inspecciones periódicas de condiciones de higiene',
    description: 'Check-list de comedores, duchas y cabinas de camiones para resguardo de la salud laboral.',
    responsible: 'Jefe de Prevención',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-15',
    dateDue: '2026-12-31',
    observation: 'Auditorías internas mensuales con excelentes resultados.',
    requiresEvidence: false
  },

  // 6. revision_alta_direccion
  {
    id: 'req_rev_dir_1',
    processId: 'revision_alta_direccion',
    name: 'Actas de revisión directiva del sistema integrado',
    description: 'Documento formal de la revisión ejecutiva de metas, incidentes, no conformidades y auditorías.',
    responsible: 'Gerente General',
    status: ReqStatus.EnRevision,
    dateRegistered: '2026-06-11',
    dateDue: '2026-12-31',
    observation: 'Revisión ejecutiva en desarrollo; borrador en manos del Directorio.',
    requiresEvidence: true
  },
  {
    id: 'req_rev_dir_2',
    processId: 'revision_alta_direccion',
    name: 'Informe de cumplimiento de acuerdos directivos',
    description: 'Seguimiento táctico del cumplimiento de los compromisos adquiridos en actas previas.',
    responsible: 'Jefe de Control de Gestión',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-05-15',
    dateDue: '2026-11-15',
    observation: '90% de los compromisos anteriores se encuentran cerrados.',
    requiresEvidence: false
  },

  // 7. control_operacional
  {
    id: 'req_control_op1',
    processId: 'control_operacional',
    name: 'Control de velocidades máximas por telemetría',
    description: 'Instalación de alertas en central GPS ante excesos sobre los límites legales establecidos.',
    responsible: 'Jefe de Operaciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-20',
    dateDue: '2027-01-20',
    observation: 'Límite programado en 90 km/h estricto con alertas sonoras en cabina.',
    requiresEvidence: true
  },
  {
    id: 'req_control_op2',
    processId: 'control_operacional',
    name: 'Checklist pre-ruta de tractos y ramplas',
    description: 'Formulario obligatorio de revisión de luces, frenos, neumáticos y dirección antes de salir a ruta.',
    responsible: 'Supervisor de Patio',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-10',
    dateDue: '2027-02-10',
    observation: 'Ningún camión se despacha sin firma del checklist.',
    requiresEvidence: false
  },

  // 8. planificacion_operaciones
  {
    id: 'req_plan_op1',
    processId: 'planificacion_operaciones',
    name: 'Planificación de viajes para mitigación de fatiga',
    description: 'Diseño de hojas de ruta con asignación de paradas y 8 horas de sueño continuo entre turnos.',
    responsible: 'Planificador de Despachos',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-22',
    dateDue: '2027-01-22',
    observation: 'Programación semanal monitoreada para evitar solapamiento de jornadas.',
    requiresEvidence: true
  },
  {
    id: 'req_plan_op2',
    processId: 'planificacion_operaciones',
    name: 'Validación de rutas críticas y desvíos autorizados',
    description: 'Mapeo oficial de áreas seguras de estacionamiento y pernocta autorizadas en carreteras chilenas.',
    responsible: 'Jefe de Operaciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-05',
    dateDue: '2027-02-05',
    observation: 'Zonas de descanso demarcadas para la ruta Santiago-Calama.',
    requiresEvidence: false
  },

  // 9. carga_origen
  {
    id: 'req_carga_or1',
    processId: 'carga_origen',
    name: 'Procedimiento de trincado y sujeción de carga pesada',
    description: 'Normativa interna para amarrar bobinas, contenedores y estructuras metálicas con eslingas certificadas.',
    responsible: 'Supervisor de Patio',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-18',
    dateDue: '2027-02-18',
    observation: 'Inspección visual de eslingas previa al tensado obligatorio.',
    requiresEvidence: true
  },
  {
    id: 'req_carga_or2',
    processId: 'carga_origen',
    name: 'Verificación de peso bruto y distribución por eje en romana',
    description: 'Control de pesaje para evitar multas de vialidad y volcamientos por exceso de carga por eje.',
    responsible: 'Operador de Romana',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-15',
    dateDue: '2027-01-15',
    observation: 'Certificados de romana Kruse vigentes emitidos por laboratorio externo.',
    requiresEvidence: false
  },

  // 10. traslado
  {
    id: 'req_traslado_1',
    processId: 'traslado',
    name: 'Monitoreo activo 24/7 de fatiga y somnolencia',
    description: 'Reporte diario de alertas de cabina por pestañeos largos o desviaciones viales.',
    responsible: 'Operador de Central de Monitoreo',
    status: ReqStatus.EnRevision,
    dateRegistered: '2026-06-25',
    dateDue: '2026-12-31',
    observation: 'Aumento estacional de alertas nocturnas bajo análisis.',
    requiresEvidence: true
  },
  {
    id: 'req_traslado_2',
    processId: 'traslado',
    name: 'Control de pausas activas obligatorias',
    description: 'Detenciones obligatorias de 15 minutos de descanso cada 4 horas de conducción.',
    responsible: 'Operador de Central de Monitoreo',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-10',
    dateDue: '2027-03-10',
    observation: 'Comprobación de paradas mediante registro GPS de motor apagado.',
    requiresEvidence: false
  },

  // 11. descarga_destino
  {
    id: 'req_descarga_1',
    processId: 'descarga_destino',
    name: 'Protocolo de descarga segura en faenas mineras',
    description: 'Instrucciones técnicas de posicionamiento, uso de cuñas y delimitación del radio de volteo.',
    responsible: 'Supervisor de Destino',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-20',
    dateDue: '2027-02-20',
    observation: 'Uso obligatorio de chaleco reflectivo de alta visibilidad durante maniobras.',
    requiresEvidence: true
  },
  {
    id: 'req_descarga_2',
    processId: 'descarga_destino',
    name: 'Inspección técnica de retorno y entrega de guías',
    description: 'Revisión final del camión post-descarga para descartar averías en chasis o tolva.',
    responsible: 'Conductor',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-30',
    dateDue: '2027-01-30',
    observation: 'Guías firmadas sin novedades ni daños logísticos.',
    requiresEvidence: false
  },

  // 12. mantencion
  {
    id: 'req_mant_1',
    processId: 'mantencion',
    name: 'Programa de mantención preventiva de flota',
    description: 'Pautas rigurosas de cambio de aceites, filtros, revisión de frenos y neumáticos por kilometraje.',
    responsible: 'Jefe de Taller y Mantenimiento',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-10',
    dateDue: '2027-01-10',
    observation: 'Mantenimientos preventivos ejecutados al día en sucursales.',
    requiresEvidence: true
  },
  {
    id: 'req_mant_2',
    processId: 'mantencion',
    name: 'Certificación y calibración de instrumentos de taller',
    description: 'Calibración anual de torquímetros de neumáticos y alineadores láser.',
    responsible: 'Jefe de Taller',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-15',
    dateDue: '2027-02-15',
    observation: 'Instrumentos aprobados por laboratorio de metrología oficial.',
    requiresEvidence: false
  },

  // 13. abastecimiento_combustible
  {
    id: 'req_comb_1',
    processId: 'abastecimiento_combustible',
    name: 'Protocolo de recarga segura de diésel',
    description: 'Uso obligatorio de mallas de puesta a tierra y extintores vigentes en las islas de combustible.',
    responsible: 'Encargado de Abastecimiento',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-01',
    dateDue: '2027-03-01',
    observation: 'Sistemas de corte automático de flujo de diésel inspeccionados.',
    requiresEvidence: true
  },
  {
    id: 'req_comb_2',
    processId: 'abastecimiento_combustible',
    name: 'Monitoreo diario de consumos km/l por unidad',
    description: 'Detección proactiva de fugas o fallas mecánicas severas mediante variaciones extremas de consumo.',
    responsible: 'Encargado de Abastecimiento',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-25',
    dateDue: '2027-01-25',
    observation: 'Sistema digitalizado integrado con telemetría del motor.',
    requiresEvidence: false
  },

  // 14. capital_humano
  {
    id: 'req_cap_hum1',
    processId: 'capital_humano',
    name: 'Exámenes psicosensométricos rigurosos',
    description: 'Evaluación periódica de capacidad de visión nocturna, tiempos de reacción y audición de conductores.',
    responsible: 'Gerente de Personas',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-12',
    dateDue: '2027-01-12',
    observation: 'Exámenes en convenio con la Mutual de Seguridad vigentes.',
    requiresEvidence: true
  },
  {
    id: 'req_cap_hum2',
    processId: 'capital_humano',
    name: 'Control de vigencia de licencias profesionales A5',
    description: 'Auditoría mensual de hojas de vida del conductor emitidas por el Registro Civil.',
    responsible: 'Gerente de Personas',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-10',
    dateDue: '2027-02-10',
    observation: 'Base de datos digitalizada con alertas automatizadas por vecimiento de licencias.',
    requiresEvidence: false
  },

  // 15. control_de_gestion
  {
    id: 'req_ctrl_g1',
    processId: 'control_de_gestion',
    name: 'Publicación mensual de dashboard de KPI',
    description: 'Informe consolidado de tasas de frecuencia, severidad y kilómetros acumulados.',
    responsible: 'Jefe de Control de Gestión',
    status: ReqStatus.EnRevision,
    dateRegistered: '2026-06-14',
    dateDue: '2026-12-31',
    observation: 'Publicado el dashboard del mes de mayo; bajo revisión del Comité Ejecutivo.',
    requiresEvidence: true
  },
  {
    id: 'req_ctrl_g2',
    processId: 'control_de_gestion',
    name: 'Control y descargas de telemetría de frenadas bruscas',
    description: 'Reporte de excesos o desaceleraciones peligrosas en pendientes de alta montaña.',
    responsible: 'Jefe de Control de Gestión',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-01',
    dateDue: '2027-03-01',
    observation: 'Planes de remediación aplicados de inmediato a los choferes observados.',
    requiresEvidence: false
  },

  // 16. adquisiciones
  {
    id: 'req_adq_1',
    processId: 'adquisiciones',
    name: 'Certificación de fabricante para repuestos de seguridad',
    description: 'Compra exclusiva de pastillas de freno, neumáticos y suspensiones con certificados de homologación.',
    responsible: 'Jefe de Adquisiciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-22',
    dateDue: '2027-01-22',
    observation: 'Proveedores autorizados cumplen con la pauta de calidad Kruse.',
    requiresEvidence: true
  },
  {
    id: 'req_adq_2',
    processId: 'adquisiciones',
    name: 'Evaluación del stock de elementos de protección personal (EPP)',
    description: 'Stock crítico de chalecos, guantes, cascos y antiparras para conductores y mecánicos.',
    responsible: 'Encargado de Bodega',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-05',
    dateDue: '2026-12-31',
    observation: 'Inventario físico coincide con el sistema ERP al 100%.',
    requiresEvidence: false
  },

  // 17. informacion_documentada
  {
    id: 'req_inf_doc1',
    processId: 'informacion_documentada',
    name: 'Listado maestro de documentos integrado',
    description: 'Matriz consolidada con las últimas versiones aprobadas de instructivos, políticas y manuales.',
    responsible: 'Administrador Documental',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-10',
    dateDue: '2027-01-10',
    observation: 'Respaldos digitales ordenados según norma ISO.',
    requiresEvidence: true
  },
  {
    id: 'req_inf_doc2',
    processId: 'informacion_documentada',
    name: 'Procedimiento de control de documentos ilegibles',
    description: 'Procedimiento PR-SOP-002 de retiro de copias obsoletas impresas en las cabinas de camiones.',
    responsible: 'Administrador Documental',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-15',
    dateDue: '2027-02-15',
    observation: 'Campañas mensuales de destrucción de registros fuera de vigencia.',
    requiresEvidence: false
  },

  // 18. administracion_finanzas
  {
    id: 'req_fin_1',
    processId: 'administracion_finanzas',
    name: 'Pólizas vigentes de seguros de tractos y cargas',
    description: 'Seguros con coberturas ampliadas contra choques, volcamientos e impacto ambiental por derrame.',
    responsible: 'Gerente de Administración y Finanzas',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-20',
    dateDue: '2027-01-20',
    observation: 'Pólizas contratadas con vigencia anual.',
    requiresEvidence: true
  },
  {
    id: 'req_fin_2',
    processId: 'administracion_finanzas',
    name: 'Presupuesto de emergencia y rescate vial',
    description: 'Disponibilidad de fondos inmediatos para contratación de grúas pesadas o contención química.',
    responsible: 'Gerente de Administración y Finanzas',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-03-01',
    dateDue: '2026-12-31',
    observation: 'Fondo de caja activo y revisado semanalmente.',
    requiresEvidence: false
  },

  // 19. gestion_social
  {
    id: 'req_social_1',
    processId: 'gestion_social',
    name: 'Protocolo de mitigación de ruidos en zonas residenciales',
    description: 'Instrucciones viales que prohiben el uso de freno de motor al cruzar por poblados rurales.',
    responsible: 'Jefe de RSE',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-05-15',
    dateDue: '2027-05-15',
    observation: 'Cero denuncias vecinales por ruidos molestos en el trimestre.',
    requiresEvidence: true
  },
  {
    id: 'req_social_2',
    processId: 'gestion_social',
    name: 'Campañas de prevención de atropellos en colegios rurales',
    description: 'Visitas formativas de conductores Kruse para concientizar sobre el punto ciego de camiones pesados.',
    responsible: 'Jefe de Comunicaciones y RSE',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-04-10',
    dateDue: '2026-11-10',
    observation: 'Excelente acogida comunitaria en la escuela de Til Til.',
    requiresEvidence: false
  },

  // 20. comunicaciones
  {
    id: 'req_com_1',
    processId: 'comunicaciones',
    name: 'Difusión de boletines de prevención y fatiga',
    description: 'Envío de cápsulas informativas y afiches de seguridad a la app corporativa.',
    responsible: 'Coordinador de Comunicaciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-18',
    dateDue: '2027-01-18',
    observation: 'Afiches de fatiga vial publicados en los diarios murales digitales.',
    requiresEvidence: true
  },
  {
    id: 'req_com_2',
    processId: 'comunicaciones',
    name: 'Información de alertas climáticas invernales',
    description: 'Boletín de alertas ante nieve, viento blanco o lluvias torrenciales en el paso Los Libertadores.',
    responsible: 'Coordinador de Comunicaciones',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-05-01',
    dateDue: '2026-12-31',
    observation: 'Alertas tempranas coordinadas directamente con la central GPS.',
    requiresEvidence: false
  },

  // 21. infraestructura_recursos
  {
    id: 'req_infra_1',
    processId: 'infraestructura_recursos',
    name: 'Inspección de luminarias y habitabilidad de patios',
    description: 'Revisiones de seguridad del cerco perimetral, iluminación nocturna de patios de camiones.',
    responsible: 'Jefe de Infraestructura',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-18',
    dateDue: '2027-01-18',
    observation: 'Focos de alta potencia instalados en la sucursal norte.',
    requiresEvidence: true
  },
  {
    id: 'req_infra_2',
    processId: 'infraestructura_recursos',
    name: 'Protocolo de higiene de dormitorios de turnos',
    description: 'Mantenimiento preventivo de colchones, duchas calientes y casino para descanso de choferes.',
    responsible: 'Jefe de Infraestructura',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-02-15',
    dateDue: '2027-02-15',
    observation: 'Servicio de limpieza externa auditado semanalmente.',
    requiresEvidence: false
  },

  // 22. evaluacion_desempeno_mejoramiento
  {
    id: 'req_e_mej_1',
    processId: 'evaluacion_desempeno_mejoramiento',
    name: 'Procedimiento de investigación de accidentes viales',
    description: 'Procedimiento formal de análisis de causa raíz mediante árbol de causas.',
    responsible: 'Jefe de Prevención',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-18',
    dateDue: '2027-01-18',
    observation: 'Obligatorio ante cualquier siniestro en ruta con daño material o personal.',
    requiresEvidence: true
  },
  {
    id: 'req_e_mej_2',
    processId: 'evaluacion_desempeno_mejoramiento',
    name: 'Procedimiento de No Conformidades y SAC',
    description: 'Instructivo para documentar desvíos operacionales y levantar solicitudes de acción correctiva (SAC).',
    responsible: 'Gerente de SSO',
    status: ReqStatus.Cumple,
    dateRegistered: '2026-01-20',
    dateDue: '2027-01-20',
    observation: 'Normado en PR-MEJ-002, versión digitalizada.',
    requiresEvidence: false
  },
  {
    id: 'req_e_mej_4',
    processId: 'evaluacion_desempeno_mejoramiento',
    name: 'Bitácora central de acciones correctivas (SAC)',
    description: 'Bitácora central con fecha de levantamiento, responsables y estados de cierre de incidentes viales.',
    responsible: 'Encargado Documental',
    status: ReqStatus.EnRevision,
    dateRegistered: '2026-06-01',
    dateDue: '2026-09-01',
    observation: 'Existen 3 SAC abiertas por retraso de mantención preventiva de remolques.',
    requiresEvidence: true
  }
];

export const initialDocuments: DocumentItem[] = [
  {
    id: 'doc_1',
    processId: 'contexto',
    requirementId: 'req_contexto_1',
    name: 'Manual-Sistema-Gestion-Kruse-2026.pdf',
    extension: 'pdf',
    size: '2.4 MB',
    dateUploaded: '2026-01-10',
    dateDue: '2027-01-10',
    responsible: 'Gerente de SSO',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_2',
    processId: 'contexto',
    requirementId: 'req_contexto_2',
    name: 'Politica-SST-SV-Firmada.pdf',
    extension: 'pdf',
    size: '1.1 MB',
    dateUploaded: '2026-01-15',
    dateDue: '2027-01-15',
    responsible: 'Gerente General',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_3',
    processId: 'contexto',
    requirementId: 'req_contexto_3',
    name: 'Matriz-FODA-Logistica-V1.xlsx',
    extension: 'xlsx',
    size: '350 KB',
    dateUploaded: '2026-02-12',
    dateDue: '2027-02-12',
    responsible: 'Jefe de Prevención',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_4',
    processId: 'liderazgo',
    requirementId: 'req_lider_2',
    name: 'Organigrama-Corporativo-Kruse-2026.png',
    extension: 'png',
    size: '480 KB',
    dateUploaded: '2026-01-05',
    dateDue: '2027-01-05',
    responsible: 'Gerente de Personas',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_5',
    processId: 'liderazgo',
    requirementId: 'req_lider_5',
    name: 'Acta-Constitucion-CPHS-2026.pdf',
    extension: 'pdf',
    size: '1.8 MB',
    dateUploaded: '2026-01-11',
    dateDue: '2027-01-11',
    responsible: 'Secretario del CPHS',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_6',
    processId: 'planeacion',
    requirementId: 'req_plan_1',
    name: 'Matriz-IPER-Rutas-Nacionales.xlsx',
    extension: 'xlsx',
    size: '1.2 MB',
    dateUploaded: '2026-03-15',
    dateDue: '2026-09-15',
    responsible: 'Jefe de Prevención',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_7',
    processId: 'operaciones',
    requirementId: 'req_ope_2',
    name: 'Plan-Emergencia-Vial-Kruse-Ed2.pdf',
    extension: 'pdf',
    size: '3.1 MB',
    dateUploaded: '2026-03-10',
    dateDue: '2027-03-10',
    responsible: 'Jefe de Prevención',
    status: DocStatus.Vigente
  },

  // Documentos vinculados a procesos centrales
  {
    id: 'doc_politica_1',
    processId: 'politica_integrada_sst_sv',
    requirementId: 'req_politica_1',
    name: 'Politica-Integrada-SST-SV-Firmada.pdf',
    extension: 'pdf',
    size: '1.2 MB',
    dateUploaded: '2026-01-15',
    dateDue: '2027-01-15',
    responsible: 'Gerente General',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_analisis_1',
    processId: 'analisis_contexto',
    requirementId: 'req_analisis_c1',
    name: 'Informe-Consulta-Partes-Interesadas.pdf',
    extension: 'pdf',
    size: '1.9 MB',
    dateUploaded: '2026-02-12',
    dateDue: '2027-02-12',
    responsible: 'Gerente de SSO',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_riesgos_1',
    processId: 'gestion_riesgos_oportunidades',
    requirementId: 'req_riesgos_1',
    name: 'Matriz-Riesgos-Operacionales-2026.xlsx',
    extension: 'xlsx',
    size: '890 KB',
    dateUploaded: '2026-04-12',
    dateDue: '2026-10-12',
    responsible: 'Jefe de Control de Gestión',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_plan_est_1',
    processId: 'planificacion_estrategica',
    requirementId: 'req_plan_est_1',
    name: 'Objetivos-SST-SV-Plan-Estrategico.pdf',
    extension: 'pdf',
    size: '1.4 MB',
    dateUploaded: '2026-01-15',
    dateDue: '2026-12-31',
    responsible: 'Gerente de SSO',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_hse_1',
    processId: 'seguridad_salud_medio_ambiente',
    requirementId: 'req_hse_1',
    name: 'Plan-Gestion-Ambiental-Talleres.pdf',
    extension: 'pdf',
    size: '2.1 MB',
    dateUploaded: '2026-03-10',
    dateDue: '2027-03-10',
    responsible: 'Gerente de SSO',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_rev_dir_1',
    processId: 'revision_alta_direccion',
    requirementId: 'req_rev_dir_1',
    name: 'Acta-Revision-Alta-Direccion-Semestre1.pdf',
    extension: 'pdf',
    size: '1.5 MB',
    dateUploaded: '2026-06-11',
    dateDue: '2026-12-31',
    responsible: 'Gerente General',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_control_op1',
    processId: 'control_operacional',
    requirementId: 'req_control_op1',
    name: 'Reporte-Satelital-Velocidades.xlsx',
    extension: 'xlsx',
    size: '1.1 MB',
    dateUploaded: '2026-01-20',
    dateDue: '2027-01-20',
    responsible: 'Jefe de Operaciones',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_plan_op1',
    processId: 'planificacion_operaciones',
    requirementId: 'req_plan_op1',
    name: 'Plan-Mitigacion-Fatiga-Conduccion.pdf',
    extension: 'pdf',
    size: '1.2 MB',
    dateUploaded: '2026-01-22',
    dateDue: '2027-01-22',
    responsible: 'Planificador de Despachos',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_carga_or1',
    processId: 'carga_origen',
    requirementId: 'req_carga_or1',
    name: 'Procedimiento-Trincado-Estiba-Segura.pdf',
    extension: 'pdf',
    size: '1.6 MB',
    dateUploaded: '2026-02-18',
    dateDue: '2027-02-18',
    responsible: 'Supervisor de Patio',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_traslado_1',
    processId: 'traslado',
    requirementId: 'req_traslado_1',
    name: 'Informe-Telemetria-Fatiga-Ruta.xlsx',
    extension: 'xlsx',
    size: '1.4 MB',
    dateUploaded: '2026-06-25',
    dateDue: '2026-12-31',
    responsible: 'Operador de Central de Monitoreo',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_descarga_1',
    processId: 'descarga_destino',
    requirementId: 'req_descarga_1',
    name: 'Instructivo-Descarga-Segura-Minas.pdf',
    extension: 'pdf',
    size: '1.3 MB',
    dateUploaded: '2026-02-20',
    dateDue: '2027-02-20',
    responsible: 'Supervisor de Destino',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_mant_1',
    processId: 'mantencion',
    requirementId: 'req_mant_1',
    name: 'Plan-Mantenimiento-Flota-Preventivo.xlsx',
    extension: 'xlsx',
    size: '2.5 MB',
    dateUploaded: '2026-01-10',
    dateDue: '2027-01-10',
    responsible: 'Jefe de Taller y Mantenimiento',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_comb_1',
    processId: 'abastecimiento_combustible',
    requirementId: 'req_comb_1',
    name: 'Protocolo-Carga-Combustible-Seguro.pdf',
    extension: 'pdf',
    size: '1.2 MB',
    dateUploaded: '2026-03-01',
    dateDue: '2027-03-01',
    responsible: 'Encargado de Abastecimiento',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_cap_hum1',
    processId: 'capital_humano',
    requirementId: 'req_cap_hum1',
    name: 'Resultados-Polisomnografias-Conductores.pdf',
    extension: 'pdf',
    size: '1.8 MB',
    dateUploaded: '2026-01-12',
    dateDue: '2027-01-12',
    responsible: 'Gerente de Personas',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_ctrl_g1',
    processId: 'control_de_gestion',
    requirementId: 'req_ctrl_g1',
    name: 'Reporte-Siniestralidad-Mensual.xlsx',
    extension: 'xlsx',
    size: '1.1 MB',
    dateUploaded: '2026-06-14',
    dateDue: '2026-12-31',
    responsible: 'Jefe de Control de Gestión',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_adq_1',
    processId: 'adquisiciones',
    requirementId: 'req_adq_1',
    name: 'Fichas-Homologacion-Repuestos-Frenos.pdf',
    extension: 'pdf',
    size: '1.5 MB',
    dateUploaded: '2026-01-22',
    dateDue: '2027-01-22',
    responsible: 'Jefe de Adquisiciones',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_inf_doc1',
    processId: 'informacion_documentada',
    requirementId: 'req_inf_doc1',
    name: 'Listado-Maestro-Documentacion-SST.xlsx',
    extension: 'xlsx',
    size: '1.1 MB',
    dateUploaded: '2026-01-10',
    dateDue: '2027-01-10',
    responsible: 'Administrador Documental',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_fin_1',
    processId: 'administracion_finanzas',
    requirementId: 'req_fin_1',
    name: 'Polizas-Seguros-Flota-Kruse-Vigente.pdf',
    extension: 'pdf',
    size: '3.5 MB',
    dateUploaded: '2026-01-20',
    dateDue: '2027-01-20',
    responsible: 'Gerente de Administración y Finanzas',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_social_1',
    processId: 'gestion_social',
    requirementId: 'req_social_1',
    name: 'Protocolo-Ruidos-Zonas-Residenciales.pdf',
    extension: 'pdf',
    size: '1.1 MB',
    dateUploaded: '2026-05-15',
    dateDue: '2027-05-15',
    responsible: 'Jefe de RSE',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_com_1',
    processId: 'comunicaciones',
    requirementId: 'req_com_1',
    name: 'Boletin-Fatiga-Campana-Prevevativa.pdf',
    extension: 'pdf',
    size: '1.3 MB',
    dateUploaded: '2026-01-18',
    dateDue: '2027-01-18',
    responsible: 'Coordinador de Comunicaciones',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_infra_1',
    processId: 'infraestructura_recursos',
    requirementId: 'req_infra_1',
    name: 'Inspeccion-Instalaciones-Patios-Kruse.pdf',
    extension: 'pdf',
    size: '2.1 MB',
    dateUploaded: '2026-01-18',
    dateDue: '2027-01-18',
    responsible: 'Jefe de Infraestructura',
    status: DocStatus.Vigente
  },
  {
    id: 'doc_e_mej_1',
    processId: 'evaluacion_desempeno_mejoramiento',
    requirementId: 'req_e_mej_1',
    name: 'Protocolo-Investigacion-Accidentes-Vial.pdf',
    extension: 'pdf',
    size: '1.4 MB',
    dateUploaded: '2026-01-18',
    dateDue: '2027-01-18',
    responsible: 'Jefe de Prevención',
    status: DocStatus.Vigente
  }
];

export const initialNotes: ProcessNote[] = [
  {
    id: 'note_1',
    processId: 'contexto',
    author: 'Andrés Martínez',
    date: '2026-06-25 09:30',
    content: 'Se completó la revisión anual de la política de seguridad. Los cambios fueron menores, principalmente actualizando la nomenclatura corporativa.'
  },
  {
    id: 'note_2',
    processId: 'planeacion',
    author: 'Javier González',
    date: '2026-06-22 14:15',
    content: 'Recordar que la auditoría de Mutual de Seguridad está programada para la quincena de julio. Debemos tener la matriz legal y el IPER 100% visados.'
  },
  {
    id: 'note_3',
    processId: 'operaciones',
    author: 'Andrés Martínez',
    date: '2026-06-26 11:00',
    content: 'El simulacro de derrame de diésel en el patio de Santiago demostró una excelente capacidad de reacción (menos de 4 minutos para contención primaria). Se está cargando el informe fotográfico.'
  }
];
