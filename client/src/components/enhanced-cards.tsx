import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ReactNode } from "react";

interface PremiumCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: 'default' | 'premium' | 'executive' | 'warning' | 'success';
  badge?: {
    text: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  };
  className?: string;
}

export function PremiumCard({ 
  title, 
  subtitle, 
  children, 
  icon, 
  variant = 'default',
  badge,
  className = "" 
}: PremiumCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'premium':
        return 'border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-premium';
      case 'executive':
        return 'border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 shadow-elevated';
      case 'warning':
        return 'border-2 border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50';
      case 'success':
        return 'border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50';
      default:
        return 'card-premium';
    }
  };

  return (
    <Card className={`${getVariantStyles()} ${className}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            {icon && (
              <div className="p-2 bg-white rounded-lg shadow-sm">
                {icon}
              </div>
            )}
            <div>
              <CardTitle className="text-lg font-semibold text-navy-deep">
                {title}
              </CardTitle>
              {subtitle && (
                <p className="text-sm text-slate-text mt-1">{subtitle}</p>
              )}
            </div>
          </div>
          {badge && (
            <Badge variant={badge.variant} className="font-medium">
              {badge.text}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}

interface MetricDisplayProps {
  value: string | number;
  label: string;
  change?: string;
  trend?: 'up' | 'down' | 'stable';
  icon?: ReactNode;
  color?: 'blue' | 'green' | 'purple' | 'amber' | 'red';
}

export function MetricDisplay({ 
  value, 
  label, 
  change, 
  trend = 'stable', 
  icon,
  color = 'blue' 
}: MetricDisplayProps) {
  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'purple':
        return 'bg-purple-50 border-purple-200 text-purple-800';
      case 'amber':
        return 'bg-amber-50 border-amber-200 text-amber-800';
      case 'red':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className={`metric-card border-2 ${getColorClasses()}`}>
      {icon && (
        <div className="flex justify-center mb-2">
          {icon}
        </div>
      )}
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-sm font-medium mb-1">{label}</div>
      {change && (
        <div className={`text-xs font-medium ${getTrendColor()}`}>
          {change}
        </div>
      )}
    </div>
  );
}

interface StatusIndicatorProps {
  status: 'success' | 'warning' | 'danger' | 'info';
  text: string;
  pulse?: boolean;
}

export function StatusIndicator({ status, text, pulse = false }: StatusIndicatorProps) {
  const getStatusClasses = () => {
    switch (status) {
      case 'success':
        return 'status-success';
      case 'warning':
        return 'status-warning';
      case 'danger':
        return 'status-danger';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  return (
    <div className={`inline-flex items-center ${getStatusClasses()}`}>
      {pulse && <div className="pulse-indicator mr-2" />}
      {text}
    </div>
  );
}

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: 'blue' | 'green' | 'purple' | 'amber' | 'red';
  showValue?: boolean;
}

export function ProgressBar({ 
  value, 
  max = 100, 
  label, 
  color = 'blue',
  showValue = true 
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const getColorClass = () => {
    switch (color) {
      case 'green':
        return 'bg-green-500';
      case 'purple':
        return 'bg-purple-500';
      case 'amber':
        return 'bg-amber-500';
      case 'red':
        return 'bg-red-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between text-sm">
          <span className="font-medium text-charcoal">{label}</span>
          {showValue && <span className="text-slate-text">{value}{max === 100 ? '%' : `/${max}`}</span>}
        </div>
      )}
      <div className="progress-bar">
        <div 
          className={`progress-fill ${getColorClass()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}