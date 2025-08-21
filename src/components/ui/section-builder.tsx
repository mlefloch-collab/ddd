import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, LayoutGrid, AlignLeft, BarChart3, Table, Image, FileText, Users, Target } from 'lucide-react';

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

interface SectionBuilderProps {
  onAddSection: (section: CustomSection) => void;
  existingSections: CustomSection[];
}

const SECTION_LAYOUTS: SectionLayout[] = [
  {
    id: 'text-content',
    name: 'Text Content',
    description: 'Single or multi-column text content with rich formatting',
    icon: <AlignLeft className="h-5 w-5" />,
    template: 'single-column',
    fields: [
      { id: 'title', type: 'text', label: 'Section Title', placeholder: 'Enter section title' },
      { id: 'content', type: 'textarea', label: 'Content', placeholder: 'Enter your content here...' },
      { id: 'subtitle', type: 'text', label: 'Subtitle (Optional)', placeholder: 'Enter subtitle' }
    ]
  },
  {
    id: 'metrics-grid',
    name: 'Metrics Grid',
    description: 'Display key metrics in an organized grid layout',
    icon: <LayoutGrid className="h-5 w-5" />,
    template: 'metrics',
    fields: [
      { id: 'title', type: 'text', label: 'Section Title', placeholder: 'Key Metrics' },
      { id: 'metric1_label', type: 'text', label: 'Metric 1 Label', placeholder: 'Revenue' },
      { id: 'metric1_value', type: 'text', label: 'Metric 1 Value', placeholder: '$10M' },
      { id: 'metric2_label', type: 'text', label: 'Metric 2 Label', placeholder: 'Growth Rate' },
      { id: 'metric2_value', type: 'text', label: 'Metric 2 Value', placeholder: '25%' },
      { id: 'metric3_label', type: 'text', label: 'Metric 3 Label', placeholder: 'Market Share' },
      { id: 'metric3_value', type: 'text', label: 'Metric 3 Value', placeholder: '15%' },
      { id: 'metric4_label', type: 'text', label: 'Metric 4 Label', placeholder: 'Employees' },
      { id: 'metric4_value', type: 'text', label: 'Metric 4 Value', placeholder: '120' }
    ]
  },
  {
    id: 'comparison-table',
    name: 'Comparison Table',
    description: 'Compare multiple items or scenarios in a structured table',
    icon: <Table className="h-5 w-5" />,
    template: 'table',
    fields: [
      { id: 'title', type: 'text', label: 'Table Title', placeholder: 'Comparison Analysis' },
      { id: 'header1', type: 'text', label: 'Column 1 Header', placeholder: 'Criteria' },
      { id: 'header2', type: 'text', label: 'Column 2 Header', placeholder: 'Current' },
      { id: 'header3', type: 'text', label: 'Column 3 Header', placeholder: 'Target' },
      { id: 'row1_col1', type: 'text', label: 'Row 1, Col 1', placeholder: 'ROI' },
      { id: 'row1_col2', type: 'text', label: 'Row 1, Col 2', placeholder: '12%' },
      { id: 'row1_col3', type: 'text', label: 'Row 1, Col 3', placeholder: '18%' },
      { id: 'row2_col1', type: 'text', label: 'Row 2, Col 1', placeholder: 'Growth' },
      { id: 'row2_col2', type: 'text', label: 'Row 2, Col 2', placeholder: '15%' },
      { id: 'row2_col3', type: 'text', label: 'Row 2, Col 3', placeholder: '25%' }
    ]
  },
  {
    id: 'team-overview',
    name: 'Team Overview',
    description: 'Showcase team members, roles, and expertise',
    icon: <Users className="h-5 w-5" />,
    template: 'grid',
    fields: [
      { id: 'title', type: 'text', label: 'Section Title', placeholder: 'Management Team' },
      { id: 'person1_name', type: 'text', label: 'Person 1 Name', placeholder: 'John Doe' },
      { id: 'person1_role', type: 'text', label: 'Person 1 Role', placeholder: 'CEO' },
      { id: 'person1_bio', type: 'textarea', label: 'Person 1 Bio', placeholder: 'Brief biography...' },
      { id: 'person2_name', type: 'text', label: 'Person 2 Name', placeholder: 'Jane Smith' },
      { id: 'person2_role', type: 'text', label: 'Person 2 Role', placeholder: 'CTO' },
      { id: 'person2_bio', type: 'textarea', label: 'Person 2 Bio', placeholder: 'Brief biography...' }
    ]
  },
  {
    id: 'risk-assessment',
    name: 'Risk Assessment',
    description: 'Structured risk analysis with severity and mitigation',
    icon: <Target className="h-5 w-5" />,
    template: 'two-column',
    fields: [
      { id: 'title', type: 'text', label: 'Section Title', placeholder: 'Risk Analysis' },
      { id: 'risk1', type: 'text', label: 'Risk 1', placeholder: 'Market Risk' },
      { id: 'risk1_severity', type: 'select', label: 'Risk 1 Severity', options: ['Low', 'Medium', 'High', 'Critical'] },
      { id: 'risk1_mitigation', type: 'textarea', label: 'Risk 1 Mitigation', placeholder: 'Mitigation strategy...' },
      { id: 'risk2', type: 'text', label: 'Risk 2', placeholder: 'Operational Risk' },
      { id: 'risk2_severity', type: 'select', label: 'Risk 2 Severity', options: ['Low', 'Medium', 'High', 'Critical'] },
      { id: 'risk2_mitigation', type: 'textarea', label: 'Risk 2 Mitigation', placeholder: 'Mitigation strategy...' }
    ]
  },
  {
    id: 'document-links',
    name: 'Document Links',
    description: 'Reference and link to supporting documents',
    icon: <FileText className="h-5 w-5" />,
    template: 'single-column',
    fields: [
      { id: 'title', type: 'text', label: 'Section Title', placeholder: 'Supporting Documents' },
      { id: 'doc1_name', type: 'text', label: 'Document 1 Name', placeholder: 'Financial Statements' },
      { id: 'doc1_description', type: 'text', label: 'Document 1 Description', placeholder: 'Q3 2024 Financials' },
      { id: 'doc2_name', type: 'text', label: 'Document 2 Name', placeholder: 'Due Diligence Report' },
      { id: 'doc2_description', type: 'text', label: 'Document 2 Description', placeholder: 'Comprehensive DD analysis' },
      { id: 'doc3_name', type: 'text', label: 'Document 3 Name', placeholder: 'Market Analysis' },
      { id: 'doc3_description', type: 'text', label: 'Document 3 Description', placeholder: 'Industry outlook and positioning' }
    ]
  }
];

