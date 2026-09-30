import React from 'react';
import { useApp } from '../../lib/store';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { FileText, Plus, Clock, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export const CitizenRequestsList: React.FC = () => {
  const { citizenRequests } = useApp();
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">Dispute & Correction Requests</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Track status, revenue officer assignments, and field verification schedules in real time.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/app/requests/new')}
          icon={<Plus className="w-4 h-4" />}
        >
          New Request
        </Button>
      </div>

      <div className="space-y-4">
        {citizenRequests.map(req => (
          <Card key={req.id} className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-text">{req.id}</span>
                  <span className="text-xs px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 text-text font-medium border border-border capitalize">
                    {req.issue.replace('_', ' ')}
                  </span>
                </div>
                <span className="text-xs text-text-muted font-mono mt-0.5 block">
                  Target Parcel: {req.parcelUlpin}
                </span>
              </div>
              <StatusBadge status={req.status} size="md" />
            </div>

            <p className="text-xs text-text leading-relaxed">{req.description}</p>

            {/* Attachments */}
            {req.attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {req.attachments.map((att, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-[11px] text-text"
                  >
                    <FileText className="w-3.5 h-3.5 text-accent" />
                    <span>{att.name}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Live Timeline Tracker */}
            <div className="pt-3 border-t border-border space-y-2">
              <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
                Verification Progress
              </span>
              <div className="space-y-2 relative pl-4 before:absolute before:left-1.5 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-border">
                {req.timeline.map((step, idx) => (
                  <div key={idx} className="relative text-xs space-y-0.5">
                    <span className="absolute -left-4 top-1 w-2 h-2 rounded-full bg-accent -translate-x-1/2 border border-surface" />
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-text capitalize">
                        {step.status.replace('_', ' ')}
                      </span>
                      <span className="text-[10px] text-text-muted font-mono">{step.date}</span>
                    </div>
                    <p className="text-text-muted text-[11px]">{step.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {req.assignedSurveyorName && (
              <div className="p-2.5 rounded-[var(--radius-sm)] bg-info-soft border border-info/20 text-xs text-info flex items-center justify-between">
                <span>Assigned Field Surveyor: <strong>{req.assignedSurveyorName}</strong></span>
                <span className="text-[11px]">Equipped with DGPS Rover</span>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
