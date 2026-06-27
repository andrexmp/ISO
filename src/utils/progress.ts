/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  ProcessNode, 
  Requirement, 
  DocumentItem, 
  NodeStatus, 
  ReqStatus, 
  DocStatus,
  ProcessGroup,
  RequirementProgressDetail,
  ProcessProgressResult
} from '../types';

export const REQUIREMENT_STATUS_WEIGHT = {
  [ReqStatus.Cumple]: 1,
  [ReqStatus.EnRevision]: 0.5,
  [ReqStatus.Pendiente]: 0,
  [ReqStatus.NoCumple]: 0,
  [ReqStatus.NoAplica]: 0
};

export const processGroups: ProcessGroup[] = [
  {
    id: 'grupo_estrategicos',
    title: 'Procesos Estratégicos y de Gestión',
    childIds: [
      'politica_integrada_sst_sv',
      'analisis_contexto',
      'gestion_riesgos_oportunidades',
      'planificacion_estrategica',
      'seguridad_salud_medio_ambiente',
      'revision_alta_direccion'
    ]
  },
  {
    id: 'grupo_operativos',
    title: 'Procesos Operativos',
    childIds: [
      'control_operacional',
      'planificacion_operaciones',
      'carga_origen',
      'traslado',
      'descarga_destino'
    ]
  },
  {
    id: 'grupo_soporte',
    title: 'Procesos de Soporte',
    childIds: [
      'mantencion',
      'abastecimiento_combustible',
      'capital_humano',
      'control_de_gestion',
      'adquisiciones',
      'informacion_documentada',
      'administracion_finanzas',
      'gestion_social',
      'comunicaciones',
      'infraestructura_recursos'
    ]
  },
  {
    id: 'grupo_evaluacion',
    title: 'Evaluación del Desempeño y Mejoramiento',
    childIds: [
      'evaluacion_desempeno_mejoramiento'
    ]
  }
];

/**
 * Get dynamic document status based on current date.
 */
export function getDynamicDocStatus(doc: { dateDue?: string; status: DocStatus }): DocStatus {
  if (!doc.dateDue) return doc.status;
  const today = new Date().toISOString().split('T')[0];
  if (doc.dateDue < today) {
    return DocStatus.Vencido;
  }
  
  const dateDueObj = new Date(doc.dateDue);
  const todayObj = new Date(today);
  const diffTime = dateDueObj.getTime() - todayObj.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays <= 30) {
    return DocStatus.PorVencer;
  }
  
  if (doc.status === DocStatus.EnRevision) {
    return DocStatus.EnRevision;
  }
  
  return DocStatus.Vigente;
}

/**
 * Calculates score and status for an individual requirement based on documents.
 */
