import React from 'react';
import { ExternalLink, Shield, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export const GovFooter: React.FC = () => {
  return (
    <footer className="bg-[var(--navy-deep)] text-white select-none border-t border-white/10 mt-auto">
      {/* 4-Column Main Section (Section 4.4) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        {/* Col 1: About */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white border-b border-white/20 pb-1.5 uppercase tracking-wider">
            About BhoomiHarmonizer
          </h4>
          <p className="text-white/80 leading-relaxed">
            National automated land records harmonizer bridging legacy cadastral maps, revenue registers, high-precision SVAMITVA drone imagery, and GNSS benchmarks.
          </p>
          <div className="pt-1 text-[11px] text-white/70">
            Powered by PyTorch, YOLOv8, and PostGIS.
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white border-b border-white/20 pb-1.5 uppercase tracking-wider">
            Quick Portals
          </h4>
          <ul className="space-y-2 text-white/80">
            <li>
              <a href="/search" className="hover:text-white hover:underline">
                Public Parcel Search Engine
              </a>
            </li>
            <li>
              <a href="/map" className="hover:text-white hover:underline">
                State GIS Cadastral Map
              </a>
            </li>
            <li>
              <a href="/stats" className="hover:text-white hover:underline">
                Harmonization Progress KPIs
              </a>
            </li>
            <li>
              <a href="/login" className="hover:text-white hover:underline">
                Official Revenue Officer Login
              </a>
            </li>
            <li>
              <a href="https://svamitva.nic.in" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white hover:underline">
                SVAMITVA Scheme Portal <ExternalLink className="w-3 h-3 text-white/60" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: GIGW Policies */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white border-b border-white/20 pb-1.5 uppercase tracking-wider">
            Website Policies
          </h4>
          <ul className="space-y-1.5 text-white/80">
            <li><a href="/help#terms" className="hover:text-white hover:underline">Terms & Conditions</a></li>
            <li><a href="/help#privacy" className="hover:text-white hover:underline">Privacy Policy (PII Protection)</a></li>
            <li><a href="/help#copyright" className="hover:text-white hover:underline">Copyright & Attribution Policy</a></li>
            <li><a href="/help#hyperlinking" className="hover:text-white hover:underline">Hyperlinking Policy</a></li>
            <li><a href="/help#accessibility" className="hover:text-white hover:underline">Accessibility Statement (GIGW 3.0)</a></li>
          </ul>
        </div>

        {/* Col 4: Helpdesk & Contact */}
        <div className="space-y-3">
          <h4 className="font-bold text-sm text-white border-b border-white/20 pb-1.5 uppercase tracking-wider">
            Helpdesk & Support
          </h4>
          <div className="space-y-2 text-white/80">
            <p className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF9933] shrink-0 mt-0.5" />
              <span>Survey & Land Records Directorate, Krishi Bhawan, New Delhi</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#FF9933] shrink-0" />
              <span className="font-mono">Toll Free: 1800-112-233</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#FF9933] shrink-0" />
              <span>support.bhoomi@gov.in (Placeholder)</span>
            </p>
          </div>
        </div>
      </div>

      {/* GIGW Policy Row */}
      <div className="border-t border-white/10 py-3 px-4 sm:px-6 bg-black/20 text-[11px] text-white/70">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
          <span>Terms and Conditions</span>
          <span>·</span>
          <span>Privacy Policy</span>
          <span>·</span>
          <span>Copyright Policy</span>
          <span>·</span>
          <span>Hyperlinking Policy</span>
          <span>·</span>
          <span>Accessibility Statement</span>
          <span>·</span>
          <span>Screen Reader Access</span>
          <span>·</span>
          <span>Disclaimer</span>
          <span>·</span>
          <span>Sitemap</span>
          <span>·</span>
          <span>Feedback</span>
          <span>·</span>
          <span>Help</span>
        </div>
      </div>

      {/* Bottom Legal & Visitor Row */}
      <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-[11px] text-white/60 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <p>
              Content Owned & Maintained by: <strong>Department of Land Resources (DoLR), MoRD (Prototype)</strong>
            </p>
            <p className="text-white/40 mt-0.5">
              Designed & Developed by <strong>Team ChinhYantra, Smart India Hackathon 2026</strong>
            </p>
          </div>

          <div className="text-right sm:text-right font-mono text-[10px] space-y-0.5">
            <p className="text-white/80"><strong>Last Updated:</strong> 29 Sep 2026</p>
            <p className="text-white/50">Total Visitors: 048,291</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
