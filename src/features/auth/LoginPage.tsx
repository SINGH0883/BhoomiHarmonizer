import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../../lib/store';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { INITIAL_USERS } from '../../lib/mockData';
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
  CheckCircle2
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
          setError('Invalid username or password.'); // Generic error per spec 6.1
          if (newFailed >= 3) refreshCaptcha();
        }
      }
    }, 600);
  };

  const handleQuickDemoFill = (u: string, role: AppRole) => {
    setUsername(u);
    setPassword('DemoPass@2026');
    setError(null);
  };

  return (
    <div className="py-12 px-4 flex flex-col items-center justify-center animate-in fade-in duration-200">
      <div className="w-full max-w-[420px] space-y-4">
        {/* Main GIGW Login Card (Section 6) */}
        <div className="gov-card p-6 sm:p-8 space-y-5">
          <div className="border-b border-border pb-3">
            <h1 className="font-bold text-lg text-[var(--primary)]">Sign In to BhoomiHarmonizer</h1>
            <p className="text-xs text-text-muted mt-0.5">
              Authorised Landowners, Surveyors & Revenue Officers Only
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-[var(--radius-sm)] bg-danger-soft border border-danger/30 text-danger text-xs flex items-start gap-2 animate-in shake duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {/* Username */}
            <div className="space-y-1">
              <label className="font-semibold text-text block">
                Username * <span className="font-normal text-text-muted">(required)</span>
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="e.g. demo_user or demo_admin"
                className="w-full bg-surface-2 border border-[#64748B] rounded-[var(--radius-sm)] px-3 py-2 text-xs font-mono text-text focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Password */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-text">
                  Password * <span className="font-normal text-text-muted">(required)</span>
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-surface-2 border border-[#64748B] rounded-[var(--radius-sm)] px-3 py-2 pr-10 text-xs font-mono text-text focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* CAPTCHA (after 3 failed tries per spec 6.1) */}
            {failedAttempts >= 3 && (
              <div className="p-3 rounded-[var(--radius-sm)] bg-surface-2 border border-border space-y-2">
                <label className="font-semibold text-text block">Security Verification (CAPTCHA) *</label>
                <div className="flex items-center gap-2">
                  <div className="bg-[#1E293B] text-white px-3 py-1.5 font-mono font-bold tracking-widest text-sm rounded select-none">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    className="p-1 text-text-muted hover:text-text"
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
                    className="w-24 bg-surface border border-border rounded px-2 py-1 text-xs font-mono text-text"
                  />
                </div>
              </div>
            )}

            {/* Unlock Button (Section 6) */}
            <Button
              type="submit"
              variant="primary"
              className="w-full h-10 text-sm font-semibold flex items-center justify-center gap-2"
              disabled={isUnlocking}
            >
              {isUnlocking ? (
                <>
                  <Unlock className="w-4 h-4 animate-spin text-white" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Unlock</span>
                </>
              )}
            </Button>

            <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-text-muted">
              <a href="/help#forgot-password" className="text-link hover:underline">
                Forgot password?
              </a>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-text-muted hover:text-text hover:underline"
              >
                ← Back to public portal
              </button>
            </div>
          </form>
        </div>

        {/* Quick Demo Sandbox Credentials */}
        <div className="gov-card p-4 space-y-2.5 bg-surface-2/60">
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted block">
            SIH Demo Sandbox One-Click Credentials
          </span>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickDemoFill('demo_user', 'citizen')}
              className="p-2 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left text-xs transition-colors"
            >
              <span className="font-bold text-text block">demo_user</span>
              <span className="text-[10px] text-text-muted">Role: Landowner (/app)</span>
            </button>

            <button
              onClick={() => handleQuickDemoFill('demo_admin', 'admin')}
              className="p-2 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left text-xs transition-colors"
            >
              <span className="font-bold text-text block">demo_admin</span>
              <span className="text-[10px] text-text-muted">Role: Admin (/admin)</span>
            </button>

            <button
              onClick={() => handleQuickDemoFill('demo_officer', 'officer')}
              className="p-2 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left text-xs transition-colors"
            >
              <span className="font-bold text-text block">demo_officer</span>
              <span className="text-[10px] text-text-muted">Role: SDM (/admin)</span>
            </button>

            <button
              onClick={() => handleQuickDemoFill('demo_surveyor', 'field_surveyor')}
              className="p-2 rounded-[var(--radius-sm)] bg-surface border border-border hover:border-accent text-left text-xs transition-colors"
            >
              <span className="font-bold text-text block">demo_surveyor</span>
              <span className="text-[10px] text-text-muted">Role: Rover (/admin)</span>
            </button>
          </div>
        </div>

        <p className="text-[11px] text-center text-text-muted">
          ⓘ Notice: Unauthorised access to government land records is prohibited under IT Act 2000. All activities are logged.
        </p>
      </div>
    </div>
  );
};
