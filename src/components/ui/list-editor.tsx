import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, GripVertical, Hash } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command';

interface ListEditorProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  opportunityFields?: Array<{ name: string; label: string; value: any }>;
}

export const ListEditor: React.FC<ListEditorProps> = ({ 
  value, 
  onChange, 
  placeholder = "Enter item",
  className = '',
  opportunityFields = []
}) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showFieldSelector, setShowFieldSelector] = useState<number | null>(null);
  const [inputRef, setInputRef] = useState<HTMLInputElement | null>(null);

  const addItem = () => {
    onChange([...value, '']);
    setEditingIndex(value.length);
  };

  const updateItem = (index: number, newValue: string) => {
    const newItems = value.map((item, idx) => idx === index ? newValue : item);
    onChange(newItems);
  };

  const removeItem = (index: number) => {
    const newItems = value.filter((_, idx) => idx !== index);
    onChange(newItems);
  };

  const moveItem = (fromIndex: number, toIndex: number) => {
    const newItems = [...value];
    const [removed] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, removed);
    onChange(newItems);
  };

  const insertField = (index: number, fieldName: string, fieldLabel: string) => {
    if (inputRef) {
      const currentValue = value[index] || '';
      const cursorPosition = inputRef.selectionStart || 0;
      const fieldTag = `{{${fieldName}}}`;
      const newValue = currentValue.slice(0, cursorPosition) + fieldTag + currentValue.slice(cursorPosition);
      updateItem(index, newValue);
      setShowFieldSelector(null);
      
      // Focus back to input and position cursor after inserted field
      setTimeout(() => {
        if (inputRef) {
          inputRef.focus();
          inputRef.setSelectionRange(cursorPosition + fieldTag.length, cursorPosition + fieldTag.length);
        }
      }, 0);
    }
  };

  const renderValue = (text: string) => {
    if (!opportunityFields.length) return text;
    
    // Replace field placeholders with actual values for display
    let displayText = text;
    opportunityFields.forEach(field => {
      const regex = new RegExp(`\\{\\{${field.name}\\}\\}`, 'g');
      displayText = displayText.replace(regex, field.value || `[${field.label}]`);
    });
    return displayText;
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex justify-between items-center">
        <h4 className="font-medium">List Editor</h4>
        <Button size="sm" variant="outline" onClick={addItem}>
          <Plus className="h-3 w-3 mr-1" />
          Add Item
        </Button>
      </div>

      <div className="space-y-2 max-h-60 overflow-y-auto">
        {value.map((item, index) => (
          <div key={index} className="flex items-center space-x-2 group">
            <div className="cursor-grab">
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </div>
            
            <div className="flex-1 flex items-center space-x-1">
              {editingIndex === index ? (
                <>
                  <Input
                    ref={setInputRef}
                    value={item}
                    onChange={(e) => updateItem(index, e.target.value)}
                    onBlur={() => setEditingIndex(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setEditingIndex(null);
                      if (e.key === 'Escape') setEditingIndex(null);
                    }}
                    placeholder={placeholder}
                    className="h-8 flex-1"
                    autoFocus
                  />
                  {opportunityFields.length > 0 && (
                    <Popover open={showFieldSelector === index} onOpenChange={(open) => setShowFieldSelector(open ? index : null)}>
                      <PopoverTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0"
                          title="Insert opportunity field"
                        >
                          <Hash className="h-3 w-3" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-64 p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search fields..." />
                          <CommandEmpty>No fields found.</CommandEmpty>
                          <CommandGroup className="max-h-48 overflow-y-auto">
                            {opportunityFields.map((field) => (
                              <CommandItem
                                key={field.name}
                                onSelect={() => insertField(index, field.name, field.label)}
                                className="cursor-pointer"
                              >
                                <div className="flex flex-col">
                                  <span className="font-medium">{field.label}</span>
                                  <span className="text-xs text-muted-foreground">{field.value || 'No value'}</span>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  )}
                </>
              ) : (
                <div
                  className="border rounded px-3 py-2 min-h-8 flex items-center cursor-pointer hover:bg-muted/50 flex-1"
                  onClick={() => setEditingIndex(index)}
                >
                  {renderValue(item) || <span className="text-muted-foreground text-sm">{placeholder}</span>}
                </div>
              )}
            </div>

            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
              onClick={() => removeItem(index)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        ))}

        {value.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-sm">No items yet. Click "Add Item" to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};