import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ReportMetricCard } from '@/components/ui/report-metric-card';
import { Button } from '@/components/ui/button';
import { Edit3, Trash2 } from 'lucide-react';

interface SectionField {
  id: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'multiselect' | 'date' | 'currency';
  label: string;
  options?: string[];
  placeholder?: string;
}

interface SectionLayout {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  fields: SectionField[];
  template: 'single-column' | 'two-column' | 'grid' | 'metrics' | 'chart' | 'table';
}

interface CustomSection {
  id: string;
  title: string;
  layout: SectionLayout;
  data: Record<string, any>;
}

interface CustomSectionRendererProps {
  section: CustomSection;
  onEdit: (section: CustomSection) => void;
  onDelete: (sectionId: string) => void;
}

export const CustomSectionRenderer: React.FC<CustomSectionRendererProps> = ({
  section,
  onEdit,
  onDelete
}) => {
  const { title, layout, data } = section;

  const renderSingleColumn = () => (
    <div className="space-y-4">
      {data.subtitle && (
        <p className="text-lg font-medium text-gray-800">{data.subtitle}</p>
      )}
      {data.content && (
        <div className="prose prose-sm max-w-none">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data.content}</p>
        </div>
      )}
    </div>
  );

  const renderTwoColumn = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {layout.id === 'risk-assessment' ? (
        <>
          {[1, 2].map((num) => {
            const risk = data[`risk${num}`];
            const severity = data[`risk${num}_severity`];
            const mitigation = data[`risk${num}_mitigation`];
            
            if (!risk) return null;
            
            return (
              <div key={num} className="space-y-3">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-gray-900">{risk}</h4>
                  {severity && (
                    <Badge 
                      variant={severity === 'Critical' ? 'destructive' : severity === 'High' ? 'destructive' : severity === 'Medium' ? 'default' : 'secondary'}
                    >
                      {severity}
                    </Badge>
                  )}
                </div>
                {mitigation && (
                  <p className="text-sm text-gray-600">{mitigation}</p>
                )}
              </div>
            );
          })}
        </>
      ) : (
        <div className="lg:col-span-2">
          <p className="text-gray-600">Two-column layout content</p>
        </div>
      )}
    </div>
  );

  const renderGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {layout.id === 'team-overview' ? (
        <>
          {[1, 2].map((num) => {
            const name = data[`person${num}_name`];
            const role = data[`person${num}_role`];
            const bio = data[`person${num}_bio`];
            
            if (!name) return null;
            
            return (
              <div key={num} className="space-y-2">
                <div>
                  <h4 className="font-medium text-gray-900">{name}</h4>
                  {role && <p className="text-sm text-primary font-medium">{role}</p>}
                </div>
                {bio && (
                  <p className="text-sm text-gray-600 leading-relaxed">{bio}</p>
                )}
              </div>
            );
          })}
        </>
      ) : (
        <div className="md:col-span-2">
          <p className="text-gray-600">Grid layout content</p>
        </div>
      )}
    </div>
  );

  const renderMetrics = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((num) => {
        const label = data[`metric${num}_label`];
        const value = data[`metric${num}_value`];
        
        if (!label || !value) return null;
        
        return (
          <ReportMetricCard
            key={num}
            title={label}
            value={value}
            onClick={() => {}}
          />
        );
      })}
    </div>
  );

  const renderTable = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-50">
            {[1, 2, 3].map((num) => {
              const header = data[`header${num}`];
              if (!header) return null;
              
              return (
                <th key={num} className="border border-gray-200 px-4 py-2 text-left font-medium text-gray-900">
                  {header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {[1, 2].map((rowNum) => {
            const hasData = [1, 2, 3].some(colNum => data[`row${rowNum}_col${colNum}`]);
            if (!hasData) return null;
            
            return (
              <tr key={rowNum}>
                {[1, 2, 3].map((colNum) => {
                  const cellData = data[`row${rowNum}_col${colNum}`];
                  return (
                    <td key={colNum} className="border border-gray-200 px-4 py-2 text-gray-700">
                      {cellData || '—'}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderDocumentLinks = () => (
    <div className="space-y-4">
      {[1, 2, 3].map((num) => {
        const name = data[`doc${num}_name`];
        const description = data[`doc${num}_description`];
        
        if (!name) return null;
        
        return (
          <div key={num} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-primary/10 rounded">
              <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{name}</h4>
              {description && (
                <p className="text-sm text-gray-600 mt-1">{description}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderContent = () => {
    switch (layout.template) {
      case 'single-column':
        return layout.id === 'document-links' ? renderDocumentLinks() : renderSingleColumn();
      case 'two-column':
        return renderTwoColumn();
      case 'grid':
        return renderGrid();
      case 'metrics':
        return renderMetrics();
      case 'table':
        return renderTable();
      default:
        return <p className="text-gray-600">Content rendering not implemented for this layout.</p>;
    }
  };

  return (
    <Card className="relative group">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="p-1 bg-primary/10 rounded">
              {layout.icon}
            </div>
            {title}
          </CardTitle>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(section)}
              className="h-8 w-8 p-0"
            >
              <Edit3 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(section.id)}
              className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
};