export function calculateRequirementScore(
  requirement: Requirement,
  documents: DocumentItem[]
): RequirementProgressDetail {
  const requiresEvidence = requirement.requiresEvidence !== false;

  // Rule: status == NoAplica is excluded or score is 0
  if (requirement.status === ReqStatus.NoAplica) {
    return {
      requirementId: requirement.id,
      requirementName: requirement.name,
      processId: requirement.processId,
      score: 0,
      status: ReqStatus.NoAplica,
      requiresEvidence,
      hasDocument: false
    };
  }

  // 1. Requirement does NOT require evidence
  if (!requiresEvidence) {
    let score = 0;
    if (requirement.status === ReqStatus.Cumple) score = 100;
    else if (requirement.status === ReqStatus.EnRevision) score = 50;

    let missingReason: string | undefined;
    let recommendedAction: string | undefined;

    if (requirement.status === ReqStatus.Pendiente || requirement.status === ReqStatus.NoCumple) {
      missingReason = 'Requisito pendiente de cumplimiento manual.';
      recommendedAction = 'Ir a Requisitos para actualizar el estado.';
    } else if (requirement.status === ReqStatus.EnRevision) {
      missingReason = 'Requisito en revisión manual.';
      recommendedAction = 'Revisar y marcar como Cumple.';
    }

    return {
      requirementId: requirement.id,
      requirementName: requirement.name,
      processId: requirement.processId,
      score,
      status: requirement.status,
      requiresEvidence: false,
      hasDocument: false,
      missingReason,
      recommendedAction
    };
  }

  // 2. Requirement requires evidence -> search for a CURRENT linked document
  const currentDocs = documents.filter(d => 
    d.processId === requirement.processId && 
    d.requirementId === requirement.id && 
    d.isCurrent !== false
  );

  if (currentDocs.length === 0) {
    return {
      requirementId: requirement.id,
      requirementName: requirement.name,
      processId: requirement.processId,
      score: 0,
      status: ReqStatus.Pendiente,
      requiresEvidence: true,
      hasDocument: false,
      missingReason: 'Falta adjuntar evidencia.',
      recommendedAction: 'Adjuntar evidencia para respaldar este requisito.'
    };
  }

  // Evaluate the dynamic status of the current document
  const doc = currentDocs[0];
  const dynStatus = getDynamicDocStatus(doc);

  if (dynStatus === DocStatus.EnRevision) {
    return {
      requirementId: requirement.id,
      requirementName: requirement.name,
      processId: requirement.processId,
      score: 50,
      status: ReqStatus.EnRevision,
      requiresEvidence: true,
      hasDocument: true,
      documentStatus: DocStatus.EnRevision,
      missingReason: 'Evidencia cargada, pendiente de revisión.',
      recommendedAction: 'Revisar la evidencia adjunta.'
    };
  }

  if (dynStatus === DocStatus.PorVencer) {
    return {
      requirementId: requirement.id,
      requirementName: requirement.name,
      processId: requirement.processId,
      score: 75,
      status: ReqStatus.EnRevision,
      requiresEvidence: true,
      hasDocument: true,
      documentStatus: DocStatus.PorVencer,
      missingReason: 'Evidencia válida, pero próxima a vencer.',
      recommendedAction: 'Renovar el documento antes de su vencimiento.'
    };
  }

  if (dynStatus === DocStatus.Vigente) {
    return {
      requirementId: requirement.id,
      requirementName: requirement.name,
      processId: requirement.processId,
      score: 100,
      status: ReqStatus.Cumple,
      requiresEvidence: true,
      hasDocument: true,
      documentStatus: DocStatus.Vigente
    };
  }

  // docStatus === DocStatus.Vencido
  return {
    requirementId: requirement.id,
    requirementName: requirement.name,
    processId: requirement.processId,
    score: 0,
    status: ReqStatus.NoCumple,
    requiresEvidence: true,
    hasDocument: true,
    documentStatus: DocStatus.Vencido,
    missingReason: 'La evidencia se encuentra vencida.',
    recommendedAction: 'Reemplazar el documento vencido con uno vigente.'
  };
}

/**
 * Calculates process compliance results.
 */
