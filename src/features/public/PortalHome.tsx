import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { MiniMapThumbnail } from '../../components/map/MiniMapThumbnail';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  Search, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  ArrowRight, 
  Lock, 
  Cpu, 
  ExternalLink,
  HelpCircle,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';

export const PortalHome: React.FC = () => {
  const { parcels, conflicts, openLoginModal } = useApp();
  const navigate = useNavigate();

  const [searchTab, setSearchTab] = useState<'ulpin' | 'survey' | 'village'>('ulpin');
  const [query, setQuery] = useState('');

  const totalParcels = parcels.length;
  const verifiedCount = parcels.filter(p => p.status === 'verified').length;
  const conflictsResolvedCount = 142; // Cumulative demo figure

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?type=${searchTab}&q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-200">
      {/* 1. Hero Search Panel (Section 5.3) */}
      <div className="bg-[var(--primary-soft)] border border-[#BFDBFE] rounded-[var(--radius)] p-6 sm:p-8 space-y-4 shadow-sm">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--primary)]">
            Search Your Land Record & Verification Status
          </h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Access certified public cadastral boundaries, drone survey coordinates, and harmonization records under the SVAMITVA / Digital India Land Records program.
          </p>
        </div>

        {/* Search Tabs */}
        <div className="flex items-center gap-1 border-b border-border pb-2 text-xs font-semibold">
          {[
            { id: 'ulpin', label: 'By 14-Digit ULPIN' },
            { id: 'survey', label: 'By Survey / Khasra No.' },
            { id: 'village', label: 'By Village / Ward' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSearchTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-[var(--radius-sm)] transition-colors ${
                searchTab === tab.id
                  ? 'bg-[var(--primary)] !text-white font-bold shadow-sm'
                  : 'bg-surface text-text hover:bg-surface-2 border border-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input Bar */}
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={
                searchTab === 'ulpin'
                  ? 'Enter 14-digit Unique Land Parcel ID (e.g. UP09LKO1489201)...'
                  : searchTab === 'survey'
                  ? 'Enter Khasra / Survey Number (e.g. 482/1-Ka)...'
                  : 'Enter Village or Ward Name (e.g. Mohanlalganj, Chinhat)...'
              }
              className="w-full bg-surface border border-[#94A3B8] rounded-[var(--radius-sm)] pl-10 pr-4 py-3 text-sm text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" className="shrink-0">
            Search Records
          </Button>
        </form>

        <div className="flex items-center gap-2 text-xs text-text-muted">
          <Info className="w-4 h-4 text-accent shrink-0" />
          <span>
            <strong>Public Transparency Notice:</strong> Public search returns limited, non-personal boundary & status information. Personal land title actions require authentication.
          </span>
        </div>
      </div>

      {/* 2. Key National Statistics (4 Stat Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Parcels Verified</span>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[var(--primary)]">{verifiedCount}</div>
          <span className="text-[11px] text-ok font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Drone Harmonized
          </span>
        </div>

        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Villages Covered</span>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-[var(--primary)]">18</div>
          <span className="text-[11px] text-text-muted">Statewide Survey Units</span>
        </div>

        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Conflicts Resolved</span>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-ok">{conflictsResolvedCount}</div>
          <span className="text-[11px] text-text-muted">By Revenue Tehsildars</span>
        </div>

        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Updated Today</span>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-accent">24</div>
          <span className="text-[11px] text-text-muted">Active Ingestion Runs</span>
        </div>
      </div>

      {/* 3. Citizen Services Catalog (6 Tiles, 3x2 Grid) */}
      <div className="space-y-4">
        <h2 className="gov-section-title text-xl">Citizen Land Services</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            onClick={() => navigate('/search')}
            className="gov-card p-5 hover:border-accent cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-accent-soft text-accent flex items-center justify-center font-bold">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-text group-hover:text-accent">Search Parcel Registry</h3>
            <p className="text-xs text-text-muted">
              Inspect spatial boundaries, area measurements, and harmonization confidence scores for any registered parcel.
            </p>
          </div>

          <div
            onClick={() => navigate('/map')}
            className="gov-card p-5 hover:border-accent cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-accent-soft text-accent flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-text group-hover:text-accent">View Public GIS Map</h3>
            <p className="text-xs text-text-muted">
              Explore interactive high-resolution satellite imagery overlaid with cadastral village boundaries and GNSS pillars.
            </p>
          </div>

          <div
            onClick={() => navigate('/stats')}
            className="gov-card p-5 hover:border-accent cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-accent-soft text-accent flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-text group-hover:text-accent">Verification Status Dashboard</h3>
            <p className="text-xs text-text-muted">
              Check tehsil-wise and ward-wise progress of SVAMITVA drone surveys and resolution rates.
            </p>
          </div>

          <div
            onClick={() => navigate('/login')}
            className="gov-card p-5 hover:border-accent cursor-pointer transition-all space-y-2 group bg-surface-2/40"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-warn-soft text-warn flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface text-text-muted border border-border font-medium flex items-center gap-1">
                <Lock className="w-3 h-3 text-warn" /> Login Required
              </span>
            </div>
            <h3 className="font-bold text-sm text-text group-hover:text-accent">Raise Correction Request</h3>
            <p className="text-xs text-text-muted">
              Landowners can file online dispute petitions for boundary offsets, area variances, or title spelling errors.
            </p>
          </div>

          <div
            onClick={() => navigate('/login')}
            className="gov-card p-5 hover:border-accent cursor-pointer transition-all space-y-2 group bg-surface-2/40"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-warn-soft text-warn flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface text-text-muted border border-border font-medium flex items-center gap-1">
                <Lock className="w-3 h-3 text-warn" /> Login Required
              </span>
            </div>
            <h3 className="font-bold text-sm text-text group-hover:text-accent">Track Grievance Petition</h3>
            <p className="text-xs text-text-muted">
              Track ground surveyor assignments, DGPS field visit schedules, and revenue officer orders.
            </p>
          </div>

          <div
            onClick={() => navigate('/help')}
            className="gov-card p-5 hover:border-accent cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-accent-soft text-accent flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-text group-hover:text-accent">Help & Citizen FAQs</h3>
            <p className="text-xs text-text-muted">
              Understand ULPIN (Bhudhar), RoR extracts, accuracy tolerances, and explainable AI evidence metrics.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Public Map Preview (60%) & Latest Updates (40%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="gov-section-title text-lg mb-0">Public Cadastral Map Explorer</h2>
            <button
              onClick={() => navigate('/map')}
              className="text-xs text-link font-medium hover:underline flex items-center gap-1"
            >
              <span>Open Full Interactive Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <Card padding="none" className="overflow-hidden border border-border">
            <MiniMapThumbnail parcel={parcels[0]} className="h-72 w-full" />
            <div className="p-3 bg-surface-2 border-t border-border flex items-center justify-between text-xs text-text-muted">
              <span>Showing Lucknow Zone-4 Cadastral Overlay</span>
              <span className="font-mono text-text">14,200 Verified Vertices</span>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <h2 className="gov-section-title text-lg mb-0">Gazette & Survey Updates</h2>
          <Card className="space-y-3">
            {[
              { date: '29 Sep 2026', title: 'Ward 14 Mohanlalganj SVAMITVA survey finalized', tag: 'Gazette' },
              { date: '25 Sep 2026', title: 'New 5cm drone orthomosaic uploaded for Ariyankuppam', tag: 'Survey' },
              { date: '18 Sep 2026', title: 'Statewide snap tolerance standardized to 0.50 meters', tag: 'Order' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-border pb-2.5 last:border-none last:pb-0 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-text-muted">{item.date}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-surface-2 text-accent font-semibold border border-border">
                    {item.tag}
                  </span>
                </div>
                <p className="font-medium text-text">{item.title}</p>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* 5. How It Works (3 Steps) */}
      <div className="space-y-4">
        <h2 className="gov-section-title text-xl">How BhoomiHarmonizer Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="gov-card p-5 space-y-2">
            <span className="text-[var(--primary)] font-mono font-bold text-sm block">01. Multi-Source Ingestion</span>
            <h3 className="font-bold text-sm text-text">Legacy Maps + Drone Ortho + RoR</h3>
            <p className="text-text-muted leading-relaxed">
              Digitized 1:4000 Mussavi cadastral maps, Bhulekh revenue registers, and DGCA-certified drone imagery are loaded into PostGIS.
            </p>
          </div>

          <div className="gov-card p-5 space-y-2">
            <span className="text-[var(--primary)] font-mono font-bold text-sm block">02. Explainable AI Matching</span>
            <h3 className="font-bold text-sm text-text">YOLOv8 + Shapely Geometric Alignment</h3>
            <p className="text-text-muted leading-relaxed">
              Neural models align boundary bunds, compute IoU scores, calculate area differences, and discover unauthorized structural anomalies.
            </p>
          </div>

          <div className="gov-card p-5 space-y-2">
            <span className="text-[var(--primary)] font-mono font-bold text-sm block">03. Officer Verification & Title</span>
            <h3 className="font-bold text-sm text-text">Human-in-the-Loop Conflict Resolution</h3>
            <p className="text-text-muted leading-relaxed">
              Revenue officers review anomalies in split-screen swipe comparison, commit audited decisions, and issue digitally signed RoR property cards.
            </p>
          </div>
        </div>
      </div>

      {/* 6. Landowner Login Callout Card (Section 5.3) */}
      <div className="bg-surface border-2 border-[var(--primary)]/30 rounded-[var(--radius)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-bold text-base text-text">Own Registered Land in Surveyed Zones?</h3>
          <p className="text-xs text-text-muted">
            Sign in to access your personal Landowner Dashboard, view full evidence, and file correction petitions.
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate('/login')} icon={<ArrowRight className="w-4 h-4" />}>
          Landowner / Staff Sign In
        </Button>
      </div>
    </div>
  );
};
