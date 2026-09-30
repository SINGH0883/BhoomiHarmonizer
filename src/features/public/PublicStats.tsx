import React from 'react';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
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
import { CheckCircle2, MapPin, Layers, TrendingUp, ShieldCheck } from 'lucide-react';

export const PublicStats: React.FC = () => {
  const { parcels } = useApp();

  const total = parcels.length;
  const verified = parcels.filter(p => p.status === 'verified').length;
  const verifiedPct = Math.round((verified / total) * 100);

  const villageStats = [
    { name: 'Mohanlalganj', verified: 18, total: 22, rate: 82 },
    { name: 'Gomti Nagar', verified: 14, total: 16, rate: 88 },
    { name: 'Chinhat Urban', verified: 8, total: 12, rate: 67 },
    { name: 'Oulgaret (PY)', verified: 6, total: 6, rate: 100 },
    { name: 'Ariyankuppam (PY)', verified: 4, total: 6, rate: 67 },
  ];

  const timelineData = [
    { month: 'Oct 2025', count: 120 },
    { month: 'Nov 2025', count: 340 },
    { month: 'Dec 2025', count: 680 },
    { month: 'Jan 2026', count: 1120 },
    { month: 'Feb 2026', count: 1780 },
    { month: 'Mar 2026', count: 2450 },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200">
      <div>
        <h1 className="gov-section-title text-2xl">Statewide Land Harmonization Progress</h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Public statistics and open governance telemetry for drone cadastral surveys under the SVAMITVA mission.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">State Harmonization Rate</span>
          <div className="text-3xl font-bold font-mono text-[var(--primary)]">{verifiedPct}%</div>
          <span className="text-[11px] text-ok font-semibold">{verified} of {total} records completed</span>
        </div>

        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Villages Surveyed</span>
          <div className="text-3xl font-bold font-mono text-[var(--primary)]">18</div>
          <span className="text-[11px] text-text-muted">High-precision orthomosaics</span>
        </div>

        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Average IoU Agreement</span>
          <div className="text-3xl font-bold font-mono text-ok">92.4%</div>
          <span className="text-[11px] text-ok font-semibold">Boundary alignment accuracy</span>
        </div>

        <div className="gov-card p-5 space-y-1">
          <span className="text-xs text-text-muted font-medium">Grievance Rectification</span>
          <div className="text-3xl font-bold font-mono text-accent">98.1%</div>
          <span className="text-[11px] text-text-muted">Resolved within 10 days</span>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="gov-card p-5 space-y-3">
          <h2 className="font-bold text-sm text-[var(--primary)]">Village-wise Verification Completion Rate (%)</h2>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={villageStats} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} tickLine={false} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="rate" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="gov-card p-5 space-y-3">
          <h2 className="font-bold text-sm text-[var(--primary)]">Cumulative Parcels Verified (Monthly Progress)</h2>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                  }}
                />
                <Line type="monotone" dataKey="count" stroke="var(--ok)" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PublicHelp: React.FC = () => {
  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200 max-w-4xl mx-auto">
      <div>
        <h1 className="gov-section-title text-2xl">Help Center & Frequently Asked Questions</h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Everything you need to know about ULPIN (Bhudhar), RoR extracts, dispute resolutions, and GIGW accessibility.
        </p>
      </div>

      <div className="space-y-4 text-xs">
        {[
          {
            q: 'What is a 14-digit ULPIN (Bhudhar)?',
            a: 'The Unique Land Parcel Identification Number (ULPIN) is a 14-digit alphanumeric code generated using the longitude and latitude coordinates of the parcel vertices based on international standards (EPSG:4326/WGS84). It serves as the digital Aadhaar for land parcels.',
          },
          {
            q: 'How does AI harmonization work with drone imagery?',
            a: 'BhoomiHarmonizer combines digitized historical 1:4000 cadastral maps with DGCA-certified 5cm GSD drone orthomosaics using YOLOv8 neural network edge extraction. The system computes Intersection-over-Union (IoU) scores, extracts physical bund lines, and flags discrepancies for human revenue officer review.',
          },
          {
            q: 'How do I raise a boundary or area correction request?',
            a: 'Landowners can sign in via the Login page, navigate to the "Requests" tab, select their parcel, upload supporting documents (registered deed, RoR extract, or site photographs), and submit. An officer will review and dispatch a field surveyor equipped with a CORS DGPS rover.',
          },
          {
            q: 'Is my personal Aadhaar and ownership information public?',
            a: 'No. In strict compliance with India Land Data Protection Guidelines, the public portal strips all sensitive personal identifiable information (PII) including owner names, Aadhaar hashes, and deed copies. Only authenticated registered landowners can access their own title records.',
          },
        ].map((faq, idx) => (
          <div key={idx} className="gov-card p-5 space-y-1.5">
            <h3 className="font-bold text-sm text-text">{faq.q}</h3>
            <p className="text-text-muted leading-relaxed">{faq.a}</p>
          </div>
        ))}

        {/* Accessibility & Screen Reader Statement (Section 4.4) */}
        <div id="screen-reader" className="gov-card p-5 space-y-2">
          <h3 className="font-bold text-sm text-[var(--primary)]">Screen Reader Access & GIGW 3.0 Compliance</h3>
          <p className="text-text-muted leading-relaxed">
            This website adheres to the Guidelines for Indian Government Websites (GIGW 3.0) and World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) 2.1 level AA. It is compatible with popular screen readers like NVDA, JAWS, and VoiceOver.
          </p>
        </div>
      </div>
    </div>
  );
};

export const PublicContact: React.FC = () => {
  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-200 max-w-4xl mx-auto">
      <div>
        <h1 className="gov-section-title text-2xl">Contact & Revenue Helpdesk</h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1">
          Get in touch with state survey directors, tehsildars, and technical support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="gov-card p-5 space-y-3">
          <h2 className="font-bold text-sm text-[var(--primary)] border-b border-border pb-2">
            Central Directorate (DoLR)
          </h2>
          <p className="text-text-muted">
            Department of Land Resources, Ministry of Rural Development, NBO Building, Nirman Bhawan, New Delhi - 110011.
          </p>
          <div className="space-y-1 font-mono text-[11px] text-text pt-2 border-t border-border">
            <p>Toll-Free Helpline: 1800-112-233</p>
            <p>Email: helpdesk-bhoomi@gov.in (Placeholder)</p>
          </div>
        </div>

        <div className="gov-card p-5 space-y-3">
          <h2 className="font-bold text-sm text-[var(--primary)] border-b border-border pb-2">
            Technical Support (SIH 2026)
          </h2>
          <p className="text-text-muted">
            Team ChinhYantra · National Institute of Technology / Engineering Hub.
          </p>
          <div className="space-y-1 font-mono text-[11px] text-text pt-2 border-t border-border">
            <p>Developer Contact: dev.chinhyantra@sih.local</p>
            <p>GitHub Repository: BhoomiHarmonizer-SIH2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};
