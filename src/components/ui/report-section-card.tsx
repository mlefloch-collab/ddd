import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit3 } from 'lucide-react';

interface EditableSection {
  label: string;
  content: string;
  onEdit?: () => void;
}

interface ReportSectionCardProps {
  title: string;
  children: React.ReactNode;
  badge?: string;
  className?: string;
  onEdit?: () => void;
  insights?: string;
  onInsightsEdit?: () => void;
  sentiment?: 'positive' | 'neutral' | 'negative';
  editableSections?: EditableSection[];
}

export const ReportSectionCard: React.FC<ReportSectionCardProps> = ({
  title,
  children,
  badge,
  className = "",
  onEdit,
  insights,
  onInsightsEdit,
  sentiment,
  editableSections
}) => {
  const SentimentBadge: React.FC<{ sentiment: 'positive' | 'neutral' | 'negative' }> = ({ sentiment }) => {
    const map = {
      positive: { label: 'Positive', dot: 'bg-green-500', text: 'text-green-700', border: 'border-green-200' },
      neutral: { label: 'Neutral', dot: 'bg-slate-400', text: 'text-slate-700', border: 'border-slate-200' },
      negative: { label: 'Negative', dot: 'bg-red-500', text: 'text-red-700', border: 'border-red-200' },
    } as const;
    const m = map[sentiment];
    return (
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs border transform -translate-x-[3px] ${m.border} ${m.text}`}>
        <span className={`h-2 w-2 rounded-full ${m.dot}`} />
        {m.label}
      </span>
    );
  };
  return (
    <Card className={`group hover:shadow-md transition-all ${className}`}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            {badge && <Badge variant="outline" className="text-xs">{badge}</Badge>}
            {onEdit && (
              <button
                onClick={(e) => {
                  console.log('Report section card edit button clicked');
                  console.log('onEdit function:', onEdit);
                  e.stopPropagation();
                  if (onEdit) {
                    onEdit();
                  } else {
                    console.log('No onEdit function provided');
                  }
                }}
                className="opacity-100 hover:opacity-100 transition-opacity p-2 hover:bg-blue-50 rounded border border-blue-200 bg-blue-50"
                aria-label={`Edit ${title}`}
                title={`Edit ${title}`}
              >
                <Edit3 className="h-4 w-4 text-blue-600" />
              </button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {children}
        
        {/* Editable Sections */}
        {editableSections && editableSections.map((section, index) => (
          <div key={index} className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-pointer relative group" onClick={section.onEdit} title={`Click to edit ${section.label}`}>
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">{section.label}</div>
              {section.onEdit && (
                <button
                  onClick={(e) => { e.stopPropagation(); section.onEdit!(); }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded"
                  aria-label={`Edit ${section.label}`}
                >
                  <Edit3 className="h-3 w-3 text-blue-600" />
                </button>
              )}
            </div>
            <p className="text-sm text-gray-700">{section.content || `Add ${section.label.toLowerCase()}...`}</p>
          </div>
        ))}

        {/* Insights & Recommendations */}
        {insights && (
          <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer relative group" onClick={onInsightsEdit} title="Click to edit Insights & Recommendations">
            <div className="flex items-center justify-between mb-1">
              <div className="text-sm font-medium">Insights & Recommendations</div>
              {sentiment && <SentimentBadge sentiment={sentiment} />}
            </div>
            {onInsightsEdit && (
              <button
                onClick={(e) => { e.stopPropagation(); onInsightsEdit(); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-blue-50 rounded absolute top-2 right-2"
                aria-label="Edit Insights & Recommendations"
              >
                <Edit3 className="h-3 w-3 text-blue-600" />
              </button>
            )}
            <p className="text-sm text-slate-700 whitespace-pre-wrap">{insights || 'Add insights and recommendations...'}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};