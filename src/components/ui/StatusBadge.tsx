import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { BadgeCheck, Sparkles, AlertTriangle, ShieldAlert, Clock, Info } from 'lucide-react';
import { ParcelStatus } from '../../types';
import { useTranslation } from 'react-i18next';

export interface StatusBadgeProps {
  status: ParcelStatus | string;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
  className,
}) => {
  const { t } = useTranslation();

  const getStatusConfig = (s: string) => {
    switch (s) {
      case 'verified':
        return {
          label: t('status.verified', 'Verified'),
          icon: <BadgeCheck className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-ok-soft text-ok border-ok/20',
        };
      case 'auto_matched':
        return {
          label: t('status.auto_matched', 'Auto-matched'),
          icon: <Sparkles className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-info-soft text-info border-info/20',
        };
      case 'needs_review':
        return {
          label: t('status.needs_review', 'Needs review'),
          icon: <AlertTriangle className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-warn-soft text-warn border-warn/20',
        };
      case 'conflict':
        return {
          label: t('status.conflict', 'Conflict'),
          icon: <ShieldAlert className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-danger-soft text-danger border-danger/20',
        };
      case 'pending':
      case 'submitted':
        return {
          label: t('status.pending', 'Pending'),
          icon: <Clock className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-surface-2 text-text-muted border-border',
        };
      case 'under_review':
        return {
          label: t('status.under_review', 'Under Review'),
          icon: <Clock className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-info-soft text-info border-info/20',
        };
      case 'field_verification':
        return {
          label: t('status.field_verification', 'Field Verification'),
          icon: <AlertTriangle className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-warn-soft text-warn border-warn/20',
        };
      case 'resolved':
      case 'approved':
        return {
          label: t('status.resolved', 'Resolved'),
          icon: <BadgeCheck className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-ok-soft text-ok border-ok/20',
        };
      case 'rejected':
        return {
          label: t('status.rejected', 'Rejected'),
          icon: <ShieldAlert className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-danger-soft text-danger border-danger/20',
        };
      case 'escalated':
        return {
          label: t('status.escalated', 'Escalated'),
          icon: <AlertTriangle className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-warn-soft text-warn border-warn/20',
        };
      default:
        return {
          label: s,
          icon: <Info className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />,
          classes: 'bg-surface-2 text-text-muted border-border',
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center gap-1.5 font-medium border rounded-[var(--radius-sm)] transition-colors',
          size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
          config.classes,
          className
        )
      )}
    >
      {showIcon && <span className="shrink-0">{config.icon}</span>}
      <span>{config.label}</span>
    </span>
  );
};
