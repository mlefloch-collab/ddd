import React from 'react';
import { useForm } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { GeographySelector } from '@/components/ui/geography-selector';
import { LiquidityTermsStructured } from '@/components/ui/liquidity-terms-structured';
import { LockupPeriodsStructured } from '@/components/ui/lockup-periods-structured';
import { TagSelector } from '@/components/ui/tag-selector';
import { ListEditor } from '@/components/ui/list-editor';
import { AssetManagerSelector } from '@/components/ui/asset-manager-selector';
import { InvestmentTargetSelector } from '@/components/ui/investment-target-selector';
import { AIService } from '@/services/aiService';
import { FieldConfig } from '@/types/opportunity';
import { cn } from '@/lib/utils';
import { Calculator, Info, FileText } from 'lucide-react';

interface FieldRendererProps {
  field: FieldConfig & { label: string };
  form: ReturnType<typeof useForm>;
  mode?: 'create' | 'edit' | 'view';
}

export const FieldRenderer: React.FC<FieldRendererProps> = ({ field, form, mode = 'edit' }) => {
  const isReadonly = mode === 'view';
  
  // Handle conditional fields
  if (field.conditionalField) {
    const dependentValue = form.watch(field.conditionalField.dependsOn);
    if (dependentValue !== field.conditionalField.showWhen) {
      return null;
    }
  }
  
  return (
    <FormField
      key={field.name}
      control={form.control}
      name={field.name}
      render={({ field: formField }) => (
        <FormItem className="space-y-2">
          <div className="flex items-center space-x-2">
            <FormLabel className="text-sm font-medium">
              {field.label}
              {field.required && !field.autoCalculated && (
                <span className="text-destructive ml-1">*</span>
              )}
            </FormLabel>
            <Badge 
              variant="outline" 
              className={cn(
                "text-xs h-4",
                field.visibilityLevel === 'L0' && "bg-green-50 text-green-700 border-green-200",
                field.visibilityLevel === 'L1' && "bg-blue-50 text-blue-700 border-blue-200",
                field.visibilityLevel === 'L2' && "bg-purple-50 text-purple-700 border-purple-200"
              )}
            >
              {field.visibilityLevel}
            </Badge>
            {field.autoCalculated && (
              <Calculator className="h-3 w-3 text-muted-foreground" />
            )}
            {field.tooltip && (
              <div className="group relative">
                <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 max-w-xs">
                  {field.tooltip}
                </div>
              </div>
            )}
          </div>
          
          {field.type === 'text' && (
            <FormControl>
              <Input
                {...formField}
                disabled={isReadonly || field.autoCalculated}
                placeholder={`Enter ${field.label.toLowerCase()}...`}
              />
            </FormControl>
          )}
          
          {field.type === 'richtext' && (
            <FormControl>
              {isReadonly ? (
                <div 
                  className="mt-2 text-sm leading-relaxed prose prose-sm max-w-none border rounded-md p-3 min-h-[100px]"
                  dangerouslySetInnerHTML={{ 
                    __html: formField.value || `<p class="text-muted-foreground">No ${field.label.toLowerCase()} provided</p>`
                  }}
                />
              ) : (
                <RichTextEditor
                  content={formField.value || ''}
                  onChange={formField.onChange}
                  placeholder={`Enter ${field.label.toLowerCase()}...`}
                  fieldName={field.name}
                  onAIPopulate={
                    field.aiPopulate
                      ? async () => {
                          const aiContent = await AIService.populateField({
                            fieldName: field.name as string,
                            opportunityData: form.getValues(),
                          });
                          return aiContent;
                        }
                      : undefined
                  }
                  disabled={isReadonly}
                  className={cn(
                    field.fullWidth && 'col-span-full'
                  )}
                />
              )}
            </FormControl>
          )}

          {field.type === 'textarea' && (
            <FormControl>
              <Textarea
                {...formField}
                disabled={isReadonly}
                placeholder={`Enter ${field.label.toLowerCase()}...`}
                rows={3}
              />
            </FormControl>
          )}
          
          {field.type === 'number' && (
            <FormControl>
              <Input
                {...formField}
                type="number"
                disabled={isReadonly || field.autoCalculated}
                onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
              />
            </FormControl>
          )}
          
          {field.type === 'currency' && (
            <FormControl>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  {...formField}
                  type="number"
                  disabled={isReadonly || field.autoCalculated}
                  className="pl-6"
                  onChange={(e) => formField.onChange(parseFloat(e.target.value) || 0)}
                />
              </div>
            </FormControl>
          )}
          
          {field.type === 'select' && (
            <FormControl>
              <Select 
                value={formField.value} 
                onValueChange={formField.onChange}
                disabled={isReadonly}
              >
                <SelectTrigger>
                  <SelectValue placeholder={`Select ${field.label.toLowerCase()}...`} />
                </SelectTrigger>
                <SelectContent>
                  {field.options?.map((option: string) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
          )}
          
          {field.type === 'geography' && (
            <FormControl>
              <GeographySelector
                value={formField.value || []}
                onChange={formField.onChange}
                disabled={isReadonly}
              />
            </FormControl>
          )}

          {field.type === 'lockupPeriods' && (
            <FormControl>
              <LockupPeriodsStructured
                value={formField.value || []}
                onChange={formField.onChange}
                disabled={isReadonly}
                className={cn(
                  field.fullWidth && 'col-span-full'
                )}
              />
            </FormControl>
          )}

          {field.type === 'liquidityTerms' && (
            <FormControl>
              <LiquidityTermsStructured
                value={formField.value || []}
                onChange={formField.onChange}
                disabled={isReadonly}
                className={cn(
                  field.fullWidth && 'col-span-full'
                )}
              />
            </FormControl>
          )}

          {field.type === 'tags' && (
            <FormControl>
              <TagSelector
                value={formField.value || []}
                onChange={formField.onChange}
                disabled={isReadonly}
                placeholder="Select tags for this opportunity..."
              />
            </FormControl>
          )}

          {field.type === 'list' && (
            <FormControl>
              <ListEditor
                value={formField.value || []}
                onChange={formField.onChange}
                placeholder={`Enter ${field.label.toLowerCase()}...`}
                className={cn(
                  field.fullWidth && 'col-span-full'
                )}
              />
            </FormControl>
          )}

          {field.type === 'multiselect' && (
            <FormControl>
              <div className="space-y-2">
                {field.options?.map((option: string) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${field.name}-${option}`}
                      checked={formField.value?.includes(option) || false}
                      onCheckedChange={(checked) => {
                        const currentValues = formField.value || [];
                        if (checked) {
                          formField.onChange([...currentValues, option]);
                        } else {
                          formField.onChange(currentValues.filter((v: string) => v !== option));
                        }
                      }}
                      disabled={isReadonly}
                    />
                    <Label htmlFor={`${field.name}-${option}`} className="text-sm">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </FormControl>
          )}
          
          {field.type === 'range' && field.rangeFields && (
            // Handle range fields as two separate number fields
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">From</label>
                <FormField
                  control={form.control}
                  name={field.rangeFields.from}
                  render={({ field: fromField }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Min"
                          {...fromField}
                          disabled={isReadonly}
                          className="text-sm"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">To</label>
                <FormField
                  control={form.control}
                  name={field.rangeFields.to}
                  render={({ field: toField }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Max"
                          {...toField}
                          disabled={isReadonly}
                          className="text-sm"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </div>
          )}

          {field.type === 'range' && !field.rangeFields && (
            // Handle standard range fields with min/max object structure
            <FormControl>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">From</label>
                  <Input
                    type="number"
                    placeholder="Min"
                    value={formField.value?.min || formField.value?.from || ''}
                    onChange={(e) => {
                      const newValue = e.target.value;
                      if (formField.value?.max !== undefined || formField.value?.min !== undefined) {
                        formField.onChange({
                          ...formField.value,
                          min: newValue
                        });
                      } else {
                        formField.onChange({
                          ...formField.value,
                          from: newValue
                        });
                      }
                    }}
                    disabled={isReadonly}
                    className="text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">To</label>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={formField.value?.max || formField.value?.to || ''}
                    onChange={(e) => {
                      const newValue = e.target.value;
                      if (formField.value?.max !== undefined || formField.value?.min !== undefined) {
                        formField.onChange({
                          ...formField.value,
                          max: newValue
                        });
                      } else {
                        formField.onChange({
                          ...formField.value,
                          to: newValue
                        });
                      }
                    }}
                    disabled={isReadonly}
                    className="text-sm"
                  />
                </div>
              </div>
            </FormControl>
          )}
          
          {field.type === 'date' && (
            <FormControl>
              <Input
                {...formField}
                type="date"
                disabled={isReadonly}
                value={(() => {
                  if (!formField.value) return '';
                  const date = new Date(formField.value);
                  return isNaN(date.getTime()) ? '' : date.toISOString().split('T')[0];
                })()}
                onChange={(e) => formField.onChange(e.target.value ? new Date(e.target.value) : null)}
              />
            </FormControl>
          )}
          
          {field.type === 'boolean' && (
            <FormControl>
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={formField.value || false}
                  onCheckedChange={formField.onChange}
                  disabled={isReadonly}
                />
                <Label className="text-sm">Yes</Label>
              </div>
            </FormControl>
          )}

          {field.type === 'assetManagerSelect' && (
            <FormControl>
              <AssetManagerSelector
                value={formField.value}
                onChange={(value, manager) => {
                  formField.onChange(value);
                  // Prefill related asset manager fields if manager data is available
                  if (manager) {
                    // Map asset manager type to asset class if available
                    if (manager.type && form.setValue) {
                      const assetClassValue = form.getValues('assetClass');
                      if (!assetClassValue) {
                        form.setValue('assetClass', manager.type);
                      }
                    }
                    
                    // Set geography based on location if available
                    if (manager.location && form.setValue) {
                      const geographyValue = form.getValues('geography');
                      if (!geographyValue || (Array.isArray(geographyValue) && geographyValue.length === 0)) {
                        // Convert location to geography format
                        const locationMapping: Record<string, any> = {
                          'New York': [{ region: 'North America', allocation: 100 }],
                          'Washington DC': [{ region: 'North America', allocation: 100 }],
                          'Toronto': [{ region: 'North America', allocation: 100 }],
                          'London': [{ region: 'Europe', allocation: 100 }],
                          'Hong Kong': [{ region: 'Asia Pacific', allocation: 100 }],
                        };
                        
                        const geography = locationMapping[manager.location] || [{ region: 'Global', allocation: 100 }];
                        form.setValue('geography', geography);
                      }
                    }
                  }
                }}
                disabled={isReadonly}
              />
            </FormControl>
          )}

          {field.type === 'investmentTargetSelect' && (
            <FormControl>
              <InvestmentTargetSelector
                value={formField.value || []}
                onChange={formField.onChange}
                className={cn(field.fullWidth && 'col-span-full')}
              />
            </FormControl>
          )}

          {field.type === 'file' && (
            <FormControl>
              {isReadonly ? (
                <div className="mt-2 text-sm">
                  {formField.value ? (
                    <div className="flex items-center space-x-2 p-3 border rounded-md bg-muted/50">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {typeof formField.value === 'string' 
                          ? formField.value 
                          : formField.value.name || 'File uploaded'
                        }
                      </span>
                    </div>
                  ) : (
                    <div className="p-3 border rounded-md bg-muted/50 text-muted-foreground">
                      No file uploaded
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <Input
                    type="file"
                    accept={field.acceptedFileTypes?.join(',') || 'image/*'}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        // Convert to base64 for image fields
                        if (field.acceptedFileTypes?.some(type => type.startsWith('image'))) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            formField.onChange(event.target?.result as string);
                          };
                          reader.readAsDataURL(file);
                        } else {
                          formField.onChange(file);
                        }
                      }
                    }}
                    disabled={isReadonly}
                  />
                  {field.acceptedFileTypes && (
                    <p className="text-xs text-muted-foreground">
                      Accepted formats: {field.acceptedFileTypes.join(', ')}
                    </p>
                  )}
                  {formField.value && (
                    <div className="space-y-2">
                      {/* Image preview for logo fields */}
                      {field.acceptedFileTypes?.some(type => type.startsWith('image')) && typeof formField.value === 'string' && formField.value.startsWith('data:') ? (
                        <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded">
                          <img 
                            src={formField.value} 
                            alt="Logo preview" 
                            className="h-12 w-12 object-contain rounded border"
                          />
                          <span className="text-sm text-muted-foreground">Logo uploaded</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded text-sm">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {typeof formField.value === 'string' 
                              ? formField.value 
                              : formField.value.name
                            }
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </FormControl>
          )}
          
          <FormMessage />
        </FormItem>
      )}
    />
  );
};