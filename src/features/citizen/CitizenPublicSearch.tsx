import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { MiniMapThumbnail } from '../../components/map/MiniMapThumbnail';
import { Search, MapPin, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

export const CitizenPublicSearch: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const { parcels } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState(() => {
    if (!initialQuery) return [];
    return parcels.filter(
      p =>
        p.ulpin.toLowerCase().includes(initialQuery.toLowerCase()) ||
        p.surveyNo.toLowerCase().includes(initialQuery.toLowerCase()) ||
        p.village.toLowerCase().includes(initialQuery.toLowerCase())
    );
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setResults([]);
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
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-bold text-text">Public Land Registry Search</h1>
        <p className="text-text-muted text-sm mt-0.5">
          Search land records by 14-digit ULPIN, Survey Number, or Village. Public view complies with Privacy & Land Data Protection Guidelines (PII masked).
        </p>
      </div>

      <Card padding="sm">
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <Search className="w-5 h-5 text-text-muted ml-2 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Enter 14-digit ULPIN (e.g. UP09LKO1489201), Survey No (482/1), or Village..."
            className="w-full bg-transparent text-text placeholder-text-muted text-sm focus:outline-none py-2"
          />
          <Button type="submit" variant="primary">
            Search Registry
          </Button>
        </form>
      </Card>

      {/* Results Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>Search Results ({results.length})</span>
          <span className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-accent" />
            PII Protected View
          </span>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map(parcel => (
              <Card key={parcel.ulpin} className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono font-bold text-sm text-text">{parcel.ulpin}</div>
                    <div className="flex items-center gap-1 text-xs text-text-muted mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      {parcel.village}, {parcel.ward}
                    </div>
                  </div>
                  <StatusBadge status={parcel.status} size="sm" />
                </div>

                <MiniMapThumbnail parcel={parcel} className="h-32 w-full" />

                <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-border">
                  <div>
                    <span className="text-text-muted text-[11px] block">Survey Number</span>
                    <span className="font-mono font-medium text-text">{parcel.surveyNo}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-[11px] block">Area (Harmonized)</span>
                    <span className="font-mono font-medium text-text">{parcel.measuredAreaHa} ha</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-[11px] block">Land Classification</span>
                    <span className="font-medium text-text">{parcel.landUse}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-[11px] block">Owner (Masked)</span>
                    <span className="font-mono text-text text-[11px]">
                      {parcel.owners[0]?.name.slice(0, 3)}*** {parcel.owners[0]?.name.split(' ').slice(-1)[0]}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border flex justify-end">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate(`/app/parcels/${parcel.ulpin}`)}
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    View Public Record
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : query ? (
          <Card className="text-center py-12 text-text-muted text-xs">
            No land records found for "{query}". Try checking the spelling or search by Survey number.
          </Card>
        ) : (
          <Card className="text-center py-12 text-text-muted text-xs">
            Type an ULPIN or Survey number above to search the state cadastral database.
          </Card>
        )}
      </div>
    </div>
  );
};
