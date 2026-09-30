import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { 
  FileText, 
  Search, 
  Filter, 
  UserCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  Send
} from 'lucide-react';
import { CitizenRequest } from '../../types';

export const AdminCitizenRequests: React.FC = () => {
  const { citizenRequests, updateCitizenRequestStatus } = useApp();
  const [search, setSearch] = useState('');
  const [selectedReq, setSelectedReq] = useState<CitizenRequest | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');
  const [selectedSurveyor, setSelectedSurveyor] = useState('usr-surv-01');

  const filtered = citizenRequests.filter(r =>
    r.id.toLowerCase().includes(search.toLowerCase()) ||
    r.citizenName.toLowerCase().includes(search.toLowerCase()) ||
    r.parcelUlpin.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdate = (status: CitizenRequest['status']) => {
    if (!selectedReq) return;
    updateCitizenRequestStatus(selectedReq.id, status, resolutionNote, selectedSurveyor);
    setSelectedReq(null);
    setResolutionNote('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Citizen Grievance & Request Workbench</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Manage landowner disputes, assign ground surveyors with DGPS rovers, and issue rectified title orders.
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by Request ID, citizen name, or ULPIN..."
          className="w-full bg-surface border border-border rounded-[var(--radius)] pl-9 pr-4 py-2 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="space-y-3">
        {filtered.map(req => (
          <Card key={req.id} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-sm text-text">{req.id}</span>
                <span className="text-xs px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 text-text font-medium border border-border capitalize">
                  {req.issue.replace('_', ' ')}
                </span>
                <span className="text-xs text-text-muted">by <strong>{req.citizenName}</strong> ({req.citizenPhone})</span>
              </div>
              <StatusBadge status={req.status} size="md" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
              <div className="md:col-span-8 space-y-2">
                <p className="text-text leading-relaxed">{req.description}</p>
                <div className="flex items-center gap-4 text-[11px] text-text-muted font-mono">
                  <span>Target Parcel: {req.parcelUlpin}</span>
                  <span>Filed: {new Date(req.createdAt).toLocaleDateString()}</span>
                  {req.assignedSurveyorName && <span>Assigned: {req.assignedSurveyorName}</span>}
                </div>
              </div>

              <div className="md:col-span-4 flex items-center justify-end gap-2 border-t md:border-t-0 md:border-l border-border pt-2 md:pt-0 md:pl-4">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedReq(req)}
                >
                  Process / Assign
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Action Modal */}
      {selectedReq && (
        <Modal
          isOpen={!!selectedReq}
          onClose={() => setSelectedReq(null)}
          title={`Process Request ${selectedReq.id}`}
          subtitle={`Landowner: ${selectedReq.citizenName} · Target Parcel: ${selectedReq.parcelUlpin}`}
        >
          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-text">Assign Field Surveyor</label>
              <select
                value={selectedSurveyor}
                onChange={e => setSelectedSurveyor(e.target.value)}
                className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2 text-xs text-text"
              >
                <option value="usr-surv-01">Anil Deshmukh (Zone 4 Field Rover)</option>
                <option value="usr-surv-02">Rajesh Patel (Puducherry Survey Unit)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-text">Officer Notes / Order</label>
              <textarea
                rows={3}
                value={resolutionNote}
                onChange={e => setResolutionNote(e.target.value)}
                placeholder="Enter field directions, DGPS instructions, or final resolution remarks..."
                className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2.5 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-4 border-t border-border">
              <Button variant="secondary" size="sm" onClick={() => handleUpdate('field_verification')}>
                Schedule Field DGPS Visit
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleUpdate('rejected')}>
                Reject Grievance
              </Button>
              <Button variant="primary" size="sm" onClick={() => handleUpdate('resolved')}>
                Approve & Resolve Title
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
