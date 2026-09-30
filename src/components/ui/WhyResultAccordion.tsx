import React, { useState } from 'react';
import { ParcelEvidence } from '../../types';
import { ChevronDown, CheckCircle2, AlertCircle, Cpu, Layers, Ruler, Compass } from 'lucide-react';

export interface WhyResultAccordionProps {
  evidence: ParcelEvidence;
  recordedAreaHa: number;
  measuredAreaHa: number;
}

export const WhyResultAccordion: React.FC<WhyResultAccordionProps> = ({
  evidence,
  recordedAreaHa,
  measuredAreaHa,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const deltaHa = Math.abs(recordedAreaHa - measuredAreaHa);
  const deltaM2 = Math.round(deltaHa * 10000);

  return (
    <div className="border border-border rounded-[var(--radius)] overflow-hidden bg-surface">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-surface hover:bg-surface-2 transition-colors text-left font-medium text-text text-sm"
      >
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-accent" />
          <span>Why this result? (Explainable AI Evidence)</span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-text-muted transition-transform duration-150 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="p-4 pt-2 border-t border-border space-y-4 text-xs">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
              <span className="text-text-muted flex items-center gap-1 mb-1">
                <Ruler className="w-3 h-3 text-accent" />
                Area Delta
              </span>
              <span className="font-mono font-semibold text-text text-sm">
                {deltaM2} m²
              </span>
              <span className="text-[10px] text-text-muted block mt-0.5">
                {deltaM2 > 100 ? 'Significant difference' : 'Within tolerance (≤50m²)'}
              </span>
            </div>

            <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
              <span className="text-text-muted flex items-center gap-1 mb-1">
                <Compass className="w-3 h-3 text-accent" />
                Boundary Offset
              </span>
              <span className="font-mono font-semibold text-text text-sm">
                {evidence.offsetM} m
              </span>
              <span className="text-[10px] text-text-muted block mt-0.5">
                {evidence.offsetM > 1.0 ? 'Vector shift detected' : 'Aligned to Ground truth'}
              </span>
            </div>

            <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
              <span className="text-text-muted flex items-center gap-1 mb-1">
                <Layers className="w-3 h-3 text-accent" />
                IoU Overlap
              </span>
              <span className="font-mono font-semibold text-text text-sm">
                {(evidence.iou * 100).toFixed(0)}%
              </span>
              <span className="text-[10px] text-text-muted block mt-0.5">
                Spatial agreement
              </span>
            </div>

            <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
              <span className="text-text-muted flex items-center gap-1 mb-1">
                <Cpu className="w-3 h-3 text-accent" />
                Model Engine
              </span>
              <span className="font-mono font-medium text-text text-[11px] truncate block" title={evidence.modelVersion}>
                {evidence.modelVersion.split('-')[1] || evidence.modelVersion}
              </span>
              <span className="text-[10px] text-text-muted block mt-0.5">
                GeoPandas + YOLOv8
              </span>
            </div>
          </div>

          {/* Sources Agreeing */}
          <div>
            <span className="font-semibold text-text block mb-1.5">
              Corroborating Data Sources ({evidence.sources.length})
            </span>
            <div className="flex flex-wrap gap-1.5">
              {evidence.sources.map((src, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] bg-accent-soft text-accent text-[11px] font-medium"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {src}
                </span>
              ))}
            </div>
          </div>

          {/* Matched Physical Features */}
          {evidence.featuresUsed && (
            <div>
              <span className="font-semibold text-text block mb-1.5">
                Physical Ground Features Extracted
              </span>
              <div className="flex flex-wrap gap-1.5">
                {evidence.featuresUsed.map((feat, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 text-text-muted border border-border text-[11px]"
                  >
                    • {feat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Multi-Factor Alignment Progress Bars */}
          {evidence.matchingFactors && (
            <div className="pt-2 border-t border-border space-y-2">
              <span className="font-semibold text-text block">
                Evidence Confidence Breakdown
              </span>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-muted">Cadastral Boundary Alignment</span>
                  <span className="font-mono font-medium text-text">{evidence.matchingFactors.boundaryAlignment}%</span>
                </div>
                <div className="w-full bg-surface-2 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-accent h-full rounded-full transition-all duration-300"
                    style={{ width: `${evidence.matchingFactors.boundaryAlignment}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-muted">Revenue Attribute Match</span>
                  <span className="font-mono font-medium text-text">{evidence.matchingFactors.attributeMatch}%</span>
                </div>
                <div className="w-full bg-surface-2 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-ok h-full rounded-full transition-all duration-300"
                    style={{ width: `${evidence.matchingFactors.attributeMatch}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-text-muted">Drone Orthomosaic Agreement</span>
                  <span className="font-mono font-medium text-text">{evidence.matchingFactors.satelliteAgreement}%</span>
                </div>
                <div className="w-full bg-surface-2 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-info h-full rounded-full transition-all duration-300"
                    style={{ width: `${evidence.matchingFactors.satelliteAgreement}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
