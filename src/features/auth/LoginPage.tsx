import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { INITIAL_USERS } from '../../lib/mockData';
import { EmblemPlaceholder } from '../../components/gov/EmblemPlaceholder';
import { 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  RefreshCw, 
  Volume2, 
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  KeyRound,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { AppRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { setCurrentUser, switchUserRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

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
      setError('Account temporarily locked due to 5 consecutive failed attempts. Please try again after 15 minutes or contact your administrator.');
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

      // Check against mock database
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
    }, 500);
  };

  const handleQuickDemoFill = (u: string, role: AppRole) => {
    setUsername(u);
    setPassword('DemoPass@2026');
    setError(null);
  };

  return (
    <div className="min-h-[75vh] py-10 px-4 sm:px-6 flex flex-col items-center justify-center animate-in fade-in duration-200">
      <div className="w-full max-w-md space-y-5">
        {/* Top Breadcrumb / Return Link */}
        <div className="flex items-center justify-between text-xs">
          <button
            onClick={() => navigate('/')}
            className="text-text-muted hover:text-[var(--primary)] flex items-center gap-1.5 font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Portal</span>
          </button>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-text-muted">
            SSL Secure Gate (TLS 1.3)
          </span>
        </div>

        {/* Main Government Login Card */}
        <div className="gov-card p-6 sm:p-8 space-y-6 shadow-md bg-surface border-t-4 border-t-[var(--primary)]">
          {/* Header with Emblem */}
          <div className="flex items-center gap-3.5 border-b border-border pb-4">
            <div className="text-[var(--primary)] shrink-0">
              <EmblemPlaceholder className="w-9 h-11" />
            </div>
            <div>
              <h1 className="font-extrabold text-xl text-[var(--primary)] font-heading">
                Sign In to BhoomiHarmonizer
              </h1>
              <p className="text-xs text-text-muted mt-0.5 font-medium">
                Authorised Landowners, Surveyors & Revenue Officers
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-[var(--radius-sm)] bg-danger-soft border border-danger/30 text-danger text-xs flex items-start gap-2.5 animate-in shake duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {/* Username */}
            <div className="space-y-1.5">
              <label className="font-bold text-text block">
                Username / Registered ID *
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

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="font-bold text-text">
                  Password *
                </label>
                <a href="/help#forgot-password" className="text-[11px] text-link hover:underline">
                  Forgot Password?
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

            {/* CAPTCHA (after 3 failed tries) */}
            {failedAttempts >= 3 && (
              <div className="p-3.5 rounded-[var(--radius-sm)] bg-surface-2 border border-border space-y-2">
                <label className="font-bold text-text block">Security Verification (CAPTCHA) *</label>
                <div className="flex items-center gap-2">
                  <div className="bg-[#0A192F] text-amber-300 px-3.5 py-1.5 font-mono font-bold tracking-widest text-sm rounded select-none border border-white/10">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    className="p-1.5 text-text-muted hover:text-text bg-surface border border-border rounded cursor-pointer"
                    title="Refresh CAPTCHA"
                    aria-label="Refresh captcha"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    required
                    value={captchaInput}
                    onChange={e => setCaptchaInput(e.target.value)}
                    placeholder="Enter code"
                    className="w-28 bg-surface border border-border rounded px-2.5 py-1.5 text-xs font-mono text-text uppercase"
                  />
                </div>
              </div>
            )}

            {/* Unlock Button */}
            <button
              type="submit"
              disabled={isUnlocking}
              className="w-full h-11 bg-[var(--primary)] hover:bg-[var(--primary-hover)] active:scale-98 text-white font-bold text-sm rounded-[var(--radius-sm)] shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isUnlocking ? (
                <>
                  <Unlock className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-amber-300" />
                  <span>Unlock & Sign In</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* 1-Click Demo Sandbox Credentials Card */}
        <div className="gov-card p-5 space-y-3 bg-surface-2/70 border-t-2 border-t-amber-500">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-text font-heading flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              1-Click Demo Sandbox Roles
            </span>
            <span className="text-[10px] text-text-muted">Click to auto-fill</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickDemoFill('demo_user', 'citizen')}
              className="p-2.5 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left transition-all hover:shadow-xs cursor-pointer group"
            >
              <span className="font-bold text-text block group-hover:text-accent">demo_user</span>
              <span className="text-[10px] text-text-muted">Landowner (/app)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoFill('demo_admin', 'admin')}
              className="p-2.5 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left transition-all hover:shadow-xs cursor-pointer group"
            >
              <span className="font-bold text-text block group-hover:text-accent">demo_admin</span>
              <span className="text-[10px] text-text-muted">Admin Console (/admin)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoFill('demo_officer', 'officer')}
              className="p-2.5 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left transition-all hover:shadow-xs cursor-pointer group"
            >
              <span className="font-bold text-text block group-hover:text-accent">demo_officer</span>
              <span className="text-[10px] text-text-muted">SDM / Tehsildar (/admin)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoFill('demo_surveyor', 'field_surveyor')}
              className="p-2.5 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left transition-all hover:shadow-xs cursor-pointer group"
            >
              <span className="font-bold text-text block group-hover:text-accent">demo_surveyor</span>
              <span className="text-[10px] text-text-muted">Field Rover (/admin)</span>
            </button>
          </div>
        </div>

        <p className="text-[11px] text-center text-text-muted leading-tight">
          ⓘ Notice: Unauthorised access to government land records is prohibited under IT Act 2000. All activities are cryptographically logged.
        </p>
      </div>
    </div>
  );
};

