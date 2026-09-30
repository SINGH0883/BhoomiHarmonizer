import React, { useState } from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  History, 
  Search, 
  ShieldCheck, 
  User, 
  Code, 
  Download,
  Filter
} from 'lucide-react';

export const AdminAuditLog: React.FC = () => {
  const { auditLogs } = useApp();
  const [search, setSearch] = useState('');
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  const filtered = auditLogs.filter(
    l =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.actorName.toLowerCase().includes(search.toLowerCase()) ||
      l.entityId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-ok" />
            <span>Immutable Compliance Audit Log</span>
          </h1>
          <p className="text-text-muted text-sm mt-0.5">
            Cryptographically sealed record of every officer resolution, parcel modification, ingestion batch, and system action.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            const blob = new Blob([JSON.stringify(auditLogs, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `bhoomi_audit_log_${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
          }}
          icon={<Download className="w-4 h-4" />}
        >
          Export Compliance Trail (JSON)
        </Button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Filter by action, official name, or entity ID..."
          className="w-full bg-surface border border-border rounded-[var(--radius)] pl-9 pr-4 py-2 text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      {/* Audit Log Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface-2 border-b border-border text-text-muted font-medium">
              <tr>
                <th className="py-3 px-4">Timestamp & Log ID</th>
                <th className="py-3 px-4">Officer / Actor</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target Entity & ID</th>
                <th className="py-3 px-4">Mutation Diff Payload</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono text-[11px]">
              {filtered.map(entry => (
                <tr key={entry.id} className="hover:bg-surface-2 transition-colors">
                  <td className="py-3 px-4">
                    <div className="text-text font-medium">{new Date(entry.createdAt).toLocaleString()}</div>
                    <div className="text-[10px] text-text-muted">{entry.id}</div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-sans font-semibold text-text">{entry.actorName}</div>
                    <div className="text-[10px] text-accent uppercase font-mono">{entry.role}</div>
                  </td>

                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-[var(--radius-sm)] bg-surface-2 text-text font-bold border border-border">
                      {entry.action}
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-sans font-medium text-text">{entry.entity}</div>
                    <div className="text-[10px] text-text-muted">{entry.entityId}</div>
                  </td>

                  <td className="py-3 px-4">
                    <pre className="p-1.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border text-[10px] max-w-xs overflow-x-auto text-text">
                      {JSON.stringify(entry.diff, null, 1)}
                    </pre>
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
