import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { CompareMapSlider } from '../../components/map/CompareMapSlider';
import { ConfidenceRing } from '../../components/ui/ConfidenceRing';
import { WhyResultAccordion } from '../../components/ui/WhyResultAccordion';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Edit3, 
  ShieldAlert, 
  MapPin, 
  Layers, 
  Clock, 
  CheckCheck,
  FileText
} from 'lucide-react';

export const AdminConflictDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { conflicts, parcels, resolveConflict, updateParcelBoundary } = useApp();
  const navigate = useNavigate();

  const conflict = conflicts.find(c => c.id === id) || conflicts[0];
  const targetParcel = parcels.find(p => p.ulpin === conflict.parcelUlpin) || parcels[0];

  const [comment, setComment] = useState('');
  const [commentError, setCommentError] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [actionDone, setActionDone] = useState<string | null>(null);

  const handleResolution = (action: 'approved' | 'rejected' | 'escalated') => {
    if ((action === 'rejected' || action === 'escalated') && !comment.trim()) {
      setCommentError(true);
      return;
    }
    setCommentError(false);
    const justification = comment.trim() || `Officer resolution: ${action} applied to parcel ${conflict.parcelUlpin}.`;
    resolveConflict(conflict.id, action, justification);
    setActionDone(action);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => navigate('/admin/conflicts')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Conflict Queue</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted font-mono">{conflict.id}</span>
          <StatusBadge status={conflict.status} size="md" />
        </div>
      </div>

      {actionDone && (
        <div className="p-3 bg-ok-soft border border-ok/30 text-ok text-xs rounded-[var(--radius)] flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCheck className="w-4 h-4" />
            <span>
              Conflict record successfully marked as <strong>{actionDone.toUpperCase()}</strong>. Changes have been committed to the master PostGIS registry and recorded in the audit log.
            </span>
          </div>
          <Button variant="secondary" size="sm" onClick={() => navigate('/admin/conflicts')}>
            Return to Queue
          </Button>
        </div>
      )}

      {/* Split-View Layout: Left Map, Right Evidence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (60%): Interactive Map Swipe Comparison */}
        <div className="lg:col-span-7 space-y-4">
          <Card padding="none" className="overflow-hidden border border-border">
            <div className="p-3 bg-surface-2 border-b border-border flex items-center justify-between text-xs">
              <span className="font-semibold text-text flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-accent" />
                Dual-Layer Orthomosaic vs. Cadastral Vector Overlay
              </span>
              <span className="font-mono text-[11px] text-danger">
                Type: {conflict.type.replace('_', ' ')}
              </span>
            </div>

            <div className="p-4">
              <CompareMapSlider parcel={targetParcel} height="500px" />
            </div>
          </Card>
        </div>

        {/* Right Column (40%): Evidence Panel */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="space-y-4">
            <div className="border-b border-border pb-3">
              <span className="text-[11px] text-text-muted uppercase tracking-wider font-semibold">
                Conflict Inspection
              </span>
              <div className="font-mono font-bold text-base text-text mt-0.5">
                {conflict.parcelUlpin}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-text-muted mt-1">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>{conflict.village}, Survey #{conflict.parcelSurveyNo} ({conflict.ward})</span>
              </div>
            </div>

            {/* Confidence Score & Rating */}
            <div className="p-3 bg-surface-2 rounded-[var(--radius-sm)] border border-border">
              <ConfidenceRing score={conflict.confidence} size={64} strokeWidth={6} />
            </div>

            {/* Explainable AI Evidence Breakdown */}
            <WhyResultAccordion
              evidence={conflict.evidence}
              recordedAreaHa={targetParcel.recordedAreaHa}
              measuredAreaHa={targetParcel.measuredAreaHa}
            />

            {/* Resolution History / Notes */}
            {conflict.resolutionNotes && (
              <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-xs space-y-1">
                <span className="font-semibold text-text">Resolution Record:</span>
                <p className="text-text-muted text-[11px]">{conflict.resolutionNotes}</p>
                {conflict.resolvedAt && (
                  <span className="text-[10px] text-text-muted block font-mono">
                    Resolved at: {new Date(conflict.resolvedAt).toLocaleString()}
                  </span>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Bottom Proposed Resolution Action Bar (Section 6.6) */}
      <Card className="space-y-4 bg-surface-2/60 border-2 border-accent/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-text flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-accent" />
            <span>Proposed Officer Resolution & Audit Decision</span>
          </h3>
          <span className="text-[11px] text-text-muted font-mono">
            Writes to audit_log & parcel_versions table
          </span>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-text block">
            Officer Justification / Grounds of Resolution {commentError && <span className="text-danger font-normal">(Required for Reject / Escalate)</span>}
          </label>
          <textarea
            rows={2}
            value={comment}
            onChange={e => {
              setComment(e.target.value);
              if (e.target.value.trim()) setCommentError(false);
            }}
            placeholder="Enter mandatory audit justification, ground truth DGPS survey reference, or legal sanction ID..."
            className={`w-full bg-surface border ${
              commentError ? 'border-danger ring-1 ring-danger' : 'border-border'
            } rounded-[var(--radius-sm)] p-2.5 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Simulate boundary adjustment
                updateParcelBoundary(
                  targetParcel.ulpin,
                  conflict.proposedCoordinates,
                  'Officer manual boundary fine-tuning on interactive canvas'
                );
                alert('Updated parcel vertices aligned with 5cm Orthomosaic.');
              }}
              icon={<Edit3 className="w-3.5 h-3.5" />}
            >
              Fine-Tune Vertices
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="danger"
              size="sm"
              onClick={() => handleResolution('rejected')}
              icon={<XCircle className="w-3.5 h-3.5" />}
            >
              Reject Proposal
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleResolution('escalated')}
              icon={<AlertTriangle className="w-3.5 h-3.5 text-warn" />}
            >
              Escalate to Tehsildar
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={() => handleResolution('approved')}
              icon={<CheckCircle2 className="w-3.5 h-3.5" />}
            >
              Approve & Commit Vector
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
