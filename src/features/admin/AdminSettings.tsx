import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Sliders, Save, CheckCircle2, Shield, Cpu, Bell } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { settings, updateSettings } = useApp();
  const [formData, setFormData] = useState(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Harmonization Thresholds & Model Parameters</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Configure automated auto-resolution tolerances, geometry snap radiuses, and active neural network models.
          </p>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-ok-soft border border-ok/30 text-ok text-xs rounded-[var(--radius)] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>System thresholds successfully updated and logged to audit trail.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Harmonization & Matching Thresholds */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Sliders className="w-4 h-4 text-accent" />
            <h2 className="font-bold text-sm text-text">Spatial Matching Tolerances</h2>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-text">Auto-Resolve Confidence Threshold</label>
                <span className="font-mono font-bold text-accent">{(formData.autoResolveThreshold * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.75"
                max="0.99"
                step="0.01"
                value={formData.autoResolveThreshold}
                onChange={e => setFormData({ ...formData, autoResolveThreshold: parseFloat(e.target.value) })}
                className="w-full accent-accent"
              />
              <p className="text-text-muted text-[11px]">
                Parcels with IoU + Attribute match score above this value are automatically verified without human officer queueing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border">
              <div className="space-y-1">
                <label className="font-semibold text-text">GNSS Snap Tolerance (meters)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.snapToleranceM}
                  onChange={e => setFormData({ ...formData, snapToleranceM: parseFloat(e.target.value) })}
                  className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2 font-mono text-xs text-text"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-text">Overlap Anomaly Threshold (m²)</label>
                <input
                  type="number"
                  step="1"
                  value={formData.overlapToleranceM2}
                  onChange={e => setFormData({ ...formData, overlapToleranceM2: parseFloat(e.target.value) })}
                  className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2 font-mono text-xs text-text"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-text">Minimum Parcel Area (m²)</label>
                <input
                  type="number"
                  step="5"
                  value={formData.minParcelAreaM2}
                  onChange={e => setFormData({ ...formData, minParcelAreaM2: parseFloat(e.target.value) })}
                  className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2 font-mono text-xs text-text"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* AI Model Settings */}
        <Card className="space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Cpu className="w-4 h-4 text-accent" />
            <h2 className="font-bold text-sm text-text">AI Inference & Feature Extraction Model</h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-text">Active Segmentation Model Architecture</label>
              <select
                value={formData.modelVersion}
                onChange={e => setFormData({ ...formData, modelVersion: e.target.value })}
                className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] p-2.5 font-mono text-xs text-text"
              >
                <option value="BhoomiHarmonize-v2.4-YOLO8x">BhoomiHarmonize-v2.4-YOLO8x (High Precision Ortho Boundary)</option>
                <option value="BhoomiHarmonize-SAM-v1.8">BhoomiHarmonize-SAM-v1.8 (Segment Anything Foundation Model)</option>
                <option value="BhoomiHarmonize-Fast-v3.0">BhoomiHarmonize-Fast-v3.0 (Low-Latency Batch Processing)</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" icon={<Save className="w-4 h-4" />}>
            Save Configuration Parameters
          </Button>
        </div>
      </form>
    </div>
  );
};
