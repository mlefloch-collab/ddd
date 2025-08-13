import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Check } from 'lucide-react';

interface RangeFieldEditorProps {
  fieldName: string;
  label: string;
  fromValue: string | number;
  toValue: string | number;
  suffix?: string;
  onSave: (fromValue: string, toValue: string) => void;
  onCancel: () => void;
}

export const RangeFieldEditor: React.FC<RangeFieldEditorProps> = ({
  fieldName,
  label,
  fromValue,
  toValue,
  suffix = '',
  onSave,
  onCancel
}) => {
  const [fromInput, setFromInput] = useState(fromValue?.toString() || '');
  const [toInput, setToInput] = useState(toValue?.toString() || '');

  useEffect(() => {
    setFromInput(fromValue?.toString() || '');
    setToInput(toValue?.toString() || '');
  }, [fromValue, toValue]);

  const handleSave = () => {
    onSave(fromInput, toInput);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Edit {label}</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onCancel}
            className="h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor={`${fieldName}-from`} className="text-xs font-medium text-muted-foreground">
              Minimum Value
            </Label>
            <div className="relative">
              <Input
                id={`${fieldName}-from`}
                type="number"
                placeholder="Min"
                value={fromInput}
                onChange={(e) => setFromInput(e.target.value)}
                onKeyDown={handleKeyPress}
                className="pr-8"
                autoFocus
              />
              {suffix && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  {suffix}
                </span>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor={`${fieldName}-to`} className="text-xs font-medium text-muted-foreground">
              Maximum Value
            </Label>
            <div className="relative">
              <Input
                id={`${fieldName}-to`}
                type="number"
                placeholder="Max"
                value={toInput}
                onChange={(e) => setToInput(e.target.value)}
                onKeyDown={handleKeyPress}
                className="pr-8"
              />
              {suffix && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                  {suffix}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            onClick={handleSave}
            size="sm"
            className="flex-1"
          >
            <Check className="h-3 w-3 mr-1" />
            Save
          </Button>
          <Button
            onClick={onCancel}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
        
        <div className="text-xs text-muted-foreground text-center pt-1">
          Press Enter to save, Esc to cancel
        </div>
      </CardContent>
    </Card>
  );
};