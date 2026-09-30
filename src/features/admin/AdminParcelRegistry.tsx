import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  Database, 
  Search, 
  Download, 
  Filter, 
  MapPin, 
  ArrowUpDown,
  FileSpreadsheet
} from 'lucide-react';
import { Parcel } from '../../types';

export const AdminParcelRegistry: React.FC = () => {
  const { parcels } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [villageFilter, setVillageFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState<'ulpin' | 'surveyNo' | 'measuredAreaHa' | 'confidence'>('ulpin');
  const [sortAsc, setSortAsc] = useState(true);

  const villages = Array.from(new Set(parcels.map(p => p.village)));

  const filtered = parcels
    .filter(p => {
      const matchesSearch =
        p.ulpin.toLowerCase().includes(search.toLowerCase()) ||
        p.surveyNo.toLowerCase().includes(search.toLowerCase()) ||
        p.owners.some(o => o.name.toLowerCase().includes(search.toLowerCase()));
      const matchesVillage = villageFilter === 'all' || p.village === villageFilter;
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchesSearch && matchesVillage && matchesStatus;
    })
    .sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') {
        return sortAsc
          ? (valA as string).localeCompare(valB as string)
          : (valB as string).localeCompare(valA as string);
      }
      return sortAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
    });

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleExportCsv = () => {
    const headers = ['ULPIN', 'Survey No', 'Village', 'Ward', 'Land Use', 'Recorded Area (ha)', 'Measured Area (ha)', 'Status', 'Confidence'];
    const rows = filtered.map(p => [
      p.ulpin,
      p.surveyNo,
      p.village,
      p.ward,
      p.landUse,
      p.recordedAreaHa,
      p.measuredAreaHa,
      p.status,
      p.confidence,
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhoomi_parcels_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <span>State Master Parcel Registry</span>
            <span className="text-xs px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 text-text-muted border border-border font-mono">
              {filtered.length} Parcels
            </span>
          </h1>
          <p className="text-text-muted text-sm mt-0.5">
            PostGIS spatial index table with multi-criteria filtering, sorting, and CSV export.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={handleExportCsv} icon={<FileSpreadsheet className="w-4 h-4" />}>
          Export Master CSV
        </Button>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by 14-digit ULPIN, Survey Number, or Owner Name..."
            className="w-full bg-surface border border-border rounded-[var(--radius)] pl-9 pr-4 py-2 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="sm:col-span-3">
          <select
            value={villageFilter}
            onChange={e => setVillageFilter(e.target.value)}
            className="w-full bg-surface border border-border rounded-[var(--radius)] px-3 py-2 text-xs text-text focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Villages / Wards</option>
            {villages.map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full bg-surface border border-border rounded-[var(--radius)] px-3 py-2 text-xs text-text focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Statuses</option>
            <option value="verified">Verified</option>
            <option value="auto_matched">Auto-matched</option>
            <option value="needs_review">Needs review</option>
            <option value="conflict">Conflict</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Master Data Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-2 border-b border-border text-text-muted font-medium">
              <tr>
                <th className="py-3 px-4 cursor-pointer hover:text-text" onClick={() => handleSort('ulpin')}>
                  <div className="flex items-center gap-1">
                    <span>ULPIN</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-text" onClick={() => handleSort('surveyNo')}>
                  <div className="flex items-center gap-1">
                    <span>Survey No</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Village & Ward</th>
                <th className="py-3 px-4">Land Use</th>
                <th className="py-3 px-4 cursor-pointer hover:text-text" onClick={() => handleSort('measuredAreaHa')}>
                  <div className="flex items-center gap-1">
                    <span>Area (Rec / Meas)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-text" onClick={() => handleSort('confidence')}>
                  <div className="flex items-center gap-1">
                    <span>Confidence</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(parcel => (
                <tr
                  key={parcel.ulpin}
                  onClick={() => navigate(`/app/parcels/${parcel.ulpin}`)}
                  className="hover:bg-surface-2 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 font-mono font-semibold text-text">
                    {parcel.ulpin}
                  </td>
                  <td className="py-3 px-4 font-mono text-text">
                    {parcel.surveyNo}
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-text font-medium">{parcel.village}</div>
                    <div className="text-[10px] text-text-muted">{parcel.ward}</div>
                  </td>
                  <td className="py-3 px-4 text-text">
                    {parcel.landUse}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    <span className="text-text-muted">{parcel.recordedAreaHa}</span>
                    <span className="text-text font-semibold mx-1">/</span>
                    <span className="text-accent font-bold">{parcel.measuredAreaHa} ha</span>
                  </td>
                  <td className="py-3 px-4 font-mono font-medium">
                    <span className={parcel.confidence >= 0.9 ? 'text-ok' : parcel.confidence >= 0.75 ? 'text-warn' : 'text-danger'}>
                      {(parcel.confidence * 100).toFixed(0)}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={parcel.status} size="sm" />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={e => {
                        e.stopPropagation();
                        navigate(`/app/parcels/${parcel.ulpin}`);
                      }}
                    >
                      Inspect
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
