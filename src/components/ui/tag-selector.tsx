import React, { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import { Search, X, Plus, Tag, Check } from 'lucide-react';

interface Tag {
  id: string;
  name: string;
  color: string;
  category: string;
  description?: string;
}

interface TagSelectorProps {
  value?: string[];
  onChange?: (value: string[]) => void;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
}

// Get tags from TagsManagement component's storage
const getAvailableTags = (): Tag[] => {
  const savedTags = localStorage.getItem('opportunityTags');
  if (savedTags) {
    return JSON.parse(savedTags);
  }
  
  // Default tags if none saved
  return [
    { id: '1', name: 'High Priority', color: '#ef4444', category: 'Priority' },
    { id: '2', name: 'Strategic', color: '#3b82f6', category: 'Strategy' },
    { id: '3', name: 'Opportunistic', color: '#10b981', category: 'Strategy' },
    { id: '4', name: 'ESG Focus', color: '#8b5cf6', category: 'Investment Theme' },
    { id: '5', name: 'Core', color: '#f59e0b', category: 'Portfolio' },
    { id: '6', name: 'Satellite', color: '#6b7280', category: 'Portfolio' },
    { id: '7', name: 'Technology', color: '#06b6d4', category: 'Sector' },
    { id: '8', name: 'Healthcare', color: '#ec4899', category: 'Sector' },
    { id: '9', name: 'Growth', color: '#84cc16', category: 'Stage' },
    { id: '10', name: 'Value', color: '#f97316', category: 'Stage' }
  ];
};

export const TagSelector = ({ 
  value = [], 
  onChange, 
  disabled,
  className,
  placeholder = "Select tags..."
}: TagSelectorProps) => {
  const [availableTags, setAvailableTags] = useState<Tag[]>(getAvailableTags());
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // Refresh tags when component mounts or when tags are updated
  useEffect(() => {
    const handleStorageChange = () => {
      setAvailableTags(getAvailableTags());
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const selectedTags = availableTags.filter(tag => value.includes(tag.id));
  const unselectedTags = availableTags.filter(tag => !value.includes(tag.id));

  const filteredTags = unselectedTags.filter(tag =>
    tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tag.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedTags = filteredTags.reduce((groups, tag) => {
    const category = tag.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(tag);
    return groups;
  }, {} as Record<string, Tag[]>);

  const toggleTag = (tagId: string) => {
    if (disabled) return;
    
    const newValue = value.includes(tagId)
      ? value.filter(id => id !== tagId)
      : [...value, tagId];
    
    onChange?.(newValue);
  };

  const removeTag = (tagId: string) => {
    if (disabled) return;
    onChange?.(value.filter(id => id !== tagId));
  };

  const clearAll = () => {
    if (disabled) return;
    onChange?.([]);
  };

  const createNewTag = (tagName: string) => {
    if (!tagName.trim()) return;
    
    const newTag: Tag = {
      id: Date.now().toString(),
      name: tagName.trim(),
      color: '#6b7280', // Default gray color
      category: 'Custom', // Default category
      description: 'User-created tag'
    };
    
    const updatedTags = [...availableTags, newTag];
    setAvailableTags(updatedTags);
    localStorage.setItem('opportunityTags', JSON.stringify(updatedTags));
    
    // Auto-select the newly created tag
    const newValue = [...value, newTag.id];
    onChange?.(newValue);
    
    setSearchTerm('');
    setIsOpen(false);
  };

  if (disabled) {
    return (
      <div className={cn('flex flex-wrap gap-2', className)}>
        {selectedTags.map(tag => (
          <Badge 
            key={tag.id}
            className="text-white cursor-default"
            style={{ backgroundColor: tag.color }}
          >
            {tag.name}
          </Badge>
        ))}
        {selectedTags.length === 0 && (
          <span className="text-sm text-muted-foreground">No tags selected</span>
        )}
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {/* Selected Tags Display */}
      {selectedTags.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          {selectedTags.map(tag => (
            <Badge 
              key={tag.id}
              className="text-white flex items-center gap-1 pr-1"
              style={{ backgroundColor: tag.color }}
            >
              {tag.name}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeTag(tag.id)}
                className="h-4 w-4 p-0 hover:bg-white/20 ml-1"
              >
                <X className="h-2 w-2" />
              </Button>
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="h-6 text-xs text-muted-foreground"
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Tag Selector */}
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={isOpen}
            className="w-full justify-between h-auto min-h-[2.5rem] p-2"
          >
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {selectedTags.length > 0 
                  ? `${selectedTags.length} tag${selectedTags.length > 1 ? 's' : ''} selected`
                  : placeholder
                }
              </span>
            </div>
            <Search className="h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0 bg-background border shadow-md z-50" align="start">
          <Command>
            <CommandInput 
              placeholder="Search tags..." 
              value={searchTerm}
              onValueChange={setSearchTerm}
            />
            <CommandEmpty>
              <div className="text-center py-4">
                <p className="text-sm text-muted-foreground">No tags found</p>
                {searchTerm && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2"
                    onClick={() => createNewTag(searchTerm)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create "{searchTerm}"
                  </Button>
                )}
              </div>
            </CommandEmpty>
            <CommandList className="max-h-64">
              {Object.entries(groupedTags).map(([category, tags]) => (
                <CommandGroup key={category} heading={category}>
                  {tags.map(tag => (
                    <CommandItem
                      key={tag.id}
                      value={tag.name}
                      onSelect={() => toggleTag(tag.id)}
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full border border-gray-300"
                          style={{ backgroundColor: tag.color }}
                        />
                        <span>{tag.name}</span>
                        {tag.description && (
                          <span className="text-xs text-muted-foreground">
                            - {tag.description}
                          </span>
                        )}
                      </div>
                      {value.includes(tag.id) && (
                        <Check className="h-4 w-4 text-primary" />
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};