export function calculateProcessProgress(
  nodeId: string,
  requirements: Requirement[],
  documents: DocumentItem[]
): ProcessProgressResult {
  const today = new Date().toISOString().split('T')[0];
  const processReqs = requirements.filter(r => r.processId === nodeId);

  if (processReqs.length === 0) {
    return {
      progress: 0,
      status: NodeStatus.Pendiente,
      applicableRequirements: 0,
      completedRequirements: 0,
      partialRequirements: 0,
      pendingRequirements: 0,
      missingEvidence: 0,
      expiredEvidence: 0,
      details: []
    };
  }

  const details = processReqs.map(r => calculateRequirementScore(r, documents));
  const applicableDetails = details.filter(d => d.status !== ReqStatus.NoAplica);
  const isAllNoAplica = processReqs.length > 0 && applicableDetails.length === 0;

  if (isAllNoAplica) {
    return {
      progress: 0,
      status: NodeStatus.NoAplica,
      applicableRequirements: 0,
      completedRequirements: 0,
      partialRequirements: 0,
      pendingRequirements: 0,
      missingEvidence: 0,
      expiredEvidence: 0,
      details
    };
  }

  const applicableRequirementsCount = applicableDetails.length;
  const totalScore = applicableDetails.reduce((sum, d) => sum + d.score, 0);
  const progress = Math.round(totalScore / applicableRequirementsCount);

  const completedRequirements = applicableDetails.filter(d => d.score === 100).length;
  const partialRequirements = applicableDetails.filter(d => d.score > 0 && d.score < 100).length;
  const pendingRequirements = applicableDetails.filter(d => d.score === 0).length;
  const missingEvidence = applicableDetails.filter(d => d.requiresEvidence && !d.hasDocument).length;
  const expiredEvidence = applicableDetails.filter(d => d.requiresEvidence && d.documentStatus === DocStatus.Vencido).length;

  // Find if there is any expired evidence or non-compliant manually updated requirement
  const hasCurrentExpiredEvidence = expiredEvidence > 0;
  
  // Rule: un requisito con fecha pasada no debe marcar el proceso como vencido cuando ya está Cumple. 
  // La fecha vencida solo debe afectar cuando el requisito todavía no está completado.
  const hasExpiredUncompletedRequirement = processReqs.some(r => {
    if (r.status === ReqStatus.NoAplica) return false;
    const detail = details.find(d => d.requirementId === r.id);
    const score = detail ? detail.score : 0;
    const isCompleted = score === 100;
    return r.dateDue && r.dateDue < today && !isCompleted;
  });

  const hasNonCompliantRequirement = applicableDetails.some(d => d.status === ReqStatus.NoCumple) || hasExpiredUncompletedRequirement;

  const status = calculateProcessStatus(
    progress,
    applicableRequirementsCount,
    completedRequirements,
    hasCurrentExpiredEvidence,
    hasNonCompliantRequirement,
    isAllNoAplica
  );

  return {
    progress,
    status,
    applicableRequirements: applicableRequirementsCount,
    completedRequirements,
    partialRequirements,
    pendingRequirements,
    missingEvidence,
    expiredEvidence,
    details
  };
}

/**
 * Clean helper to compute process NodeStatus
 */
export function calculateProcessStatus(
  progress: number,
  applicableRequirements: number,
  completedRequirements: number,
  hasCurrentExpiredEvidence: boolean,
  hasNonCompliantRequirement: boolean,
  isAllNoAplica: boolean
): NodeStatus {
  if (isAllNoAplica) {
    return NodeStatus.NoAplica;
  }
  const allApplicableRequirementsCompleted = applicableRequirements > 0 && completedRequirements === applicableRequirements;
  if (allApplicableRequirementsCompleted) {
    return NodeStatus.Completado;
  } else if (hasCurrentExpiredEvidence || hasNonCompliantRequirement) {
    return NodeStatus.Vencido;
  } else if (progress > 0) {
    return NodeStatus.EnRevision;
  } else {
    return NodeStatus.Pendiente;
  }
}

/**
 * Calculate the aggregated group progress.
 */
export function calculateGroupProgress(
  groupId: string,
  nodes: ProcessNode[]
): number {
  const group = processGroups.find(g => g.id === groupId);
  if (!group) return 0;
  
  const applicableChildren = nodes.filter(n => group.childIds.includes(n.id) && n.status !== NodeStatus.NoAplica);
  if (applicableChildren.length === 0) return 0;
  
  const sumProgress = applicableChildren.reduce((sum, n) => sum + n.progress, 0);
  return Math.round(sumProgress / applicableChildren.length);
}

/**
 * Aggregates and creates the completion guide items for a process that is < 100% complete.
 */
export interface CompletionGuideItem {
  requirementId: string;
  requirementName: string;
  actionType: 'attach_evidence' | 'go_to_requirements' | 'replace_document' | 'review_document';
  actionLabel: string;
  reason: string;
  recommendedAction: string;
  status: ReqStatus;
}

