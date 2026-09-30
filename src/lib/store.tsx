import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Parcel, 
  ConflictRecord, 
  CitizenRequest, 
  HarmonizationJob, 
  SourceLayer, 
  AuditLogEntry, 
  ChangeDetectionRecord, 
  UserProfile, 
  AppRole, 
  ParcelStatus 
} from '../types';
import { 
  INITIAL_PARCELS, 
  INITIAL_CONFLICTS, 
  INITIAL_CITIZEN_REQUESTS, 
  INITIAL_JOBS, 
  INITIAL_SOURCE_LAYERS, 
  INITIAL_AUDIT_LOGS, 
  INITIAL_CHANGES, 
  INITIAL_USERS 
} from './mockData';

interface SystemSettings {
  autoResolveThreshold: number;
  snapToleranceM: number;
  overlapToleranceM2: number;
  minParcelAreaM2: number;
  modelVersion: string;
  enableRealtimeSync: boolean;
}

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  switchUserRole: (role: AppRole) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  parcels: Parcel[];
  conflicts: ConflictRecord[];
  citizenRequests: CitizenRequest[];
  jobs: HarmonizationJob[];
  sourceLayers: SourceLayer[];
  auditLogs: AuditLogEntry[];
  changes: ChangeDetectionRecord[];
  settings: SystemSettings;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  
  // Actions
  resolveConflict: (conflictId: string, action: 'approved' | 'rejected' | 'escalated', notes: string) => void;
  createCitizenRequest: (req: Omit<CitizenRequest, 'id' | 'createdAt' | 'updatedAt' | 'timeline'>) => string;
  updateCitizenRequestStatus: (requestId: string, status: CitizenRequest['status'], notes?: string, surveyorId?: string) => void;
  addHarmonizationJob: (job: Omit<HarmonizationJob, 'id' | 'status' | 'processed' | 'conflictsFound' | 'startedAt'>) => void;
  addSourceLayer: (layer: Omit<SourceLayer, 'id' | 'uploadedAt' | 'uploadedBy' | 'status'>) => void;
  updateParcelBoundary: (ulpin: string, newCoords: [number, number][], reason: string) => void;
  addAuditEntry: (action: string, entity: string, entityId: string, diff: any) => void;
}

