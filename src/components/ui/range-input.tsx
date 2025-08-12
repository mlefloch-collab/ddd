import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RangeInputProps {
  label: string;
  fromValue: number | string;
  toValue: number | string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  suffix?: string;
  placeholder?: string;
}

export const RangeInput: React.FC<RangeInputProps> = ({
  label,
  fromValue,
  toValue,
  onFromChange,
  onToChange,
  suffix = '',
  placeholder = ''
}) => {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <Input
            type="number"
            placeholder={`Min ${placeholder}`}
            value={fromValue || ''}
            onChange={(e) => onFromChange(e.target.value)}
            className="text-sm"
          />
        </div>
        <span className="text-muted-foreground text-sm">to</span>
        <div className="flex-1">
          <Input
            type="number"
            placeholder={`Max ${placeholder}`}
            value={toValue || ''}
            onChange={(e) => onToChange(e.target.value)}
            className="text-sm"
          />
        </div>
        {suffix && <span className="text-muted-foreground text-sm">{suffix}</span>}
      </div>
    </div>
  );
};