export function getProcessCompletionGuide(
  result: ProcessProgressResult
): CompletionGuideItem[] {
  const guide: CompletionGuideItem[] = [];

  result.details.forEach(detail => {
    if (detail.score === 100 || detail.status === ReqStatus.NoAplica) {
      return;
    }

    if (detail.requiresEvidence) {
      if (!detail.hasDocument) {
        guide.push({
          requirementId: detail.requirementId,
          requirementName: detail.requirementName,
          actionType: 'attach_evidence',
          actionLabel: 'Adjuntar evidencia',
          reason: detail.missingReason || 'Falta adjuntar evidencia.',
          recommendedAction: detail.recommendedAction || 'Subir un documento de respaldo para este requisito.',
          status: detail.status
        });
      } else if (detail.documentStatus === DocStatus.EnRevision) {
        guide.push({
          requirementId: detail.requirementId,
          requirementName: detail.requirementName,
          actionType: 'review_document',
          actionLabel: 'Revisar documento',
          reason: detail.missingReason || 'Evidencia en revisión.',
          recommendedAction: detail.recommendedAction || 'Revisar el documento y validar su contenido.',
          status: detail.status
        });
      } else if (detail.documentStatus === DocStatus.PorVencer) {
        guide.push({
          requirementId: detail.requirementId,
          requirementName: detail.requirementName,
          actionType: 'review_document',
          actionLabel: 'Revisar documento',
          reason: detail.missingReason || 'Evidencia por vencer.',
          recommendedAction: detail.recommendedAction || 'Subir una versión renovada del documento.',
          status: detail.status
        });
      } else if (detail.documentStatus === DocStatus.Vencido) {
        guide.push({
          requirementId: detail.requirementId,
          requirementName: detail.requirementName,
          actionType: 'replace_document',
          actionLabel: 'Reemplazar documento',
          reason: detail.missingReason || 'Evidencia vencida.',
          recommendedAction: detail.recommendedAction || 'Subir una nueva versión vigente para corregir el estado.',
          status: detail.status
        });
      }
    } else {
      guide.push({
        requirementId: detail.requirementId,
        requirementName: detail.requirementName,
        actionType: 'go_to_requirements',
        actionLabel: 'Ir a Requisitos',
        reason: detail.missingReason || 'Falta completar el requisito.',
        recommendedAction: detail.recommendedAction || 'Marcar el cumplimiento de este requisito manualmente.',
        status: detail.status
      });
    }
  });

  return guide;
}

/**
 * Returns a brief string for display in the process node box.
 */
export function getPrimaryMissingMessage(
  result: ProcessProgressResult
): string {
  if (result.status === NodeStatus.NoAplica) {
    return 'No Aplica';
  }
  if (result.expiredEvidence > 0) {
    return `${result.expiredEvidence} ${result.expiredEvidence === 1 ? 'documento vencido' : 'documentos vencidos'}`;
  }
  if (result.missingEvidence > 0) {
    return `Falta ${result.missingEvidence} ${result.missingEvidence === 1 ? 'evidencia' : 'evidencias'}`;
  }
  
  const nonCompliantCount = result.details.filter(d => d.status === ReqStatus.NoAplica ? false : d.status === ReqStatus.NoCumple).length;
  if (nonCompliantCount > 0) {
    return `${nonCompliantCount} ${nonCompliantCount === 1 ? 'requisito no cumple' : 'requisitos no cumplen'}`;
  }

  const inRevisionCount = result.details.filter(d => d.status === ReqStatus.EnRevision).length;
  if (inRevisionCount > 0) {
    return `${inRevisionCount} ${inRevisionCount === 1 ? 'evidencia en revisión' : 'evidencias en revisión'}`;
  }

  if (result.pendingRequirements > 0) {
    return `${result.pendingRequirements} ${result.pendingRequirements === 1 ? 'requisito pendiente' : 'requisitos pendientes'}`;
  }

  return 'Completo';
}

/**
 * Updates progress and status for all nodes in the list.
 */
export function recalculateAllProgress(
  nodes: ProcessNode[],
  requirements: Requirement[],
  documents: DocumentItem[]
): ProcessNode[] {
  return nodes.map(node => {
    // virtual groups are calculated on the fly, process them but skip updating nodes array
    if (node.id.startsWith('grupo_')) {
      return node;
    }
    const result = calculateProcessProgress(node.id, requirements, documents);
    
    return {
      ...node,
      progress: result.progress,
      status: result.status,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
  });
}

/**
 * Synchronizes the status field of all requirements based on documents.
 */
export function syncRequirementsStatus(
  requirements: Requirement[],
  documents: DocumentItem[]
): Requirement[] {
  return requirements.map(req => {
    const detail = calculateRequirementScore(req, documents);
    return {
      ...req,
      status: detail.status
    };
  });
}