const DEFAULT_SETTINGS: SystemSettings = {
  autoResolveThreshold: 0.90,
  snapToleranceM: 0.5,
  overlapToleranceM2: 5.0,
  minParcelAreaM2: 50.0,
  modelVersion: 'BhoomiHarmonize-v2.4-YOLO8x',
  enableRealtimeSync: true,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('bhoomi_theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  // Current User
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const savedRole = localStorage.getItem('bhoomi_role') as AppRole;
    if (savedRole) {
      const match = INITIAL_USERS.find(u => u.role === savedRole);
      if (match) return match;
    }
    return INITIAL_USERS[0]; // Citizen default
  });

  // Database State
  const [parcels, setParcels] = useState<Parcel[]>(() => {
    const saved = localStorage.getItem('bhoomi_parcels');
    return saved ? JSON.parse(saved) : INITIAL_PARCELS;
  });

  const [conflicts, setConflicts] = useState<ConflictRecord[]>(() => {
    const saved = localStorage.getItem('bhoomi_conflicts');
    return saved ? JSON.parse(saved) : INITIAL_CONFLICTS;
  });

  const [citizenRequests, setCitizenRequests] = useState<CitizenRequest[]>(() => {
    const saved = localStorage.getItem('bhoomi_requests');
    return saved ? JSON.parse(saved) : INITIAL_CITIZEN_REQUESTS;
  });

  const [jobs, setJobs] = useState<HarmonizationJob[]>(() => {
    const saved = localStorage.getItem('bhoomi_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [sourceLayers, setSourceLayers] = useState<SourceLayer[]>(() => {
    const saved = localStorage.getItem('bhoomi_layers');
    return saved ? JSON.parse(saved) : INITIAL_SOURCE_LAYERS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() => {
    const saved = localStorage.getItem('bhoomi_audit');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [changes, setChanges] = useState<ChangeDetectionRecord[]>(() => {
    const saved = localStorage.getItem('bhoomi_changes');
    return saved ? JSON.parse(saved) : INITIAL_CHANGES;
  });

  const [settings, setSettings] = useState<SystemSettings>(() => {
    const saved = localStorage.getItem('bhoomi_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  // Sync theme to root DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bhoomi_theme', theme);
  }, [theme]);

  // Persist state updates to localStorage
  useEffect(() => {
    localStorage.setItem('bhoomi_parcels', JSON.stringify(parcels));
  }, [parcels]);

  useEffect(() => {
    localStorage.setItem('bhoomi_conflicts', JSON.stringify(conflicts));
  }, [conflicts]);

  useEffect(() => {
    localStorage.setItem('bhoomi_requests', JSON.stringify(citizenRequests));
  }, [citizenRequests]);

  useEffect(() => {
    localStorage.setItem('bhoomi_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('bhoomi_layers', JSON.stringify(sourceLayers));
  }, [sourceLayers]);

  useEffect(() => {
    localStorage.setItem('bhoomi_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem('bhoomi_settings', JSON.stringify(settings));
  }, [settings]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const switchUserRole = (role: AppRole) => {
    const target = INITIAL_USERS.find(u => u.role === role) || {
      id: `usr-${role}-gen`,
      fullName: `${role.toUpperCase()} User`,
      phone: '+91 90000 00000',
      role,
      wardScope: ['All Zones'],
      lang: 'en' as const,
    };
    setCurrentUser(target);
    localStorage.setItem('bhoomi_role', role);
  };

  const addAuditEntry = (action: string, entity: string, entityId: string, diff: any) => {
    const entry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      actorId: currentUser.id,
      actorName: currentUser.fullName,
      role: currentUser.role,
      action,
      entity,
      entityId,
      diff,
      createdAt: new Date().toISOString(),
    };
    setAuditLogs(prev => [entry, ...prev]);
  };

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    addAuditEntry('UPDATE_SYSTEM_SETTINGS', 'SystemSettings', 'GLOBAL', {
      after: newSettings,
    });
  };

  const resolveConflict = (conflictId: string, action: 'approved' | 'rejected' | 'escalated', notes: string) => {
    const targetConflict = conflicts.find(c => c.id === conflictId);
    if (!targetConflict) return;

    setConflicts(prev =>
      prev.map(c =>
        c.id === conflictId
          ? {
              ...c,
              status: action,
              resolvedBy: currentUser.id,
              resolutionNotes: notes,
              resolvedAt: new Date().toISOString(),
            }
          : c
      )
    );

    // If approved, update the parcel status and geometry
    if (action === 'approved') {
      setParcels(prev =>
        prev.map(p => {
          if (p.ulpin === targetConflict.parcelUlpin) {
            const newVersion = {
              id: `ver-${Date.now()}`,
              parcelUlpin: p.ulpin,
              coordinates: targetConflict.proposedCoordinates,
              attributes: { status: 'verified', approvedBy: currentUser.fullName },
              changedBy: currentUser.id,
              changedByName: currentUser.fullName,
              reason: `Conflict ${conflictId} resolved: ${notes}`,
              createdAt: new Date().toISOString(),
            };
            return {
              ...p,
              status: 'verified' as ParcelStatus,
              coordinates: targetConflict.proposedCoordinates,
              confidence: 0.98,
              versions: [newVersion, ...p.versions],
              updatedAt: new Date().toISOString(),
            };
          }
          return p;
        })
      );
    }

    addAuditEntry(
      `CONFLICT_RESOLVED_${action.toUpperCase()}`,
      'ConflictRecord',
      conflictId,
      {
        conflictId,
        parcelUlpin: targetConflict.parcelUlpin,
        action,
        notes,
      }
    );
  };

  const createCitizenRequest = (req: Omit<CitizenRequest, 'id' | 'createdAt' | 'updatedAt' | 'timeline'>): string => {
    const id = `REQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();
    const newRequest: CitizenRequest = {
      ...req,
      id,
      createdAt: now,
      updatedAt: now,
      timeline: [
        {
          status: 'submitted',
          date: new Date().toLocaleString(),
          note: 'Request filed by landowner with supporting proof attachments.',
        },
      ],
    };

    setCitizenRequests(prev => [newRequest, ...prev]);

    addAuditEntry('CREATE_CITIZEN_REQUEST', 'CitizenRequest', id, {
      parcelUlpin: req.parcelUlpin,
      issue: req.issue,
      citizenName: req.citizenName,
    });

    return id;
  };

  const updateCitizenRequestStatus = (
    requestId: string,
    status: CitizenRequest['status'],
    notes?: string,
    surveyorId?: string
  ) => {
    const target = citizenRequests.find(r => r.id === requestId);
    if (!target) return;

    const surveyor = INITIAL_USERS.find(u => u.id === surveyorId);

    setCitizenRequests(prev =>
      prev.map(r => {
        if (r.id === requestId) {
          const newTimeline = [
            ...r.timeline,
            {
              status,
              date: new Date().toLocaleString(),
              note: notes || `Status updated to ${status} by ${currentUser.fullName}`,
            },
          ];
          return {
            ...r,
            status,
            assignedSurveyor: surveyorId || r.assignedSurveyor,
            assignedSurveyorName: surveyor?.fullName || r.assignedSurveyorName,
            resolutionNotes: notes || r.resolutionNotes,
            updatedAt: new Date().toISOString(),
            timeline: newTimeline,
          };
        }
        return r;
      })
    );

    addAuditEntry('UPDATE_CITIZEN_REQUEST_STATUS', 'CitizenRequest', requestId, {
      status,
      notes,
      surveyor: surveyor?.fullName,
    });
  };

  const addHarmonizationJob = (jobData: Omit<HarmonizationJob, 'id' | 'status' | 'processed' | 'conflictsFound' | 'startedAt'>) => {
    const id = `job-${Date.now()}`;
    const newJob: HarmonizationJob = {
      ...jobData,
      id,
      status: 'running',
      processed: 0,
      conflictsFound: 0,
      startedAt: new Date().toISOString(),
    };

    setJobs(prev => [newJob, ...prev]);

    addAuditEntry('START_HARMONIZATION_JOB', 'HarmonizationJob', id, {
      areaName: jobData.areaName,
      threshold: jobData.threshold,
    });

    // Simulate progressive harmonization execution in steps
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 25) + 15;
      if (progress >= jobData.totalParcels) {
        clearInterval(interval);
        setJobs(currentJobs =>
          currentJobs.map(j =>
            j.id === id
              ? {
                  ...j,
                  status: 'completed',
                  processed: jobData.totalParcels,
                  conflictsFound: Math.floor(jobData.totalParcels * 0.04),
                  finishedAt: new Date().toISOString(),
                  duration: '1m 12s',
                }
              : j
          )
        );
      } else {
        setJobs(currentJobs =>
          currentJobs.map(j =>
            j.id === id
              ? {
                  ...j,
                  processed: progress,
                  conflictsFound: Math.floor(progress * 0.035),
                }
              : j
          )
        );
      }
    }, 1200);
  };

  const addSourceLayer = (layerData: Omit<SourceLayer, 'id' | 'uploadedAt' | 'uploadedBy' | 'status'>) => {
    const id = `layer-${Date.now()}`;
    const newLayer: SourceLayer = {
      ...layerData,
      id,
      uploadedBy: currentUser.fullName,
      uploadedAt: new Date().toISOString(),
      status: 'uploaded',
    };

    setSourceLayers(prev => [newLayer, ...prev]);

    addAuditEntry('UPLOAD_SOURCE_LAYER', 'SourceLayer', id, {
      name: layerData.name,
      kind: layerData.kind,
      crs: layerData.crs,
    });

    // Simulate 5-stage ingestion pipeline: Uploaded -> Cleaned -> CRS standardized -> Mapped -> Loaded
    const stages: SourceLayer['status'][] = ['cleaned', 'crs_standardized', 'mapped', 'loaded'];
    stages.forEach((stage, idx) => {
      setTimeout(() => {
        setSourceLayers(layers =>
          layers.map(l => (l.id === id ? { ...l, status: stage } : l))
        );
      }, (idx + 1) * 1500);
    });
  };

  const updateParcelBoundary = (ulpin: string, newCoords: [number, number][], reason: string) => {
    setParcels(prev =>
      prev.map(p => {
        if (p.ulpin === ulpin) {
          const newVersion = {
            id: `ver-${Date.now()}`,
            parcelUlpin: ulpin,
            coordinates: newCoords,
            attributes: { editedBy: currentUser.fullName },
            changedBy: currentUser.id,
            changedByName: currentUser.fullName,
            reason,
            createdAt: new Date().toISOString(),
          };
          return {
            ...p,
            coordinates: newCoords,
            versions: [newVersion, ...p.versions],
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      })
    );

    addAuditEntry('UPDATE_PARCEL_BOUNDARY', 'Parcel', ulpin, {
      reason,
      newCoordinatesCount: newCoords.length,
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        switchUserRole,
        theme,
        toggleTheme,
        parcels,
        conflicts,
        citizenRequests,
        jobs,
        sourceLayers,
        auditLogs,
        changes,
        settings,
        updateSettings,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        resolveConflict,
        createCitizenRequest,
        updateCitizenRequestStatus,
        addHarmonizationJob,
        addSourceLayer,
        updateParcelBoundary,
        addAuditEntry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
