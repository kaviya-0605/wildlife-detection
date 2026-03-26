import { AlertSeverity } from '../utils/types';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface StatusIndicatorProps {
  severity: AlertSeverity;
  size?: 'sm' | 'md' | 'lg';
}

const severityConfig = {
  safe: {
    color: 'text-green-500',
    bg: 'bg-green-500/20',
    border: 'border-green-500/30',
    label: 'SAFE',
    icon: CheckCircle,
  },
  warning: {
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/30',
    label: 'WARNING',
    icon: AlertTriangle,
  },
  danger: {
    color: 'text-red-500',
    bg: 'bg-red-500/20',
    border: 'border-red-500/30',
    label: 'DANGER',
    icon: XCircle,
  },
};

const sizeConfig = {
  sm: 'text-xs px-2 py-1',
  md: 'text-sm px-3 py-1.5',
  lg: 'text-base px-4 py-2',
};

export default function StatusIndicator({ severity, size = 'md' }: StatusIndicatorProps) {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <div
      className={`
        inline-flex items-center gap-2 rounded-lg border
        ${config.bg} ${config.border} ${sizeConfig[size]}
        ${severity === 'danger' ? 'animate-pulse' : ''}
      `}
    >
      <Icon className={`w-4 h-4 ${config.color}`} />
      <span className={`font-bold ${config.color}`}>{config.label}</span>
    </div>
  );
}
