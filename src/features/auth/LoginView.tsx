import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { INITIAL_USERS } from '../../lib/mockData';
import { Phone, Shield, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { AppRole } from '../../types';

export const LoginView: React.FC = () => {
  const { switchUserRole, setCurrentUser } = useApp();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('+91 98765 43210');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
    setOtp('584920'); // Mock OTP
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    switchUserRole('citizen');
    navigate('/app');
  };

  const handleQuickPersonaLogin = (role: AppRole) => {
    const match = INITIAL_USERS.find(u => u.role === role);
    if (match) setCurrentUser(match);
    switchUserRole(role);
    if (role === 'citizen') {
      navigate('/app');
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="min-h-screen bg-bg flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-[var(--radius)] bg-accent text-accent-fg flex items-center justify-center font-bold font-mono text-xl mx-auto shadow-sm">
            BH
          </div>
          <h1 className="text-2xl font-bold text-text">BhoomiHarmonizer</h1>
          <p className="text-xs text-text-muted">
            National Land Intelligence & AI Harmonization Platform
          </p>
        </div>

        {/* Phone OTP Login Box */}
        <Card className="space-y-4">
          <div className="border-b border-border pb-3">
            <h2 className="font-semibold text-sm text-text">Citizen & Landowner Login</h2>
            <p className="text-[11px] text-text-muted mt-0.5">
              Enter your mobile number linked to Aadhaar or Land Title Record.
            </p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-text">Mobile Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] pl-9 pr-3 py-2 text-xs font-mono text-text focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Get Verification OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-text">Enter 6-Digit OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] px-3 py-2 text-center text-base font-mono tracking-widest text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <span className="text-[10px] text-ok flex items-center gap-1 justify-center mt-1">
                  <CheckCircle2 className="w-3 h-3" /> Auto-filled demo OTP: 584920
                </span>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Verify & Enter Citizen Dashboard
              </Button>
            </form>
          )}
        </Card>

        {/* Fast Persona Demo Selector */}
        <Card className="space-y-3 bg-surface-2/60">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="text-xs font-semibold text-text">Instant Persona Access (Demo Sandbox)</span>
            <span className="text-[10px] text-accent font-mono font-medium">1-Click</span>
          </div>

          <div className="space-y-2">
            {INITIAL_USERS.map(user => (
              <button
                key={user.id}
                onClick={() => handleQuickPersonaLogin(user.role)}
                className="w-full p-2.5 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="font-semibold text-xs text-text group-hover:text-accent">
                    {user.fullName}
                  </div>
                  <div className="text-[10px] text-text-muted capitalize">
                    {user.role.replace('_', ' ')} · {user.wardScope[0]}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
