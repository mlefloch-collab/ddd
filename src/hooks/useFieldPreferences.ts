import { useState, useEffect } from 'react';
import { OPPORTUNITY_FIELDS } from '@/config/opportunityFields';
import { FieldConfig } from '@/types/opportunity';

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

export const useFieldPreferences = () => {
  const [preferences, setPreferences] = useState<FieldPreferences>(DEFAULT_PREFERENCES);

  // Load preferences from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('fieldPreferences');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Ensure all required arrays are defined
        setPreferences({
          hiddenFields: parsed.hiddenFields || [],
          customLabels: parsed.customLabels || {},
          customFields: parsed.customFields || [],
          summaryFields: parsed.summaryFields || getDefaultSummaryFields()
        });
      } catch (error) {
        console.error('Failed to parse field preferences:', error);
      }
    }
  }, []);

  // Get filtered fields for forms
  const getVisibleFields = (visibilityLevel: 'L0' | 'L1' | 'L2') => {
    const allFields = [...OPPORTUNITY_FIELDS, ...preferences.customFields];
    
    return allFields.filter(field => {
      // Check if field is hidden by user
      if (preferences.hiddenFields.includes(field.name)) {
        return false;
      }
      
      // Check visibility level
      const levels = ['L0', 'L1', 'L2'];
      const currentIndex = levels.indexOf(visibilityLevel);
      const fieldIndex = levels.indexOf(field.visibilityLevel);
      
      return fieldIndex <= currentIndex;
    });
  };

  // Get custom label for a field
  const getFieldLabel = (fieldName: string) => {
    const field = [...OPPORTUNITY_FIELDS, ...preferences.customFields].find(f => f.name === fieldName);
    return preferences.customLabels[fieldName] || field?.label || fieldName;
  };

  // Check if field is hidden
  const isFieldHidden = (fieldName: string) => {
    return preferences.hiddenFields.includes(fieldName);
  };

  // Get summary fields
  const getSummaryFields = () => {
    const allFields = [...OPPORTUNITY_FIELDS, ...preferences.customFields];
    return allFields.filter(field => 
      preferences.summaryFields.includes(field.name) && 
      !preferences.hiddenFields.includes(field.name)
    );
  };

  // Get all fields including custom ones
  const getAllFields = () => {
    return [...OPPORTUNITY_FIELDS, ...preferences.customFields];
  };

  return {
    preferences,
    getVisibleFields,
    getFieldLabel,
    isFieldHidden,
    getAllFields,
    getSummaryFields
  };
};