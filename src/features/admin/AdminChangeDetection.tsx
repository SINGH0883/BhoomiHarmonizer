import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  Building2, 
  AlertTriangle, 
  MapPin, 
  Eye, 
  CheckCircle2, 
  Sparkles,
  Waves,
  ShieldAlert
} from 'lucide-react';

export const AdminChangeDetection: React.FC = () => {
  const { changes } = useApp();
  const [selectedChange, setSelectedChange] = useState(changes[0]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <span>AI Change Detection & Encroachment Monitor</span>
            <span className="text-xs px-2 py-0.5 rounded-[var(--radius-sm)] bg-accent-soft text-accent border border-accent/20 font-mono">
              YOLOv8 + Segment Anything (SAM)
            </span>
          </h1>
          <p className="text-text-muted text-sm mt-0.5">
            Automated discovery of unauthorized structures, riverbank/coastal encroachments, and land-use conversions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Change Records List */}
        <div className="lg:col-span-5 space-y-3">
          {changes.map(chg => {
            const isSelected = selectedChange?.id === chg.id;
            return (
              <Card
                key={chg.id}
                onClick={() => setSelectedChange(chg)}
                hoverable
                className={`cursor-pointer transition-all space-y-2 ${
                  isSelected ? 'border-accent ring-1 ring-accent bg-surface' : 'bg-surface-2'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-text">{chg.id}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-[var(--radius-sm)] bg-danger-soft text-danger font-medium capitalize">
                    {chg.changeType.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-xs text-text font-medium">{chg.aiAnnotation}</p>

                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-border text-[11px] text-text-muted font-mono">
                  <span>Encroachment: {chg.detectedAreaM2} m²</span>
                  <span className="text-accent text-right">Confidence: {(chg.confidence * 100).toFixed(0)}%</span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Right Side: Change Detection Visual Inspector */}
        <div className="lg:col-span-7 space-y-4">
          <Card padding="none" className="overflow-hidden border border-border">
            <div className="p-3 bg-surface-2 border-b border-border flex items-center justify-between text-xs font-semibold text-text">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-accent" />
                AI Bounding Polygon & Heatmap Overlay
              </span>
              <span className="font-mono text-[11px] text-text-muted">{selectedChange?.ulpin}</span>
            </div>

            <div className="relative h-96 bg-[#2d3748] overflow-hidden">
              {/* Orthomosaic Background */}
              <div
                className="absolute inset-0 bg-cover bg-center filter brightness-95"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&auto=format&fit=crop&q=80')`,
                }}
              />

              {/* AI Detection Box SVG */}
              <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full">
                {/* Cadastral Base Line */}
                <polygon
                  points="50,40 340,30 350,260 40,270"
                  fill="rgba(29, 78, 216, 0.15)"
                  stroke="#1D4ED8"
                  strokeWidth="2"
                  strokeDasharray="4,2"
                />

                {/* AI Detected Illegal Structure Mask (Red Highlight) */}
                <rect
                  x="180"
                  y="120"
                  width="110"
                  height="80"
                  fill="rgba(239, 68, 68, 0.45)"
                  stroke="var(--danger)"
                  strokeWidth="3"
                />
                <circle cx="180" cy="120" r="4" fill="var(--danger)" />
                <circle cx="290" cy="120" r="4" fill="var(--danger)" />
                <circle cx="290" cy="200" r="4" fill="var(--danger)" />
                <circle cx="180" cy="200" r="4" fill="var(--danger)" />
              </svg>

              <div className="absolute top-3 right-3 bg-danger text-white text-[11px] font-mono px-2.5 py-1 rounded-[var(--radius-sm)] shadow-sm font-semibold">
                Detected Anomaly Area: {selectedChange?.detectedAreaM2} m²
              </div>
            </div>

            <div className="p-4 space-y-3 bg-surface text-xs">
              <h3 className="font-semibold text-text text-sm">Automated Neural Network Findings</h3>
              <p className="text-text leading-relaxed">{selectedChange?.aiAnnotation}</p>
              
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <Button variant="secondary" size="sm">
                  Download Drone Evidence Frame
                </Button>
                <Button variant="primary" size="sm" onClick={() => alert('Dispatched field inspection notice to Revenue Inspector.')}>
                  Dispatch Field Inspection Notice
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
