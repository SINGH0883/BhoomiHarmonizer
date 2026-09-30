import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { INITIAL_USERS } from '../../lib/mockData';
import { EmblemPlaceholder } from '../../components/gov/EmblemPlaceholder';
import { 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  RefreshCw, 
  ArrowLeft,
  Sparkles,
  Shield
} from 'lucide-react';
import { AppRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { setCurrentUser, switchUserRole } = useApp();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState('7B9K');
  const [isLockedOut, setIsLockedOut] = useState(false);

  const refreshCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let res = '';
    for (let i = 0; i < 4; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(res);
    setCaptchaInput('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isLockedOut) {
      setError('Account temporarily locked due to consecutive failed attempts.');
      return;
    }

    if (failedAttempts >= 3 && captchaInput.toUpperCase() !== captchaCode) {
      setError('Invalid security CAPTCHA text. Please try again.');
      refreshCaptcha();
      return;
    }

    setIsUnlocking(true);

    setTimeout(() => {
      setIsUnlocking(false);

      const trimmed = username.trim().toLowerCase();

      if (trimmed === 'demo_user' || trimmed === 'ramesh') {
        const user = INITIAL_USERS.find(u => u.role === 'citizen') || INITIAL_USERS[0];
        setCurrentUser(user);
        switchUserRole('citizen');
        localStorage.setItem('bhoomi_auth', JSON.stringify({ user, role: 'user' }));
        navigate('/app', { replace: true });
      } else if (trimmed === 'demo_admin' || trimmed === 'alok') {
        const admin = INITIAL_USERS.find(u => u.role === 'admin') || INITIAL_USERS[3];
        setCurrentUser(admin);
        switchUserRole('admin');
        localStorage.setItem('bhoomi_auth', JSON.stringify({ user: admin, role: 'admin' }));
        navigate('/admin', { replace: true });
      } else if (trimmed === 'demo_officer' || trimmed === 'priya') {
        const officer = INITIAL_USERS.find(u => u.role === 'officer') || INITIAL_USERS[1];
        setCurrentUser(officer);
        switchUserRole('officer');
        localStorage.setItem('bhoomi_auth', JSON.stringify({ user: officer, role: 'officer' }));
        navigate('/admin', { replace: true });
      } else if (trimmed === 'demo_surveyor' || trimmed === 'anil') {
        const surveyor = INITIAL_USERS.find(u => u.role === 'field_surveyor') || INITIAL_USERS[2];
        setCurrentUser(surveyor);
        switchUserRole('field_surveyor');
        localStorage.setItem('bhoomi_auth', JSON.stringify({ user: surveyor, role: 'field_surveyor' }));
        navigate('/admin', { replace: true });
      } else {
        const newFailed = failedAttempts + 1;
        setFailedAttempts(newFailed);
        if (newFailed >= 5) {
          setIsLockedOut(true);
          setError('Too many failed attempts. Account locked for 15 minutes.');
        } else {
          setError('Invalid username or password.');
          if (newFailed >= 3) refreshCaptcha();
        }
      }
    }, 450);
  };

  const handleQuickDemoFill = (u: string, role: AppRole) => {
    setUsername(u);
    setPassword('DemoPass@2026');
    setError(null);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] flex flex-col justify-between p-4 sm:p-6 select-none transition-colors">
      {/* Top Bar with Return Link */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-text-muted hover:text-[var(--primary)] px-3 py-1.5 rounded-[var(--radius-sm)] hover:bg-surface border border-transparent hover:border-border transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Public Portal</span>
        </button>

        <div className="flex items-center gap-2 text-[11px] font-mono text-text-muted bg-surface px-3 py-1 rounded-[var(--radius-sm)] border border-border">
          <Shield className="w-3.5 h-3.5 text-emerald-600" />
          <span>National Single Sign-On (GIGW 3.0)</span>
        </div>
      </div>

      {/* Center Form Card */}
      <div className="w-full max-w-[420px] mx-auto my-auto py-2">
        <div className="bg-surface border border-border rounded-[var(--radius-lg)] shadow-lg overflow-hidden border-t-4 border-t-[var(--primary)]">
          {/* Card Header with Emblem */}
          <div className="px-6 pt-6 pb-4 text-center border-b border-border/60 bg-surface-2/30">
            <div className="inline-flex justify-center text-[var(--primary)] mb-2">
              <EmblemPlaceholder className="w-10 h-12" />
            </div>
            <h1 className="text-xl font-bold text-[var(--primary)] font-heading">
              भूमि हार्मोनाइज़र / BhoomiHarmonizer
            </h1>
            <p className="text-xs text-text-muted mt-0.5">
              Official Sign In for Landowners & Officers
            </p>
          </div>

          {/* Form Section */}
          <div className="p-6 space-y-4">
            {error && (
              <div className="p-3 rounded-[var(--radius-sm)] bg-danger-soft border border-danger/30 text-danger text-xs flex items-start gap-2 animate-in shake duration-150">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              {/* Username Field */}
              <div className="space-y-1">
                <label className="font-bold text-text block">
                  Username / ID
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="e.g. demo_user or demo_admin"
                  className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] px-3.5 py-2.5 text-xs font-mono text-text focus:outline-none focus:ring-2 focus:ring-accent focus:bg-surface transition-all"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-text">
                    Password
                  </label>
                  <a href="/help#forgot-password" className="text-[11px] text-link hover:underline">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-surface-2 border border-border rounded-[var(--radius-sm)] px-3.5 py-2.5 pr-10 text-xs font-mono text-text focus:outline-none focus:ring-2 focus:ring-accent focus:bg-surface transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text p-1 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* CAPTCHA (if multiple failed attempts) */}
              {failedAttempts >= 3 && (
                <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border space-y-2">
                  <label className="font-bold text-text block">Security Verification (CAPTCHA)</label>
                  <div className="flex items-center gap-2">
                    <div className="bg-[#0A192F] text-amber-300 px-3 py-1 font-mono font-bold tracking-widest text-sm rounded select-none border border-white/10">
                      {captchaCode}
                    </div>
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      className="p-1 text-text-muted hover:text-text bg-surface border border-border rounded cursor-pointer"
                      title="Refresh CAPTCHA"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="text"
                      required
                      value={captchaInput}
                      onChange={e => setCaptchaInput(e.target.value)}
                      placeholder="Code"
                      className="w-24 bg-surface border border-border rounded px-2 py-1 text-xs font-mono text-text uppercase"
                    />
                  </div>
                </div>
              )}

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isUnlocking}
                className="w-full h-10 bg-[var(--primary)] hover:bg-[var(--primary-hover)] active:scale-98 text-white font-bold text-xs rounded-[var(--radius-sm)] shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
              >
                {isUnlocking ? (
                  <>
                    <Unlock className="w-4 h-4 animate-spin text-amber-300" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-amber-300" />
                    <span>Unlock & Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* 1-Click Demo Sandbox Fill Roles */}
            <div className="pt-3 border-t border-border space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                1-Click Quick Demo Login
              </span>

              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => handleQuickDemoFill('demo_user', 'citizen')}
                  className="p-2 rounded bg-surface-2 hover:bg-surface border border-border hover:border-accent text-left transition-all cursor-pointer"
                >
                  <span className="font-bold text-text block">demo_user</span>
                  <span className="text-[9px] text-text-muted">Landowner (/app)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoFill('demo_admin', 'admin')}
                  className="p-2 rounded bg-surface-2 hover:bg-surface border border-border hover:border-accent text-left transition-all cursor-pointer"
                >
                  <span className="font-bold text-text block">demo_admin</span>
                  <span className="text-[9px] text-text-muted">Admin (/admin)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoFill('demo_officer', 'officer')}
                  className="p-2 rounded bg-surface-2 hover:bg-surface border border-border hover:border-accent text-left transition-all cursor-pointer"
                >
                  <span className="font-bold text-text block">demo_officer</span>
                  <span className="text-[9px] text-text-muted">SDM (/admin)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickDemoFill('demo_surveyor', 'field_surveyor')}
                  className="p-2 rounded bg-surface-2 hover:bg-surface border border-border hover:border-accent text-left transition-all cursor-pointer"
                >
                  <span className="font-bold text-text block">demo_surveyor</span>
                  <span className="text-[9px] text-text-muted">Rover (/admin)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Notice */}
      <div className="w-full text-center py-2 text-[11px] text-text-muted">
        <span>© 2026 Department of Land Resources (DoLR) · Integrated Land Harmonization System</span>
      </div>
    </div>
  );
};


