import React, { useState, useEffect } from 'react';
import { useApp } from '../../lib/store';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  ShieldAlert, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ArrowRight,
  Download,
  SlidersHorizontal,
  Keyboard
} from 'lucide-react';
import { ConflictType } from '../../types';

export const AdminConflicts: React.FC = () => {
  const { conflicts, resolveConflict } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('open');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [bulkMessage, setBulkMessage] = useState<string | null>(null);

  const filteredConflicts = conflicts.filter(c => {
    const matchesSearch =
      c.parcelUlpin.toLowerCase().includes(search.toLowerCase()) ||
      c.village.toLowerCase().includes(search.toLowerCase()) ||
      c.parcelSurveyNo.toLowerCase().includes(search.toLowerCase());
    const matchesType = selectedType === 'all' || c.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || c.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Keyboard shortcut listener (J/K next/prev, A approve, R reject, E escalate) as specified in Section 6.5
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if inside an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (filteredConflicts.length === 0) return;

      if (e.key === 'j' || e.key === 'J') {
        setSelectedIndex(prev => Math.min(prev + 1, filteredConflicts.length - 1));
      } else if (e.key === 'k' || e.key === 'K') {
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        const item = filteredConflicts[selectedIndex];
        if (item) navigate(`/admin/conflicts/${item.id}`);
      } else if (e.key === 'a' || e.key === 'A') {
        const item = filteredConflicts[selectedIndex];
        if (item && item.status === 'open') {
          resolveConflict(item.id, 'approved', 'Quick-approved via keyboard shortcut (A)');
          setBulkMessage(`Approved conflict ${item.id} for ${item.parcelUlpin}`);
          setTimeout(() => setBulkMessage(null), 3000);
        }
      } else if (e.key === 'r' || e.key === 'R') {
        const item = filteredConflicts[selectedIndex];
        if (item && item.status === 'open') {
          resolveConflict(item.id, 'rejected', 'Quick-rejected via keyboard shortcut (R)');
          setBulkMessage(`Rejected conflict ${item.id}`);
          setTimeout(() => setBulkMessage(null), 3000);
        }
      } else if (e.key === 'e' || e.key === 'E') {
        const item = filteredConflicts[selectedIndex];
        if (item && item.status === 'open') {
          resolveConflict(item.id, 'escalated', 'Escalated to Senior Surveyor via shortcut (E)');
          setBulkMessage(`Escalated conflict ${item.id}`);
          setTimeout(() => setBulkMessage(null), 3000);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredConflicts, selectedIndex, navigate, resolveConflict]);

  const handleBulkAutoResolve = () => {
    const highConf = filteredConflicts.filter(c => c.confidence >= 0.80 && c.status === 'open');
    highConf.forEach(c => {
      resolveConflict(c.id, 'approved', 'Bulk auto-resolution based on high confidence threshold (≥80%)');
    });
    setBulkMessage(`Successfully resolved ${highConf.length} high-confidence conflicts in batch.`);
    setTimeout(() => setBulkMessage(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <span>Conflict Resolution Queue</span>
            <span className="text-xs px-2 py-0.5 rounded-[var(--radius-sm)] bg-danger-soft text-danger border border-danger/20 font-mono">
              {conflicts.filter(c => c.status === 'open').length} Open
            </span>
          </h1>
          <p className="text-text-muted text-sm mt-0.5">
            Triage, compare orthomosaics, inspect AI evidence, and resolve boundary discrepancies with full audit trail.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleBulkAutoResolve}
            icon={<CheckCircle2 className="w-4 h-4 text-ok" />}
          >
            Auto-Resolve High Confidence
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              const blob = new Blob([JSON.stringify(filteredConflicts, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'conflicts_export.json';
              a.click();
            }}
            icon={<Download className="w-4 h-4" />}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Keyboard Shortcuts Hint Bar */}
      <div className="p-3 bg-surface rounded-[var(--radius)] border border-border flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
        <span className="flex items-center gap-1.5 font-medium text-text">
          <Keyboard className="w-4 h-4 text-accent" />
          Keyboard Navigation Active:
        </span>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span><kbd className="px-1.5 py-0.5 bg-surface-2 border border-border rounded">J</kbd> Next</span>
          <span><kbd className="px-1.5 py-0.5 bg-surface-2 border border-border rounded">K</kbd> Prev</span>
          <span><kbd className="px-1.5 py-0.5 bg-surface-2 border border-border rounded">A</kbd> Quick Approve</span>
          <span><kbd className="px-1.5 py-0.5 bg-surface-2 border border-border rounded">R</kbd> Quick Reject</span>
          <span><kbd className="px-1.5 py-0.5 bg-surface-2 border border-border rounded">E</kbd> Escalate</span>
          <span><kbd className="px-1.5 py-0.5 bg-surface-2 border border-border rounded">Enter</kbd> Open Split-View</span>
        </div>
      </div>

      {bulkMessage && (
        <div className="p-3 bg-ok-soft border border-ok/30 text-ok text-xs rounded-[var(--radius)] animate-in fade-in">
          {bulkMessage}
        </div>
      )}

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-5 relative">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by ULPIN, survey no, or village..."
            className="w-full bg-surface border border-border rounded-[var(--radius)] pl-9 pr-4 py-2 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
            className="w-full bg-surface border border-border rounded-[var(--radius)] px-3 py-2 text-xs text-text focus:outline-none focus:ring-2 focus:ring-accent capitalize"
          >
            <option value="all">All Anomaly Types</option>
            <option value="boundary_mismatch">Boundary Mismatch</option>
            <option value="overlap">Overlap Conflict</option>
            <option value="unregistered_structure">Unregistered Structure</option>
            <option value="gap">Gap / Sliver</option>
            <option value="attribute_discrepancy">Attribute Discrepancy</option>
          </select>
        </div>

        <div className="sm:col-span-3">
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="w-full bg-surface border border-border rounded-[var(--radius)] px-3 py-2 text-xs text-text focus:outline-none focus:ring-2 focus:ring-accent capitalize"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open / Unresolved</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="escalated">Escalated</option>
          </select>
        </div>
      </div>

      {/* Conflict Records Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-2 border-b border-border text-text-muted font-medium">
              <tr>
                <th className="py-3 px-4">Conflict ID & ULPIN</th>
                <th className="py-3 px-4">Village / Survey</th>
                <th className="py-3 px-4">Anomaly Type</th>
                <th className="py-3 px-4">IoU / Offset</th>
                <th className="py-3 px-4">Model Confidence</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredConflicts.map((conf, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <tr
                    key={conf.id}
                    onClick={() => {
                      setSelectedIndex(index);
                      navigate(`/admin/conflicts/${conf.id}`);
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-accent-soft/40 border-l-4 border-l-accent' : 'hover:bg-surface-2'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono">
                      <div className="font-semibold text-text text-xs">{conf.parcelUlpin}</div>
                      <div className="text-[10px] text-text-muted">{conf.id}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="text-text font-medium">{conf.village}</div>
                      <div className="text-[11px] text-text-muted font-mono">Survey #{conf.parcelSurveyNo}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 font-medium capitalize text-text">
                        <span className="w-2 h-2 rounded-full bg-danger" />
                        {conf.type.replace('_', ' ')}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <div>IoU: {(conf.evidence.iou * 100).toFixed(0)}%</div>
                      <div className="text-[10px] text-danger">Offset: {conf.evidence.offsetM}m</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-surface-2 h-1.5 rounded-full overflow-hidden border border-border">
                          <div
                            className={`h-full rounded-full ${
                              conf.confidence >= 0.8 ? 'bg-ok' : conf.confidence >= 0.65 ? 'bg-warn' : 'bg-danger'
                            }`}
                            style={{ width: `${conf.confidence * 100}%` }}
                          />
                        </div>
                        <span className="font-mono font-medium text-[11px] text-text">
                          {(conf.confidence * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <StatusBadge status={conf.status} size="sm" />
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={e => {
                          e.stopPropagation();
                          navigate(`/admin/conflicts/${conf.id}`);
                        }}
                      >
                        Review
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
