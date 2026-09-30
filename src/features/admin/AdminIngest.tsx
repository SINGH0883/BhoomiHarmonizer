import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  UploadCloud, 
  FileCode, 
  Layers, 
  CheckCircle2, 
  RefreshCw, 
  AlertCircle, 
  Download, 
  MapPin, 
  Settings2,
  Database
} from 'lucide-react';
import { SourceLayer } from '../../types';

export const AdminIngest: React.FC = () => {
  const { sourceLayers, addSourceLayer } = useApp();
  const [selectedFormat, setSelectedFormat] = useState<'SHP' | 'GeoJSON' | 'GeoTIFF' | 'CSV' | 'KML'>('GeoJSON');
  const [isUploading, setIsUploading] = useState(false);
  const [attributeMappings, setAttributeMappings] = useState({
    KHASRA_ID: 'survey_no',
    VILL_NAME: 'village',
    AREA_SQM: 'measured_area_ha',
    OWNER_TITLE: 'owner_name',
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsUploading(true);

      setTimeout(() => {
        setIsUploading(false);
        const kind: SourceLayer['kind'] = 
          file.name.includes('Ortho') || file.name.endsWith('.tif') ? 'drone_ori' :
          file.name.includes('RoR') || file.name.endsWith('.csv') ? 'revenue_ror' :
          file.name.includes('GNSS') ? 'gnss' : 'cadastral';

        addSourceLayer({
          name: file.name,
          kind,
          crs: file.name.endsWith('.shp') ? 'EPSG:32644 (UTM 44N)' : 'EPSG:4326 (WGS 84)',
          featureCount: Math.floor(Math.random() * 4000) + 500,
          fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          attributeMapping: attributeMappings,
        });
      }, 1200);
    }
  };

  const getStepIndex = (status: SourceLayer['status']) => {
    const steps: SourceLayer['status'][] = ['uploaded', 'cleaned', 'crs_standardized', 'mapped', 'loaded'];
    return steps.indexOf(status);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Geospatial & Tabular Data Ingestion Engine</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Ingest shapefiles, drone orthomosaics, Bhulekh CSVs, and municipal GeoJSONs into standardized PostGIS schemas.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            const errorReport = `BhoomiHarmonizer Ingestion Validation Report\nGenerated: ${new Date().toISOString()}\nStatus: All layers sanitized and reprojected to EPSG:4326.`;
            const blob = new Blob([errorReport], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'ingestion_validation_report.txt';
            a.click();
          }}
          icon={<Download className="w-4 h-4" />}
        >
          Download Ingestion Log
        </Button>
      </div>

      {/* Drag & Drop Upload Zone (Section 6.3) */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="text-xs font-semibold text-text flex items-center gap-2">
            <UploadCloud className="w-4 h-4 text-accent" />
            Upload New Spatial or Tabular Source File
          </span>
          <div className="flex items-center gap-1.5 text-xs">
            {(['GeoJSON', 'SHP', 'GeoTIFF', 'CSV', 'KML'] as const).map(fmt => (
              <span
                key={fmt}
                className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border font-mono text-[10px] text-text-muted"
              >
                {fmt}
              </span>
            ))}
          </div>
        </div>

        <label className="border-2 border-dashed border-border hover:border-accent/60 bg-surface-2/60 rounded-[var(--radius)] p-8 flex flex-col items-center justify-center cursor-pointer transition-colors text-center">
          <UploadCloud className={`w-10 h-10 text-accent mb-2 ${isUploading ? 'animate-bounce' : ''}`} />
          <span className="text-sm font-semibold text-text">
            {isUploading ? 'Uploading & Analyzing CRS and Geometry...' : 'Drop SHP, GeoJSON, GeoTIFF, CSV, or KML files here'}
          </span>
          <span className="text-xs text-text-muted mt-1">
            Automatic CRS detection, topology repair (Shapely), and schema validation
          </span>
          <input
            type="file"
            multiple
            className="hidden"
            onChange={handleFileUpload}
            disabled={isUploading}
          />
        </label>
      </Card>

      {/* Ingestion Pipelines & Per-File Cards */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-text flex items-center gap-2">
          <Database className="w-4 h-4 text-accent" />
          <span>Ingested Source Layers ({sourceLayers.length})</span>
        </h2>

        <div className="space-y-4">
          {sourceLayers.map(layer => {
            const currentStep = getStepIndex(layer.status);
            const pipelineSteps = [
              '1. Uploaded',
              '2. Cleaned (Topology Fix)',
              '3. CRS Standardized (EPSG:4326)',
              '4. Field Mapped',
              '5. Loaded to PostGIS',
            ];

            return (
              <Card key={layer.id} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-accent-soft border border-accent/20 flex items-center justify-center shrink-0">
                      <FileCode className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <span className="font-mono font-bold text-sm text-text">{layer.name}</span>
                      <div className="flex items-center gap-2 text-xs text-text-muted mt-0.5">
                        <span className="capitalize">{layer.kind.replace('_', ' ')}</span>
                        <span>•</span>
                        <span className="font-mono">CRS: {layer.crs}</span>
                        <span>•</span>
                        <span>{layer.featureCount.toLocaleString()} Features</span>
                        <span>•</span>
                        <span>{layer.fileSize}</span>
                      </div>
                    </div>
                  </div>

                  <StatusBadge
                    status={layer.status === 'loaded' ? 'verified' : 'pending'}
                    size="sm"
                  />
                </div>

                {/* 5-Step Pipeline Stepper (Section 6.3) */}
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
                    ETL Pipeline Processing Stepper
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-medium">
                    {pipelineSteps.map((stepName, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-[var(--radius-sm)] border text-center transition-all ${
                          idx <= currentStep
                            ? 'bg-ok-soft text-ok border-ok/30'
                            : 'bg-surface-2 text-text-muted border-border'
                        }`}
                      >
                        <span className="block text-[10px] font-mono">Step {idx + 1}</span>
                        <span className="text-[11px]">{stepName.split('(')[0]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Attribute Mapping Table */}
                {layer.attributeMapping && (
                  <div className="pt-2 border-t border-border space-y-2">
                    <span className="text-xs font-semibold text-text flex items-center gap-1.5">
                      <Settings2 className="w-3.5 h-3.5 text-accent" />
                      Source Field to Canonical Schema Mapping
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      {Object.entries(layer.attributeMapping).map(([src, target]) => (
                        <div
                          key={src}
                          className="p-2 rounded-[var(--radius-sm)] bg-surface-2 border border-border font-mono text-[11px]"
                        >
                          <span className="text-text-muted">{src}</span>
                          <span className="text-accent font-bold mx-1">➔</span>
                          <span className="text-text font-semibold">{target}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
