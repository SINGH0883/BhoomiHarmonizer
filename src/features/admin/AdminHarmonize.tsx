import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  Play, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Sliders, 
  AlertTriangle,
  RefreshCw,
  Plus
} from 'lucide-react';

export const AdminHarmonize: React.FC = () => {
  const { jobs, addHarmonizationJob, sourceLayers } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [areaName, setAreaName] = useState('Lucknow Peri-Urban Sector-9');
  const [threshold, setThreshold] = useState(0.90);
  const [selectedSources, setSelectedSources] = useState<string[]>([
    'Cadastral Maps 2018',
    'SVAMITVA Drone Ortho 2024',
    'Revenue RoR Database',
  ]);

  const handleStartJob = () => {
    addHarmonizationJob({
      areaName,
      sources: selectedSources,
      threshold,
      totalParcels: Math.floor(Math.random() * 800) + 400,
    });
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">AI Harmonization Jobs Engine</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Execute distributed topology alignment, IoU boundary matching, and conflict discovery pipelines.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setIsModalOpen(true)}
          icon={<Plus className="w-4 h-4" />}
        >
          New Harmonization Job
        </Button>
      </div>

      {/* Jobs Execution Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-2 border-b border-border text-text-muted font-medium">
              <tr>
                <th className="py-3 px-4">Job ID & Area</th>
                <th className="py-3 px-4">Source Layers</th>
                <th className="py-3 px-4">Threshold</th>
                <th className="py-3 px-4">Progress / Parcels</th>
                <th className="py-3 px-4">Anomalies Detected</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Started / Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {jobs.map(job => {
                const progressPct = Math.min(100, Math.round((job.processed / job.totalParcels) * 100));
                return (
                  <tr key={job.id} className="hover:bg-surface-2 transition-colors">
                    <td className="py-3.5 px-4 font-mono">
                      <div className="font-semibold text-text text-xs">{job.id}</div>
                      <div className="text-[11px] text-text-muted font-sans font-medium">{job.areaName}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {job.sources.map((s, i) => (
                          <span
                            key={i}
                            className="px-1.5 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-[10px] text-text-muted"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-text">
                      {(job.threshold * 100).toFixed(0)}% IoU
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="space-y-1 w-36">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span>{job.processed} / {job.totalParcels}</span>
                          <span>{progressPct}%</span>
                        </div>
                        <div className="w-full bg-surface-2 h-1.5 rounded-full overflow-hidden border border-border">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              job.status === 'completed' ? 'bg-ok' : 'bg-accent animate-pulse'
                            }`}
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <span className="font-semibold text-danger">{job.conflictsFound}</span>
                      <span className="text-text-muted text-[10px] block">Flagged for review</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] text-[11px] font-medium border ${
                          job.status === 'completed'
                            ? 'bg-ok-soft text-ok border-ok/20'
                            : 'bg-info-soft text-info border-info/20 animate-pulse'
                        }`}
                      >
                        {job.status === 'running' && <RefreshCw className="w-3 h-3 animate-spin" />}
                        {job.status.toUpperCase()}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-[11px] text-text-muted font-mono">
                      <div>{new Date(job.startedAt).toLocaleTimeString()}</div>
                      <div className="text-[10px]">{job.duration || 'Running...'}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Start New Harmonization Run Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Launch AI Harmonization Run"
        subtitle="Configure Area of Interest (AOI), Corroborating Data Layers, and IoU Thresholds"
      >
        <div className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-text block">Area of Interest (AOI / Tehsil)</label>
            <input
              type="text"
              value={areaName}
              onChange={e => setAreaName(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2.5 text-xs text-text focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div className="space-y-2">
            <label className="font-semibold text-text block">Select Ingested Source Layers</label>
            <div className="space-y-1.5">
              {['Cadastral Maps 2018', 'SVAMITVA Drone Ortho 2024', 'Revenue RoR Database', 'LDA Vector Shapefiles', 'SOI CORS Ground GCPs'].map(src => {
                const isChecked = selectedSources.includes(src);
                return (
                  <label
                    key={src}
                    className="flex items-center gap-2 p-2 rounded-[var(--radius-sm)] bg-surface-2 border border-border cursor-pointer hover:bg-surface"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {
                        setSelectedSources(prev =>
                          isChecked ? prev.filter(s => s !== src) : [...prev, src]
                        );
                      }}
                      className="accent-accent"
                    />
                    <span className="text-text font-medium">{src}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-text">Auto-Resolve IoU Confidence Threshold</label>
              <span className="font-mono font-bold text-accent">{(threshold * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0.70"
              max="0.99"
              step="0.01"
              value={threshold}
              onChange={e => setThreshold(parseFloat(e.target.value))}
              className="w-full accent-accent"
            />
            <p className="text-[11px] text-text-muted">
              Parcels matching above {(threshold * 100).toFixed(0)}% will be automatically validated. Lower scores will be routed to the officer conflict queue.
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleStartJob} icon={<Play className="w-3.5 h-3.5" />}>
              Start Pipeline Execution
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