export const SectionBuilder: React.FC<SectionBuilderProps> = ({
  onAddSection,
  existingSections
}) => {
  const [selectedLayout, setSelectedLayout] = useState<SectionLayout | null>(null);
  const [sectionData, setSectionData] = useState<Record<string, any>>({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleFieldChange = (fieldId: string, value: any) => {
    setSectionData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleCreateSection = () => {
    if (!selectedLayout) return;

    const newSection: CustomSection = {
      id: `custom-section-${Date.now()}`,
      title: sectionData.title || selectedLayout.name,
      layout: selectedLayout,
      data: sectionData
    };

    onAddSection(newSection);
    setSelectedLayout(null);
    setSectionData({});
    setIsDialogOpen(false);
  };

  const renderField = (field: SectionField) => {
    const value = sectionData[field.id] || '';

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className="min-h-[80px]"
          />
        );
      case 'select':
        return (
          <Select value={value} onValueChange={(value) => handleFieldChange(field.id, value)}>
            <SelectTrigger>
              <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      default:
        return (
          <Input
            type={field.type === 'number' ? 'number' : 'text'}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
          />
        );
    }
  };

  return (
    <Card className="border-dashed border-2 border-gray-300 hover:border-primary transition-colors">
      <CardHeader className="text-center py-8 mt-auto">
        <CardTitle className="text-gray-600 flex items-center justify-center gap-2">
          <Plus className="h-5 w-5" />
          Add New Section
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-8">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full" onClick={() => setIsDialogOpen(true)}>
              Choose Section Layout
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Section</DialogTitle>
            </DialogHeader>
            
            {!selectedLayout ? (
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Choose a layout for your new section:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SECTION_LAYOUTS.map((layout) => (
                    <Card
                      key={layout.id}
                      className="cursor-pointer hover:bg-gray-50 transition-colors border-2 hover:border-primary"
                      onClick={() => setSelectedLayout(layout)}
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            {layout.icon}
                          </div>
                          <div>
                            <h3 className="font-medium">{layout.name}</h3>
                            <p className="text-sm text-gray-600">{layout.description}</p>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {selectedLayout.icon}
                  </div>
                  <div>
                    <h3 className="font-medium">{selectedLayout.name}</h3>
                    <p className="text-sm text-gray-600">{selectedLayout.description}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedLayout(null);
                      setSectionData({});
                    }}
                  >
                    Change Layout
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedLayout.fields.map((field) => (
                    <div key={field.id} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                      <label className="block text-sm font-medium mb-2">
                        {field.label}
                      </label>
                      {renderField(field)}
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedLayout(null);
                      setSectionData({});
                      setIsDialogOpen(false);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateSection}
                    disabled={!sectionData.title}
                  >
                    Add Section
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {existingSections.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm font-medium text-gray-700 mb-2">Custom Sections Added:</p>
            <div className="flex flex-wrap gap-2">
              {existingSections.map((section) => (
                <Badge key={section.id} variant="secondary">
                  {section.title}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};