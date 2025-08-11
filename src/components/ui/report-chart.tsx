import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ReportChartProps {
  title: string;
  data?: any;
  type?: 'bar' | 'pie' | 'line';
  className?: string;
}

export const ReportChart: React.FC<ReportChartProps> = ({ 
  title, 
  data, 
  type = 'bar',
  className = ""
}) => {
  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="w-3 bg-blue-600 rounded-sm"
                  style={{ height: `${Math.random() * 40 + 20}px` }}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Interactive Chart</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};