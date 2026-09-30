import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { ParcelMap } from '../../components/map/ParcelMap';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  ArrowLeft, 
  MapPin, 
  Layers, 
  Lock, 
  ShieldCheck, 
  Calendar, 
  Info, 
  LogIn, 
  CheckCircle2 
} from 'lucide-react';

export const PublicParcelView: React.FC = () => {
  const { ulpin } = useParams<{ ulpin: string }>();
  const { parcels, openLoginModal } = useApp();
  const navigate = useNavigate();

  const parcel = parcels.find(p => p.ulpin === ulpin) || parcels[0];
  const neighborParcels = parcels.filter(p => p.ulpin !== parcel.ulpin && p.village === parcel.village).slice(0, 2);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      {/* Back Button */}
      <button
        onClick={() => navigate('/search')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Search Results</span>
      </button>

      {/* Main Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <span className="text-xs font-mono font-semibold text-text-muted uppercase tracking-wider block">
            Public Cadastral Record Extract
          </span>
          <h1 className="text-2xl font-bold text-text font-mono mt-0.5">
            {parcel.ulpin}
          </h1>
          <p className="text-xs text-text-muted flex items-center gap-1 mt-1">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span>{parcel.village}, {parcel.ward} · Survey #{parcel.surveyNo}</span>
          </p>
        </div>

        <StatusBadge status={parcel.status} size="md" />
      </div>

      {/* Two Column Layout: Left Map, Right Public Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (60%): Map */}
        <div className="lg:col-span-7 space-y-3">
          <Card padding="none" className="overflow-hidden border border-border">
            <ParcelMap parcel={parcel} neighborParcels={neighborParcels} height="460px" />
          </Card>
        </div>

        {/* Right Column (40%): Public Land Record Information */}
        <div className="lg:col-span-5 space-y-4">
          <div className="gov-card p-5 space-y-4">
            <h2 className="font-bold text-sm text-[var(--primary)] border-b border-border pb-2">
              Public Cadastral Summary
            </h2>

            {/* Plain-Language Verification Statement (Section 5.4) */}
            <div className="p-3 bg-ok-soft border border-ok/30 rounded-[var(--radius-sm)] text-xs text-ok flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Verification Status: Verified</span>
                <span className="text-[11px] text-text">
                  Harmonized and verified against 5cm drone ortho-mosaic on 29 Sep 2026.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-surface-2 rounded-[var(--radius-sm)] border border-border">
                <span className="text-text-muted text-[10px] block">Survey / Khasra No.</span>
                <span className="font-mono font-bold text-text">{parcel.surveyNo}</span>
              </div>
              <div className="p-2.5 bg-surface-2 rounded-[var(--radius-sm)] border border-border">
                <span className="text-text-muted text-[10px] block">Land Classification</span>
                <span className="font-bold text-text">{parcel.landUse}</span>
              </div>
              <div className="p-2.5 bg-surface-2 rounded-[var(--radius-sm)] border border-border">
                <span className="text-text-muted text-[10px] block">Recorded Area</span>
                <span className="font-mono font-bold text-text">{parcel.recordedAreaHa} ha</span>
              </div>
              <div className="p-2.5 bg-surface-2 rounded-[var(--radius-sm)] border border-border">
                <span className="text-text-muted text-[10px] block">Last Survey Update</span>
                <span className="font-mono text-text text-[11px]">29 Sep 2026</span>
              </div>
            </div>

            {/* Privacy Protection Notice */}
            <div className="p-3 bg-surface-2 rounded-[var(--radius-sm)] border border-border text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-text">
                <Lock className="w-3.5 h-3.5 text-accent" />
                <span>Protected Land Title Information</span>
              </div>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Registered landowner names, Aadhaar hashes, official RoR certificates, and full geometric mutation history are masked to protect landowner privacy.
              </p>
            </div>
          </div>

          {/* Landowner CTA Card (Section 5.4) */}
          <div className="bg-[var(--primary-soft)] border border-[#BFDBFE] rounded-[var(--radius)] p-4 space-y-2 text-xs">
            <h3 className="font-bold text-text text-sm">Are you the registered owner of this parcel?</h3>
            <p className="text-text-muted">
              Sign in to your Landowner Account to view unmasked ownership deeds, download RoR certificates, and file correction petitions.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/login')}
              icon={<LogIn className="w-3.5 h-3.5" />}
            >
              Sign In to Access Title
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
