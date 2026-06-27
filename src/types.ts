/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum DocStatus {
  Vigente = 'Vigente',
  PorVencer = 'Por Vencer',
  Vencido = 'Vencido',
  EnRevision = 'En Revisión'
}

export enum NodeStatus {
  Completado = 'Completado',
  EnRevision = 'En Revisión',
  Pendiente = 'Pendiente',
  Vencido = 'Vencido',
  NoAplica = 'No Aplica'
}

export enum ReqStatus {
  Cumple = 'Cumple',
  NoCumple = 'No Cumple',
  Pendiente = 'Pendiente',
  EnRevision = 'En Revisión',
  NoAplica = 'No Aplica'
}

export interface ProcessNode {
  id: string;
  title: string;
  formalName?: string;
  category: 'estrategico' | 'operativo' | 'soporte' | 'evaluacion' | 'lateral';
  description: string;
  objective: string;
  responsible: string;
  status: NodeStatus;
  progress: number; // 0 to 100
  lastUpdated: string;
}

export interface Requirement {
  id: string;
  processId: string; // matches ProcessNode.id
  name: string;
  description: string;
  responsible: string;
  status: ReqStatus;
  dateRegistered: string;
  dateDue: string;
  observation: string;
  requiresEvidence?: boolean;
}

export interface ProcessGroup {
  id: string;
  title: string;
  childIds: string[];
}

export interface DocumentItem {
  id: string;
  processId: string;
  requirementId?: string;
  name: string;
  extension: 'pdf' | 'docx' | 'xlsx' | 'jpg' | 'jpeg' | 'png';
  size: string;
  dateUploaded: string;
  dateDue?: string;
  responsible: string;
  status: DocStatus;
  isCurrent?: boolean;
  replacedAt?: string;
  replacedBy?: string;
}

export interface RequirementProgressDetail {
  requirementId: string;
  requirementName: string;
  processId: string;
  score: number;
  status: ReqStatus;
  requiresEvidence: boolean;
  hasDocument: boolean;
  documentStatus?: DocStatus;
  missingReason?: string;
  recommendedAction?: string;
}

export interface ProcessProgressResult {
  progress: number;
  status: NodeStatus;
  applicableRequirements: number;
  completedRequirements: number;
  partialRequirements: number;
  pendingRequirements: number;
  missingEvidence: number;
  expiredEvidence: number;
  details: RequirementProgressDetail[];
}

export interface ProcessNote {
  id: string;
  processId: string;
  author: string;
  date: string;
  content: string;
}
