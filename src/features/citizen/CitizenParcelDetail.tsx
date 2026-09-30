import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import { ParcelMap } from '../../components/map/ParcelMap';
import { CompareMapSlider } from '../../components/map/CompareMapSlider';
import { ConfidenceRing } from '../../components/ui/ConfidenceRing';
import { WhyResultAccordion } from '../../components/ui/WhyResultAccordion';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  AlertCircle, 
  Layers, 
  Sliders, 
  Clock, 
  ShieldCheck, 
  User, 
  MapPin, 
  FileCheck2,
  Calendar,
  Compass
} from 'lucide-react';

export const CitizenParcelDetail: React.FC = () => {
  const { ulpin } = useParams<{ ulpin: string }>();
  const { parcels } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'verification' | 'history' | 'documents'>('overview');
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const parcel = parcels.find(p => p.ulpin === ulpin) || parcels[0];
  const neighborParcels = parcels.filter(p => p.ulpin !== parcel.ulpin && p.village === parcel.village).slice(0, 3);

  const deltaHa = Math.abs(parcel.recordedAreaHa - parcel.measuredAreaHa);
  const deltaM2 = Math.round(deltaHa * 10000);
  const hasDiscrepancy = deltaM2 > 30 || parcel.status === 'conflict';

  const handleDownload = (type: string) => {
    setDownloadSuccess(type);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => navigate('/app')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Parcels</span>
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant={isCompareMode ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setIsCompareMode(!isCompareMode)}
            icon={<Sliders className="w-3.5 h-3.5" />}
          >
            {isCompareMode ? 'Standard Map' : 'Swipe Compare'}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleDownload('RoR')}
            icon={<Download className="w-3.5 h-3.5" />}
          >
            RoR Certificate
          </Button>
        </div>
      </div>

      {/* Discrepancy Banner (shown only if discrepancy exists) */}
      {hasDiscrepancy && (
        <div className="p-4 rounded-[var(--radius)] bg-warn-soft border border-warn/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in slide-in-from-top duration-150">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-warn shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-warn text-sm">
                Boundary / Area Discrepancy Detected
              </h4>
              <p className="text-xs text-text mt-0.5">
                {t('citizen.discrepancyNotice', {
                  rec: parcel.recordedAreaHa,
                  meas: parcel.measuredAreaHa,
                  delta: deltaM2,
                })}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="shrink-0"
            onClick={() => navigate(`/app/requests/new?ulpin=${parcel.ulpin}`)}
          >
            {t('citizen.raiseCorrectionBtn')}
          </Button>
        </div>
      )}

      {/* Download Alert Notice */}
      {downloadSuccess && (
        <div className="p-3 bg-ok-soft border border-ok/30 text-ok text-xs rounded-[var(--radius)] flex items-center gap-2">
          <FileCheck2 className="w-4 h-4" />
          <span>Successfully generated official {downloadSuccess} certificate with digital signature.</span>
        </div>
      )}

      {/* Two-Column Main Hero Section: Left 60% Map, Right 40% Info Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (Map 60% = 7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          <Card padding="none" className="overflow-hidden border border-border">
            {isCompareMode ? (
              <div className="p-4">
                <CompareMapSlider parcel={parcel} height="520px" />
              </div>
            ) : (
              <ParcelMap
                parcel={parcel}
                neighborParcels={neighborParcels}
                height="520px"
              />
            )}
          </Card>

          {/* Quick Map Guide */}
          <div className="p-3 rounded-[var(--radius)] bg-surface border border-border flex items-center justify-between text-xs text-text-muted">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-accent" />
              <span>{t('citizen.compareSliderHint')}</span>
            </span>
            <span className="font-mono text-[11px] text-text">EPSG:4326 WGS84</span>
          </div>
        </div>

        {/* Right Column (Info Panel 40% = 5 cols on lg) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Main Parcel Identity Card */}
          <Card className="space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
              <div>
                <span className="text-[11px] text-text-muted uppercase tracking-wider font-semibold">
                  Unique Land Parcel Identification Number
                </span>
                <div className="font-mono font-bold text-lg text-text mt-0.5">
                  {parcel.ulpin}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-text-muted mt-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span>{parcel.village}, {parcel.ward}</span>
                </div>
              </div>
              <StatusBadge status={parcel.status} size="md" />
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-border text-xs font-medium">
              {(['overview', 'verification', 'history', 'documents'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2.5 px-3 capitalize transition-colors relative ${
                    activeTab === tab
                      ? 'text-accent font-semibold border-b-2 border-accent'
                      : 'text-text-muted hover:text-text'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-4 pt-1 text-xs animate-in fade-in duration-150">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
                    <span className="text-text-muted block text-[11px]">Survey / Khasra No</span>
                    <span className="font-mono font-semibold text-text text-sm">{parcel.surveyNo}</span>
                  </div>
                  <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
                    <span className="text-text-muted block text-[11px]">Primary Land Use</span>
                    <span className="font-semibold text-text text-sm">{parcel.landUse}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
                    <span className="text-text-muted block text-[11px]">{t('citizen.recordedArea')}</span>
                    <span className="font-mono font-bold text-text text-base">{parcel.recordedAreaHa} ha</span>
                    <span className="text-[10px] text-text-muted block">({(parcel.recordedAreaHa * 10000).toLocaleString()} m²)</span>
                  </div>
                  <div className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border">
                    <span className="text-text-muted block text-[11px]">{t('citizen.measuredArea')}</span>
                    <span className="font-mono font-bold text-accent text-base">{parcel.measuredAreaHa} ha</span>
                    <span className="text-[10px] text-text-muted block">({(parcel.measuredAreaHa * 10000).toLocaleString()} m²)</span>
                  </div>
                </div>

                {/* Landowners Section */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <span className="font-semibold text-text block text-xs flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-accent" />
                    Registered Landowner(s)
                  </span>
                  {parcel.owners.map((owner, idx) => (
                    <div
                      key={owner.id || idx}
                      className="p-2.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border flex items-center justify-between"
                    >
                      <div>
                        <div className="font-medium text-text">{owner.name}</div>
                        <div className="font-mono text-[11px] text-text-muted">
                          Aadhaar: {owner.maskedAadhaar}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface text-text font-mono text-[11px] border border-border">
                        {owner.share}% Share
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Verification & Evidence */}
            {activeTab === 'verification' && (
              <div className="space-y-4 pt-1 animate-in fade-in duration-150">
                {/* Confidence Ring Chart */}
                <div className="p-3 bg-surface-2 rounded-[var(--radius)] border border-border">
                  <ConfidenceRing score={parcel.confidence} size={70} strokeWidth={7} />
                </div>

                {/* Explainable AI Evidence Breakdown Accordion */}
                <WhyResultAccordion
                  evidence={parcel.evidence}
                  recordedAreaHa={parcel.recordedAreaHa}
                  measuredAreaHa={parcel.measuredAreaHa}
                />
              </div>
            )}

            {/* Tab 3: Version History */}
            {activeTab === 'history' && (
              <div className="space-y-3 pt-1 text-xs animate-in fade-in duration-150">
                <p className="text-text-muted text-[11px]">
                  Immutable audit trail of all cadastral updates and drone harmonization iterations.
                </p>

                <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                  {parcel.versions.length > 0 ? (
                    parcel.versions.map((ver, idx) => (
                      <div key={ver.id || idx} className="relative pl-7 space-y-1">
                        <span className="absolute left-2 top-1.5 w-2.5 h-2.5 rounded-full bg-accent -translate-x-1/2 border-2 border-surface" />
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-text">{ver.changedByName}</span>
                          <span className="text-[10px] text-text-muted font-mono">
                            {new Date(ver.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-text-muted text-[11px]">{ver.reason}</p>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-text-muted bg-surface-2 rounded-[var(--radius-sm)]">
                      No previous revisions recorded. Current record is initial master baseline.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab 4: Documents */}
            {activeTab === 'documents' && (
              <div className="space-y-3 pt-1 text-xs animate-in fade-in duration-150">
                <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-5 h-5 text-accent shrink-0" />
                    <div>
                      <span className="font-semibold text-text block">Record of Rights (RoR - Khata Extract)</span>
                      <span className="text-[11px] text-text-muted font-mono">PDF · Signed by Revenue Dept</span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleDownload('Record of Rights')}
                  >
                    Download
                  </Button>
                </div>

                <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-ok shrink-0" />
                    <div>
                      <span className="font-semibold text-text block">SVAMITVA Property Card (NOC)</span>
                      <span className="text-[11px] text-text-muted font-mono">PDF · Digitally Sealed with QR</span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleDownload('Property Card')}
                  >
                    Download
                  </Button>
                </div>

                <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-info shrink-0" />
                    <div>
                      <span className="font-semibold text-text block">High-Res Geo-Map (Scale 1:500)</span>
                      <span className="text-[11px] text-text-muted font-mono">GeoPDF / GeoTIFF Extract</span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleDownload('Geo-Map')}
                  >
                    Download
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
