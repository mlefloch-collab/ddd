import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit3 } from 'lucide-react';

interface ReportSectionCardProps {
  title: string;
  children: React.ReactNode;
  badge?: string;
  className?: string;
  onEdit?: () => void;
}

export const ReportSectionCard: React.FC<ReportSectionCardProps> = ({
  title,
  children,
  badge,
  className = "",
  onEdit
}) => {
  return (
    <Card className={`group hover:shadow-md transition-all ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            {badge && <Badge variant="outline" className="text-xs">{badge}</Badge>}
            {onEdit && (
              <button
                onClick={onEdit}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded"
                aria-label={`Edit ${title}`}
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {children}
      </CardContent>
    </Card>
  );
};