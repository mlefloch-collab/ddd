import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, GripVertical } from 'lucide-react';

interface ListEditorProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
}

export const ListEditor: React.FC<ListEditorProps> = ({ 
  value, 
  onChange, 
  placeholder = "Enter item",
  className = '' 
}) => {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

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
            
            <div className="flex-1">
              {editingIndex === index ? (
                <Input
                  value={item}
                  onChange={(e) => updateItem(index, e.target.value)}
                  onBlur={() => setEditingIndex(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setEditingIndex(null);
                    if (e.key === 'Escape') setEditingIndex(null);
                  }}
                  placeholder={placeholder}
                  className="h-8"
                  autoFocus
                />
              ) : (
                <div
                  className="border rounded px-3 py-2 min-h-8 flex items-center cursor-pointer hover:bg-muted/50"
                  onClick={() => setEditingIndex(index)}
                >
                  {item || <span className="text-muted-foreground text-sm">{placeholder}</span>}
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