import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { OPPORTUNITY_FIELDS, OPPORTUNITY_SECTIONS } from '@/config/opportunityFields';
import { FieldConfig } from '@/types/opportunity';
import { 
  Settings,
  Plus,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Save,
  RotateCcw,
  Filter
} from 'lucide-react';

interface CustomField extends FieldConfig {
  id: string;
  isCustom: true;
}

interface FieldPreferences {
  hiddenFields: string[];
  customLabels: Record<string, string>;
  customFields: CustomField[];
  summaryFields: string[];
}

// Get L0 fields (summary fields) as default
const getDefaultSummaryFields = () => {
  return OPPORTUNITY_FIELDS
    .filter(field => field.visibilityLevel === 'L0')
    .map(field => field.name);
};

const DEFAULT_PREFERENCES: FieldPreferences = {
  hiddenFields: [],
  customLabels: {},
  customFields: [],
  summaryFields: getDefaultSummaryFields()
};

export const FieldManagement = () => {
  const { toast } = useToast();
  const [preferences, setPreferences] = useState<FieldPreferences>(DEFAULT_PREFERENCES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [isAddingField, setIsAddingField] = useState(false);
  const [newField, setNewField] = useState({
    name: '',
    label: '',
    type: 'text' as const,
    section: OPPORTUNITY_SECTIONS.GENERAL,
    visibilityLevel: 'L1' as const,
    required: false,
    isCustom: true as const,
    id: '',
    stage: 'New' as const
  });

  // Load preferences from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('fieldPreferences');
    if (stored) {
      try {
        setPreferences(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse field preferences:', error);
      }
    }
  }, []);

  // Save preferences to localStorage
  const savePreferences = (newPrefs: FieldPreferences) => {
    setPreferences(newPrefs);
    localStorage.setItem('fieldPreferences', JSON.stringify(newPrefs));
    toast({
      title: "Settings Saved",
      description: "Your field preferences have been saved.",
    });
  };

  // Toggle field visibility
  const toggleFieldVisibility = (fieldName: string) => {
    const newPrefs = { ...preferences };
    if (newPrefs.hiddenFields.includes(fieldName)) {
      newPrefs.hiddenFields = newPrefs.hiddenFields.filter(f => f !== fieldName);
    } else {
      newPrefs.hiddenFields.push(fieldName);
    }
    savePreferences(newPrefs);
  };

  // Update custom label
  const updateCustomLabel = (fieldName: string, newLabel: string) => {
    const newPrefs = { 
      ...preferences, 
      customLabels: { 
        ...preferences.customLabels, 
        [fieldName]: newLabel 
      } 
    };
    savePreferences(newPrefs);
  };

  // Add custom field
  const addCustomField = () => {
    if (!newField.name || !newField.label) {
      toast({
        title: "Error",
        description: "Please provide both field name and label.",
        variant: "destructive"
      });
      return;
    }

    const customField: CustomField = {
      ...newField as CustomField,
      id: `custom_${Date.now()}`,
      stage: 'New'
    };

    const newPrefs = {
      ...preferences,
      customFields: [...preferences.customFields, customField]
    };

    savePreferences(newPrefs);
    setNewField({
      name: '',
      label: '',
      type: 'text' as const,
      section: OPPORTUNITY_SECTIONS.GENERAL,
      visibilityLevel: 'L1' as const,
      required: false,
      isCustom: true as const,
      id: '',
      stage: 'New' as const
    });
    setIsAddingField(false);
  };

  // Delete custom field
  const deleteCustomField = (fieldId: string) => {
    const newPrefs = {
      ...preferences,
      customFields: preferences.customFields.filter(f => f.id !== fieldId)
    };
    savePreferences(newPrefs);
  };

  // Toggle summary field inclusion
  const toggleSummaryField = (fieldName: string) => {
    const newPrefs = { ...preferences };
    if (newPrefs.summaryFields.includes(fieldName)) {
      newPrefs.summaryFields = newPrefs.summaryFields.filter(f => f !== fieldName);
    } else {
      newPrefs.summaryFields.push(fieldName);
    }
    savePreferences(newPrefs);
  };

  // Reset all preferences
  const resetPreferences = () => {
    savePreferences(DEFAULT_PREFERENCES);
    toast({
      title: "Settings Reset",
      description: "All field preferences have been reset to defaults.",
    });
  };

  // Get all fields (system + custom)
  const allFields = [...OPPORTUNITY_FIELDS, ...preferences.customFields];

  // Filter fields based on search and section
  const filteredFields = allFields.filter(field => {
    const matchesSearch = field.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         field.label.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSection = selectedSection === 'all' || field.section === selectedSection;
    return matchesSearch && matchesSection;
  });

  // Group fields by section
  const fieldsBySection = filteredFields.reduce((acc, field) => {
    if (!acc[field.section]) {
      acc[field.section] = [];
    }
    acc[field.section].push(field);
    return acc;
  }, {} as Record<string, (FieldConfig | CustomField)[]>);

  const getFieldTypeColor = (type: string) => {
    const colors = {
      text: 'bg-blue-100 text-blue-800',
      number: 'bg-green-100 text-green-800',
      currency: 'bg-yellow-100 text-yellow-800',
      date: 'bg-purple-100 text-purple-800',
      select: 'bg-orange-100 text-orange-800',
      boolean: 'bg-gray-100 text-gray-800',
      richtext: 'bg-pink-100 text-pink-800',
      geography: 'bg-indigo-100 text-indigo-800',
      range: 'bg-red-100 text-red-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getVisibilityColor = (level: string) => {
    const colors = {
      L0: 'bg-green-100 text-green-800',
      L1: 'bg-yellow-100 text-yellow-800',
      L2: 'bg-red-100 text-red-800'
    };
    return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Field Management</h2>
          <p className="text-muted-foreground">Customize which fields are visible and manage custom fields</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={isAddingField} onOpenChange={setIsAddingField}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Custom Field
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Custom Field</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fieldName">Field Name</Label>
                  <Input
                    id="fieldName"
                    value={newField.name}
                    onChange={(e) => setNewField({...newField, name: e.target.value})}
                    placeholder="e.g., customMetric"
                  />
                </div>
                <div>
                  <Label htmlFor="fieldLabel">Field Label</Label>
                  <Input
                    id="fieldLabel"
                    value={newField.label}
                    onChange={(e) => setNewField({...newField, label: e.target.value})}
                    placeholder="e.g., Custom Metric"
                  />
                </div>
                <div>
                  <Label htmlFor="fieldType">Field Type</Label>
                  <Select 
                    value={newField.type} 
                    onValueChange={(value: any) => setNewField({...newField, type: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                      <SelectItem value="currency">Currency</SelectItem>
                      <SelectItem value="date">Date</SelectItem>
                      <SelectItem value="select">Select</SelectItem>
                      <SelectItem value="boolean">Boolean</SelectItem>
                      <SelectItem value="richtext">Rich Text</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="fieldSection">Section</Label>
                  <Select 
                    value={newField.section} 
                    onValueChange={(value) => setNewField({...newField, section: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(OPPORTUNITY_SECTIONS).map(section => (
                        <SelectItem key={section} value={section}>{section}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="fieldVisibility">Visibility Level</Label>
                  <Select 
                    value={newField.visibilityLevel} 
                    onValueChange={(value) => setNewField({...newField, visibilityLevel: value as any})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="L0">Summary (L0)</SelectItem>
                      <SelectItem value="L1">Details (L1)</SelectItem>
                      <SelectItem value="L2">All Fields (L2)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="fieldRequired"
                    checked={newField.required}
                    onCheckedChange={(checked) => setNewField({...newField, required: checked})}
                  />
                  <Label htmlFor="fieldRequired">Required Field</Label>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddingField(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addCustomField}>
                    Add Field
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline" onClick={resetPreferences}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset All
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{allFields.length}</div>
            <div className="text-sm text-muted-foreground">Total Fields</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{OPPORTUNITY_FIELDS.length}</div>
            <div className="text-sm text-muted-foreground">System Fields</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{preferences.customFields.length}</div>
            <div className="text-sm text-muted-foreground">Custom Fields</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold">{preferences.hiddenFields.length}</div>
            <div className="text-sm text-muted-foreground">Hidden Fields</div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Fields Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Opportunity Summary Fields</CardTitle>
          <p className="text-sm text-muted-foreground">
            Select which fields should appear in the opportunity summary view
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {allFields.map((field) => {
              const isInSummary = preferences.summaryFields.includes(field.name);
              const customLabel = preferences.customLabels[field.name];
              const isCustom = 'isCustom' in field && field.isCustom;
              
              return (
                <div key={field.name} className="flex items-center space-x-2 p-2 border rounded">
                  <Checkbox
                    id={`summary-${field.name}`}
                    checked={isInSummary}
                    onCheckedChange={() => toggleSummaryField(field.name)}
                  />
                  <div className="flex-1 min-w-0">
                    <Label 
                      htmlFor={`summary-${field.name}`}
                      className="text-sm cursor-pointer truncate block"
                    >
                      {customLabel || field.label}
                    </Label>
                    <div className="flex items-center space-x-1 mt-1">
                      {isCustom && (
                        <Badge variant="outline" className="text-xs">Custom</Badge>
                      )}
                      <Badge className={`text-xs ${getFieldTypeColor(field.type)}`}>
                        {field.type}
                      </Badge>
                      <Badge className={`text-xs ${getVisibilityColor(field.visibilityLevel)}`}>
                        {field.visibilityLevel}
                      </Badge>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>{preferences.summaryFields.length}</strong> fields selected for summary view
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Search fields..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <div>
              <Select value={selectedSection} onValueChange={setSelectedSection}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  {Object.values(OPPORTUNITY_SECTIONS).map(section => (
                    <SelectItem key={section} value={section}>{section}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fields List */}
      <Card>
        <CardHeader>
          <CardTitle>Field Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="w-full">
            {Object.entries(fieldsBySection).map(([section, fields]) => (
              <AccordionItem key={section} value={section}>
                <AccordionTrigger>
                  <div className="flex items-center space-x-2">
                    <span>{section}</span>
                    <Badge variant="secondary">{fields.length} fields</Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3">
                    {fields.map((field) => {
                      const isHidden = preferences.hiddenFields.includes(field.name);
                      const customLabel = preferences.customLabels[field.name];
                      const isCustom = 'isCustom' in field && field.isCustom;

                      return (
                        <div 
                          key={field.name} 
                          className={`p-4 border rounded-lg ${isHidden ? 'opacity-50 bg-muted/50' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-medium">{customLabel || field.label}</h4>
                                {isCustom && (
                                  <Badge variant="outline" className="text-xs">Custom</Badge>
                                )}
                                <Badge className={`text-xs ${getFieldTypeColor(field.type)}`}>
                                  {field.type}
                                </Badge>
                                <Badge className={`text-xs ${getVisibilityColor(field.visibilityLevel)}`}>
                                  {field.visibilityLevel}
                                </Badge>
                                {field.required && (
                                  <Badge variant="destructive" className="text-xs">Required</Badge>
                                )}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Field name: <code className="bg-muted px-1 rounded">{field.name}</code>
                                {field.tooltip && <span className="ml-2">• {field.tooltip}</span>}
                              </div>
                              
                              {/* Custom Label Input */}
                              <div className="mt-2 flex items-center space-x-2">
                                <Label className="text-xs">Custom Label:</Label>
                                <Input
                                  value={customLabel || field.label}
                                  onChange={(e) => updateCustomLabel(field.name, e.target.value)}
                                  className="h-8 text-xs max-w-xs"
                                  placeholder={field.label}
                                />
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleFieldVisibility(field.name)}
                                className="h-8 w-8 p-0"
                              >
                                {isHidden ? (
                                  <EyeOff className="h-4 w-4" />
                                ) : (
                                  <Eye className="h-4 w-4" />
                                )}
                              </Button>
                              
                              {isCustom && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteCustomField((field as CustomField).id)}
                                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
};