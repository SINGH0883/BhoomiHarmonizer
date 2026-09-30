import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { MiniMapThumbnail } from '../../components/map/MiniMapThumbnail';
import { Search, MapPin, ArrowRight, Lock, CheckCircle2 } from 'lucide-react';

export const PublicSearch: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const searchType = searchParams.get('type') || 'ulpin';
  const { parcels } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState(() => {
    if (!initialQ) return parcels.slice(0, 10);
    return parcels.filter(
      p =>
        p.ulpin.toLowerCase().includes(initialQ.toLowerCase()) ||
        p.surveyNo.toLowerCase().includes(initialQ.toLowerCase()) ||
        p.village.toLowerCase().includes(initialQ.toLowerCase())
    );
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setResults(parcels.slice(0, 10));
      return;
    }
    const filtered = parcels.filter(
      p =>
        p.ulpin.toLowerCase().includes(query.toLowerCase()) ||
        p.surveyNo.toLowerCase().includes(query.toLowerCase()) ||
        p.village.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      <div>
        <h1 className="gov-section-title text-2xl">Public Land Record Search</h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Showing verified cadastral parcels, recorded area, and survey status. Sensitive ownership PII is masked on public endpoints.
        </p>
      </div>

      {/* Search Input Bar */}
      <Card padding="sm" className="bg-surface">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-2">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by 14-digit ULPIN, Survey No (e.g. 482/1), or Village..."
              className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] pl-9 pr-4 py-2 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <Button type="submit" variant="primary" size="md">
            Search Registry
          </Button>
        </form>
      </Card>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-text-muted">
        <span>Found {results.length} Land Records in Public Registry</span>
        <span className="flex items-center gap-1 font-mono">
          <Lock className="w-3.5 h-3.5 text-accent" />
          Public View · PII Restricted
        </span>
      </div>

      {/* Results Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map(parcel => (
          <div
            key={parcel.ulpin}
            onClick={() => navigate(`/parcel/${parcel.ulpin}`)}
            className="gov-card p-4 flex flex-col justify-between hover:border-accent cursor-pointer transition-all space-y-3 group"
          >
            <div className="space-y-2.5">
              <MiniMapThumbnail parcel={parcel} className="h-36 w-full" />

              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono font-bold text-xs text-text group-hover:text-accent">
                    {parcel.ulpin}
                  </div>
                  <div className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-accent" />
                    {parcel.village}, {parcel.ward}
                  </div>
                </div>
                <StatusBadge status={parcel.status} size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border text-xs">
                <div>
                  <span className="text-text-muted text-[10px] block">Survey Number</span>
                  <span className="font-mono font-medium text-text">{parcel.surveyNo}</span>
                </div>
                <div>
                  <span className="text-text-muted text-[10px] block">Harmonized Area</span>
                  <span className="font-mono font-medium text-text">{parcel.measuredAreaHa} ha</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-link font-medium group-hover:underline">
              <span>View Public Record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
