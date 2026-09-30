import React from 'react';
import { useApp } from '../../lib/store';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  LineChart, 
  Line, 
  CartesianGrid 
} from 'recharts';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  FileText, 
  Layers, 
  Activity, 
  ArrowRight,
  TrendingUp,
  Cpu,
  RefreshCw
} from 'lucide-react';

export const AdminOverview: React.FC = () => {
  const { parcels, conflicts, citizenRequests, jobs } = useApp();
  const navigate = useNavigate();

  const totalParcels = parcels.length;
  const harmonizedParcels = parcels.filter(p => p.status === 'verified' || p.status === 'auto_matched').length;
  const harmonizedPct = Math.round((harmonizedParcels / totalParcels) * 100);
  const openConflicts = conflicts.filter(c => c.status === 'open').length;
  const avgConfidence = (parcels.reduce((acc, p) => acc + p.confidence, 0) / totalParcels).toFixed(2);
  const pendingRequests = citizenRequests.filter(r => r.status === 'submitted' || r.status === 'under_review').length;
  const runningJobs = jobs.filter(j => j.status === 'running').length;

  // Chart Data 1: Conflicts by Anomaly Type
  const conflictsByTypeData = [
    { name: 'Boundary Offset', count: 14 },
    { name: 'Overlap Conflict', count: 8 },
    { name: 'Unregistered Struct', count: 6 },
    { name: 'Gap / Sliver', count: 5 },
    { name: 'Attribute Mismatch', count: 3 },
  ];

  // Chart Data 2: Harmonization Progress Over Time
  const progressTrendData = [
    { month: 'Oct', harmonized: 210, conflicts: 45 },
    { month: 'Nov', harmonized: 480, conflicts: 62 },
    { month: 'Dec', harmonized: 890, conflicts: 41 },
    { month: 'Jan', harmonized: 1450, conflicts: 32 },
    { month: 'Feb', harmonized: 2120, conflicts: 24 },
    { month: 'Mar', harmonized: 2890, conflicts: 18 },
  ];

  // Chart Data 3: Confidence Score Distribution Histogram
  const confidenceDistData = [
    { range: '0.40 - 0.60', count: 4 },
    { range: '0.60 - 0.75', count: 8 },
    { range: '0.75 - 0.85', count: 12 },
    { range: '0.85 - 0.95', count: 18 },
    { range: '0.95 - 1.00', count: 28 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">Geospatial Intelligence & Harmonization Overview</h1>
          <p className="text-text-muted text-sm mt-0.5">
            Real-time state dashboard for AI parcel matching, conflict remediation, and SVAMITVA survey progress.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/admin/harmonize')}
            icon={<Cpu className="w-4 h-4 text-accent" />}
          >
            Launch Harmonization Run
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/admin/conflicts')}
            icon={<ShieldAlert className="w-4 h-4" />}
          >
            Review Conflict Queue ({openConflicts})
          </Button>
        </div>
      </div>

      {/* KPI Stat Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Card padding="sm" className="space-y-1">
          <span className="text-[11px] text-text-muted font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-ok" />
            Parcels Harmonized
          </span>
          <div className="text-2xl font-bold font-mono text-text">{harmonizedPct}%</div>
          <span className="text-[10px] text-ok font-medium">
            {harmonizedParcels} of {totalParcels} records
          </span>
        </Card>

        <Card padding="sm" className="space-y-1">
          <span className="text-[11px] text-text-muted font-medium flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-danger" />
            Open Conflicts
          </span>
          <div className="text-2xl font-bold font-mono text-danger">{openConflicts}</div>
          <span className="text-[10px] text-danger font-medium">Requires officer decision</span>
        </Card>

        <Card padding="sm" className="space-y-1">
          <span className="text-[11px] text-text-muted font-medium flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-accent" />
            Avg Confidence
          </span>
          <div className="text-2xl font-bold font-mono text-text">{avgConfidence}</div>
          <span className="text-[10px] text-text-muted font-mono">IoU + Feature Score</span>
        </Card>

        <Card padding="sm" className="space-y-1">
          <span className="text-[11px] text-text-muted font-medium flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-warn" />
            Pending Requests
          </span>
          <div className="text-2xl font-bold font-mono text-text">{pendingRequests}</div>
          <span className="text-[10px] text-warn font-medium">Citizen grievances</span>
        </Card>

        <Card padding="sm" className="space-y-1">
          <span className="text-[11px] text-text-muted font-medium flex items-center gap-1">
            <RefreshCw className={`w-3.5 h-3.5 text-info ${runningJobs > 0 ? 'animate-spin' : ''}`} />
            Active AI Jobs
          </span>
          <div className="text-2xl font-bold font-mono text-info">{runningJobs}</div>
          <span className="text-[10px] text-info font-medium">Realtime processing</span>
        </Card>
      </div>

      {/* Analytics Charts Grid (Recharts) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart 1: Conflicts by Type */}
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text text-xs">Conflicts by Anomaly Type</h3>
            <span className="text-[10px] text-text-muted font-mono">Active</span>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conflictsByTypeData} layout="vertical" margin={{ top: 5, right: 10, left: 20, bottom: 5 }}>
                <XAxis type="number" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} width={85} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="count" fill="var(--accent)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 2: Harmonization Progress Trend */}
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text text-xs">Harmonization Progress (Cumulative)</h3>
            <span className="text-[10px] text-ok font-medium flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +36% MoM
            </span>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressTrendData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    color: 'var(--text)',
                  }}
                />
                <Line type="monotone" dataKey="harmonized" stroke="var(--accent)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 3: Confidence Distribution */}
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text text-xs">Model Confidence Distribution</h3>
            <span className="text-[10px] text-text-muted font-mono">YOLOv8 + GeoPandas</span>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={confidenceDistData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="range" stroke="var(--text-muted)" fontSize={9} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    color: 'var(--text)',
                  }}
                />
                <Bar dataKey="count" fill="var(--ok)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Urgent Action Queue (Top 5 Oldest Conflicts & Pending Requests) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Priority Conflicts */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-danger" />
              <h3 className="font-semibold text-text text-sm">Urgent Conflict Resolution Queue</h3>
            </div>
            <button
              onClick={() => navigate('/admin/conflicts')}
              className="text-xs text-accent hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2.5">
            {conflicts.slice(0, 4).map(conf => (
              <div
                key={conf.id}
                onClick={() => navigate(`/admin/conflicts/${conf.id}`)}
                className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border hover:border-accent/40 cursor-pointer transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-semibold text-xs text-text">{conf.parcelUlpin}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-[var(--radius-sm)] bg-danger-soft text-danger border border-danger/20 font-medium capitalize">
                    {conf.type.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-text-muted">
                  <span>{conf.village}, Survey #{conf.parcelSurveyNo}</span>
                  <span className="font-mono text-accent">Confidence: {(conf.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* High Priority Citizen Grievances */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-warn" />
              <h3 className="font-semibold text-text text-sm">Pending Citizen Grievance Requests</h3>
            </div>
            <button
              onClick={() => navigate('/admin/requests')}
              className="text-xs text-accent hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2.5">
            {citizenRequests.slice(0, 4).map(req => (
              <div
                key={req.id}
                onClick={() => navigate('/admin/requests')}
                className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border hover:border-accent/40 cursor-pointer transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-xs text-text">{req.id}</span>
                    <span className="text-[11px] text-text-muted">by {req.citizenName}</span>
                  </div>
                  <StatusBadge status={req.status} size="sm" />
                </div>
                <p className="text-[11px] text-text line-clamp-1">{req.description}</p>
                <div className="flex items-center justify-between text-[10px] text-text-muted pt-0.5">
                  <span className="font-mono">ULPIN: {req.parcelUlpin}</span>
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
