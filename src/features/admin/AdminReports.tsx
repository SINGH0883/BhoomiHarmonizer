import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  FileText, 
  Download, 
  Printer, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle,
  FileCheck,
  BarChart2
} from 'lucide-react';

export const AdminReports: React.FC = () => {
  const { parcels, conflicts } = useApp();
  const [selectedWard, setSelectedWard] = useState('all');
  const [generatedPdf, setGeneratedPdf] = useState(false);

  const villages = Array.from(new Set(parcels.map(p => p.village)));

  const handleGenerateReport = () => {
    setGeneratedPdf(true);
    setTimeout(() => setGeneratedPdf(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Reports & Compliance Export Engine</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Generate tehsil-level harmonization audit summaries, conflict breakdown certificates, and CSV master exports.
          </p>
        </div>

        <Button variant="primary" onClick={handleGenerateReport} icon={<Download className="w-4 h-4" />}>
          Generate Official SVAMITVA Report (PDF)
        </Button>
      </div>

      {generatedPdf && (
        <div className="p-3 bg-ok-soft border border-ok/30 text-ok text-xs rounded-[var(--radius)] flex items-center gap-2">
          <FileCheck className="w-4 h-4" />
          <span>SVAMITVA State Land Harmonization Report successfully compiled and downloaded.</span>
        </div>
      )}

      {/* Village / Tehsil Statistics Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {villages.map(village => {
          const vParcels = parcels.filter(p => p.village === village);
          const vVerified = vParcels.filter(p => p.status === 'verified').length;
          const vConflicts = vParcels.filter(p => p.status === 'conflict').length;
          const vHarmonizedPct = Math.round((vVerified / vParcels.length) * 100);

          return (
            <Card key={village} className="space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-bold text-text text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-accent" />
                  {village}
                </span>
                <span className="font-mono text-xs text-text-muted">{vParcels.length} Parcels</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-text-muted">Harmonized Rate:</span>
                  <span className="font-mono font-bold text-ok">{vHarmonizedPct}%</span>
                </div>
                <div className="w-full bg-surface-2 h-2 rounded-full overflow-hidden border border-border">
                  <div className="bg-ok h-full rounded-full" style={{ width: `${vHarmonizedPct}%` }} />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                  <div className="p-2 rounded bg-surface-2 text-text">
                    <span className="text-text-muted block text-[10px]">Verified:</span>
                    <span className="font-bold text-ok">{vVerified}</span>
                  </div>
                  <div className="p-2 rounded bg-surface-2 text-text">
                    <span className="text-text-muted block text-[10px]">Conflicts:</span>
                    <span className="font-bold text-danger">{vConflicts}</span>
                  </div>
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                className="w-full mt-2"
                onClick={handleGenerateReport}
                icon={<Download className="w-3.5 h-3.5" />}
              >
                Download Tehsil Audit
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
