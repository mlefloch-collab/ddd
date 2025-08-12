import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { RangeInput } from '@/components/ui/range-input';
import { Button } from '@/components/ui/button';
import { PRESCREENING_FIELDS } from '@/config/prescreeningFields';

interface RangeFieldHandlerProps {
  isOpen: boolean;
  onClose: () => void;
  fieldName: string;
  formData: any;
  onSave: (fromValue: string, toValue: string) => void;
}

export const RangeFieldHandler: React.FC<RangeFieldHandlerProps> = ({
  isOpen,
  onClose,
  fieldName,
  formData,
  onSave
}) => {
  const [fromValue, setFromValue] = React.useState('');
  const [toValue, setToValue] = React.useState('');

  const fieldConfig = PRESCREENING_FIELDS.find(f => f.name === fieldName);
  const rangeFields = fieldConfig?.rangeFields;

  React.useEffect(() => {
    if (isOpen && rangeFields) {
      setFromValue(formData[rangeFields.from] || '');
      setToValue(formData[rangeFields.to] || '');
    }
  }, [isOpen, rangeFields, formData]);

  const handleSave = () => {
    onSave(fromValue, toValue);
    onClose();
  };

  if (!fieldConfig || !rangeFields) return null;

  const getSuffix = () => {
    if (fieldName.includes('IRR')) return '%';
    if (fieldName.includes('MOIC')) return 'x';
    return '';
  };

  const getPlaceholder = () => {
    if (fieldName.includes('IRR')) return 'IRR %';
    if (fieldName.includes('MOIC')) return 'MOIC';
    return '';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit {fieldConfig.label}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <RangeInput
            label={fieldConfig.label}
            fromValue={fromValue}
            toValue={toValue}
            onFromChange={setFromValue}
            onToChange={setToValue}
            suffix={getSuffix()}
            placeholder={getPlaceholder()}
          />
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};