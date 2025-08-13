import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3 } from 'lucide-react';

interface ReportMetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  badge?: string;
  className?: string;
  onClick?: () => void;
  isRange?: boolean;
}

export const ReportMetricCard: React.FC<ReportMetricCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  badge,
  className = "",
  onClick,
  isRange = false
}) => {
  return (
    <Card 
      className={`group cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-muted/20 ${className}`}
      onClick={onClick}
      title={onClick ? `Click to edit ${title}` : undefined}
    >
      <CardContent className="p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">{title}</p>
              {isRange && (
                <BarChart3 className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
            {badge && <Badge variant="secondary" className="text-xs">{badge}</Badge>}
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{value}</p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {onClick && (
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-xs text-primary font-medium">Click to edit</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};