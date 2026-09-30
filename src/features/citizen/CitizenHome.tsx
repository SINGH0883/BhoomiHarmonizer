import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { MiniMapThumbnail } from '../../components/map/MiniMapThumbnail';
import { 
  Search, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ArrowRight, 
  Clock, 
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export const CitizenHome: React.FC = () => {
  const { currentUser, parcels, citizenRequests } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter parcels belonging to current citizen
  const userParcels = parcels.filter(p =>
    p.owners.some(o => o.id === currentUser.id || o.name === currentUser.fullName)
  );

  const totalUserParcels = userParcels.length;
  const verifiedParcels = userParcels.filter(p => p.status === 'verified').length;
  const needsAttentionParcels = userParcels.filter(p => p.status === 'conflict' || p.status === 'needs_review').length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const match = parcels.find(p =>
      p.ulpin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.surveyNo.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (match) {
      navigate(`/app/parcels/${match.ulpin}`);
    } else {
      navigate(`/app/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Greeting & Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">
            {t('citizen.greeting')}, {currentUser.fullName}
          </h1>
          <p className="text-text-muted text-sm mt-0.5">
            {t('citizen.summaryTitle')} · {currentUser.wardScope.join(', ')}
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/app/requests/new')}
          icon={<FileText className="w-4 h-4" />}
        >
          {t('citizen.raiseCorrectionBtn')}
        </Button>
      </div>

      {/* Global Quick Search Bar */}
      <Card padding="sm" className="bg-surface">
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <Search className="w-5 h-5 text-text-muted ml-2 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={t('citizen.searchPlaceholder')}
            className="w-full bg-transparent text-text placeholder-text-muted text-sm focus:outline-none py-2"
          />
          <Button type="submit" variant="secondary" size="sm">
            Search
          </Button>
        </form>
      </Card>

      {/* Summary KPI Strip (3 Stat Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[var(--radius)] bg-surface-2 border border-border flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6 text-accent" />
          </div>
          <div>
            <span className="text-xs text-text-muted">{t('citizen.totalParcels')}</span>
            <div className="text-2xl font-bold text-text mt-0.5">{totalUserParcels}</div>
            <span className="text-[11px] text-text-muted">Registered in state database</span>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[var(--radius)] bg-ok-soft border border-ok/20 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-ok" />
          </div>
          <div>
            <span className="text-xs text-text-muted">{t('citizen.verifiedParcels')}</span>
            <div className="text-2xl font-bold text-ok mt-0.5">{verifiedParcels}</div>
            <span className="text-[11px] text-ok">Drone & Revenue Harmonized</span>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[var(--radius)] bg-warn-soft border border-warn/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-warn" />
          </div>
          <div>
            <span className="text-xs text-text-muted">{t('citizen.needsAttention')}</span>
            <div className="text-2xl font-bold text-warn mt-0.5">{needsAttentionParcels}</div>
            <span className="text-[11px] text-warn">Boundary or area discrepancy</span>
          </div>
        </Card>
      </div>

      {/* My Parcels Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text flex items-center gap-2">
            <span>{t('nav.myParcels')}</span>
            <span className="text-xs px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 text-text-muted border border-border font-mono">
              {userParcels.length}
            </span>
          </h2>
          <button
            onClick={() => navigate('/app/parcels')}
            className="text-xs font-medium text-accent hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {userParcels.map(parcel => (
            <Card
              key={parcel.ulpin}
              hoverable
              padding="none"
              onClick={() => navigate(`/app/parcels/${parcel.ulpin}`)}
              className="overflow-hidden flex flex-col justify-between group"
            >
              <div className="p-4 space-y-3">
                {/* Mini Map Preview */}
                <MiniMapThumbnail parcel={parcel} className="h-36 w-full" />

                <div className="flex items-start justify-between gap-2 pt-1">
                  <div>
                    <div className="font-mono font-semibold text-text text-sm flex items-center gap-1.5">
                      <span>{parcel.ulpin}</span>
                    </div>
                    <span className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-accent" />
                      {parcel.village}, {parcel.ward}
                    </span>
                  </div>
                  <StatusBadge status={parcel.status} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border text-xs">
                  <div>
                    <span className="text-text-muted block text-[11px]">Survey No</span>
                    <span className="font-mono font-medium text-text">{parcel.surveyNo}</span>
                  </div>
                  <div>
                    <span className="text-text-muted block text-[11px]">Area (Rec / Meas)</span>
                    <span className="font-mono font-medium text-text">
                      {parcel.recordedAreaHa} / {parcel.measuredAreaHa} ha
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-surface-2 border-t border-border flex items-center justify-between text-xs text-accent font-medium group-hover:bg-accent group-hover:text-white transition-colors">
                <span>{t('citizen.viewDetails')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity Timeline & Dispute Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Activity Timeline */}
        <Card className="space-y-4">
          <h3 className="text-sm font-semibold text-text flex items-center gap-2">
            <Clock className="w-4 h-4 text-accent" />
            <span>{t('citizen.recentActivity')}</span>
          </h3>

          <div className="space-y-3">
            <div className="flex items-start gap-3 text-xs">
              <span className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
              <div>
                <p className="text-text font-medium">SVAMITVA Drone Ortho-mosaic Harmonized</p>
                <p className="text-text-muted text-[11px]">Parcel UP09LKO1489201 processed with YOLOv8 boundary alignment</p>
                <span className="text-[10px] text-text-muted">2 hours ago</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <span className="w-2 h-2 rounded-full bg-ok mt-1.5 shrink-0" />
              <div>
                <p className="text-text font-medium">Ownership Verification Approved</p>
                <p className="text-text-muted text-[11px]">Tehsildar Mohanlalganj verified Survey #482/2-Kha</p>
                <span className="text-[10px] text-text-muted">Yesterday at 4:30 PM</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs">
              <span className="w-2 h-2 rounded-full bg-warn mt-1.5 shrink-0" />
              <div>
                <p className="text-text font-medium">Field Verification Scheduled</p>
                <p className="text-text-muted text-[11px]">Surveyor assigned for Request REQ-2024-8842</p>
                <span className="text-[10px] text-text-muted">3 days ago</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Active Requests Tracker */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-text flex items-center gap-2">
              <FileText className="w-4 h-4 text-accent" />
              <span>Active Citizen Requests</span>
            </h3>
            <button
              onClick={() => navigate('/app/requests')}
              className="text-xs text-accent hover:underline"
            >
              View All ({citizenRequests.length})
            </button>
          </div>

          <div className="space-y-3">
            {citizenRequests.slice(0, 2).map(req => (
              <div
                key={req.id}
                onClick={() => navigate('/app/requests')}
                className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border space-y-1.5 cursor-pointer hover:border-accent/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-text">{req.id}</span>
                  <StatusBadge status={req.status} size="sm" />
                </div>
                <p className="text-xs text-text-muted line-clamp-1">{req.description}</p>
                <div className="flex items-center justify-between text-[10px] text-text-muted pt-1">
                  <span>ULPIN: {req.parcelUlpin}</span>
                  <span>{new Date(req.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
