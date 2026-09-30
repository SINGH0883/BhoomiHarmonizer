import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { MiniMapThumbnail } from '../../components/map/MiniMapThumbnail';
import { Search, Filter, MapPin, ArrowRight } from 'lucide-react';
import { ParcelStatus } from '../../types';

export const CitizenParcels: React.FC = () => {
  const { currentUser, parcels } = useApp();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');

  const userParcels = parcels.filter(p =>
    p.owners.some(o => o.id === currentUser.id || o.name === currentUser.fullName)
  );

  const filtered = userParcels.filter(p => {
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchesSearch =
      p.ulpin.toLowerCase().includes(search.toLowerCase()) ||
      p.surveyNo.toLowerCase().includes(search.toLowerCase()) ||
      p.village.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-text">My Registered Land Parcels</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Full inventory of land holdings linked to Aadhaar: {userParcels[0]?.owners[0]?.maskedAadhaar || 'XXXX-XXXX-8912'}
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigate('/app/requests/new')}
        >
          Raise Correction Request
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Filter by ULPIN, Survey No, or Village..."
            className="w-full bg-surface border border-border rounded-[var(--radius)] pl-9 pr-4 py-2 text-sm text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(['all', 'verified', 'needs_review', 'conflict', 'auto_matched'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-[var(--radius)] text-xs font-medium border transition-colors whitespace-nowrap capitalize ${
                filterStatus === status
                  ? 'bg-accent text-accent-fg border-accent'
                  : 'bg-surface text-text-muted border-border hover:bg-surface-2'
              }`}
            >
              {status === 'all' ? 'All Parcels' : status.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Parcels List / Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(parcel => (
            <Card
              key={parcel.ulpin}
              hoverable
              padding="none"
              onClick={() => navigate(`/app/parcels/${parcel.ulpin}`)}
              className="overflow-hidden flex flex-col justify-between group"
            >
              <div className="p-4 space-y-3">
                <MiniMapThumbnail parcel={parcel} className="h-36 w-full" />

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono font-semibold text-text text-sm">
                      {parcel.ulpin}
                    </span>
                    <span className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-accent" />
                      {parcel.village}, {parcel.ward}
                    </span>
                  </div>
                  <StatusBadge status={parcel.status} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border text-xs">
                  <div>
                    <span className="text-text-muted text-[11px] block">Survey No</span>
                    <span className="font-mono font-medium text-text">{parcel.surveyNo}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-[11px] block">Area (Meas / Rec)</span>
                    <span className="font-mono font-medium text-text">
                      {parcel.measuredAreaHa} / {parcel.recordedAreaHa} ha
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-surface-2 border-t border-border flex items-center justify-between text-xs text-accent font-medium group-hover:bg-accent group-hover:text-white transition-colors">
                <span>Inspect Spatial Record & Evidence</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12 space-y-2">
          <p className="text-text font-medium text-sm">No land parcels match the selected filters.</p>
          <p className="text-text-muted text-xs">Try adjusting your search criteria or resetting filters.</p>
          <Button variant="secondary" size="sm" onClick={() => { setSearch(''); setFilterStatus('all'); }}>
            Reset Filters
          </Button>
        </Card>
      )}
    </div>
  );
};
