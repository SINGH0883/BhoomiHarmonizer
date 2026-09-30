export type AppRole = 'citizen' | 'field_surveyor' | 'officer' | 'admin' | 'auditor';

export type ParcelStatus = 'pending' | 'auto_matched' | 'needs_review' | 'conflict' | 'verified';

export type ConflictType = 
  | 'boundary_mismatch' 
  | 'attribute_discrepancy' 
  | 'overlap' 
  | 'gap' 
  | 'unregistered_structure';

export type RequestStatus = 
  | 'submitted' 
  | 'under_review' 
  | 'field_verification' 
  | 'resolved' 
  | 'rejected';

export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  role: AppRole;
  wardScope: string[];
  lang: 'en' | 'hi';
  avatarUrl?: string;
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface ParcelEvidence {
  sources: string[];
  iou: number; // Intersection over Union (0-1)
  areaDeltaM2: number;
  offsetM: number;
  modelVersion: string;
  featuresUsed: string[];
  matchingFactors?: {
    boundaryAlignment: number; // 0-100
    attributeMatch: number; // 0-100
    satelliteAgreement: number; // 0-100
    gnssVerification: number; // 0-100
  };
}

export interface ParcelVersion {
  id: string;
  parcelUlpin: string;
  coordinates: [number, number][];
  attributes: Record<string, any>;
  changedBy: string;
  changedByName: string;
  reason: string;
  createdAt: string;
}

export interface Parcel {
  ulpin: string; // 14-char code
  surveyNo: string;
  village: string;
  ward: string;
  landUse: string; // 'Agricultural', 'Residential', 'Commercial', 'Industrial', 'Government'
  recordedAreaHa: number;
  measuredAreaHa: number;
  status: ParcelStatus;
  confidence: number; // 0.0 - 1.0
  coordinates: [number, number][]; // Lat, Lng polygon ring
  droneCoordinates?: [number, number][]; // Drone detected boundary
  overlapCoordinates?: [number, number][]; // Conflict overlap zone if any
  owners: {
    id: string;
    name: string;
    maskedAadhaar: string;
    share: number;
  }[];
  evidence: ParcelEvidence;
  versions: ParcelVersion[];
  updatedAt: string;
}

export interface ConflictRecord {
  id: string;
  parcelUlpin: string;
  parcelSurveyNo: string;
  village: string;
  ward: string;
  jobId: string;
  type: ConflictType;
  confidence: number;
  evidence: ParcelEvidence;
  proposedCoordinates: [number, number][];
  currentCoordinates: [number, number][];
  status: 'open' | 'approved' | 'rejected' | 'escalated';
  assignee?: string;
  assigneeName?: string;
  resolutionNotes?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface CitizenRequest {
  id: string;
  parcelUlpin: string;
  citizenId: string;
  citizenName: string;
  citizenPhone: string;
  issue: 'boundary' | 'area' | 'owner_name' | 'land_use' | 'other';
  description: string;
  attachments: {
    name: string;
    size: string;
    url?: string;
  }[];
  status: RequestStatus;
  timeline: {
    status: RequestStatus;
    date: string;
    note: string;
  }[];
  assignedSurveyor?: string;
  assignedSurveyorName?: string;
  resolutionNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface HarmonizationJob {
  id: string;
  areaName: string;
  sources: string[];
  threshold: number;
  status: 'queued' | 'running' | 'completed' | 'failed';
  processed: number;
  totalParcels: number;
  conflictsFound: number;
  startedAt: string;
  finishedAt?: string;
  duration?: string;
}

export interface SourceLayer {
  id: string;
  kind: 'cadastral' | 'drone_ori' | 'revenue_ror' | 'municipal_gis' | 'gnss';
  name: string;
  crs: string;
  featureCount: number;
  fileSize: string;
  uploadedBy: string;
  uploadedAt: string;
  status: 'uploaded' | 'cleaned' | 'crs_standardized' | 'mapped' | 'loaded';
  attributeMapping?: Record<string, string>;
}

export interface AuditLogEntry {
  id: string;
  actorId: string;
  actorName: string;
  role: AppRole;
  action: string;
  entity: string;
  entityId: string;
  diff: {
    before?: Record<string, any>;
    after?: Record<string, any>;
  };
  createdAt: string;
}

export interface ChangeDetectionRecord {
  id: string;
  ulpin: string;
  location: string;
  changeType: 'unregistered_structure' | 'boundary_encroachment' | 'land_use_conversion' | 'waterbody_infringement';
  confidence: number;
  detectedAreaM2: number;
  detectedAt: string;
  coordinates: [number, number][];
  status: 'unreviewed' | 'flagged_for_field_visit' | 'cleared';
  aiAnnotation: string;
}
