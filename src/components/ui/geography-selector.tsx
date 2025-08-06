import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GeographyAllocation {
  region: string;
  percentage: number;
}

interface GeographySelectorProps {
  value?: GeographyAllocation[];
  onChange?: (value: GeographyAllocation[]) => void;
  disabled?: boolean;
  className?: string;
}

const GEOGRAPHY_OPTIONS = [
  'North America',
  'Europe',
  'Asia-Pacific',
  'Latin America',
  'Middle East',
  'Africa',
  'Nordic Region',
  'DACH',
  'UK & Ireland',
  'Benelux',
  'Southern Europe',
  'Eastern Europe',
  'China',
  'Japan',
  'India',
  'Southeast Asia',
  'Australia & New Zealand'
];

export const GeographySelector = ({ 
  value = [], 
  onChange, 
  disabled,
  className 
}: GeographySelectorProps) => {
  const [allocations, setAllocations] = useState<GeographyAllocation[]>(Array.isArray(value) ? value : []);
  const [newRegion, setNewRegion] = useState<string>('');
  const [newPercentage, setNewPercentage] = useState<string>('');

  useEffect(() => {
    setAllocations(Array.isArray(value) ? value : []);
  }, [value]);

  const totalPercentage = allocations.reduce((sum, allocation) => sum + allocation.percentage, 0);
  const availableRegions = GEOGRAPHY_OPTIONS.filter(
    region => !allocations.some(allocation => allocation.region === region)
  );

  const addAllocation = () => {
    if (!newRegion || !newPercentage) return;
    
    const percentage = parseFloat(newPercentage);
    if (isNaN(percentage) || percentage <= 0 || percentage > 100) return;
    
    if (totalPercentage + percentage > 100) return;

    const newAllocations = [...allocations, { region: newRegion, percentage }];
    setAllocations(newAllocations);
    onChange?.(newAllocations);
    setNewRegion('');
    setNewPercentage('');
  };

  const removeAllocation = (index: number) => {
    const newAllocations = allocations.filter((_, i) => i !== index);
    setAllocations(newAllocations);
    onChange?.(newAllocations);
  };

  const updatePercentage = (index: number, percentage: string) => {
    const parsedPercentage = parseFloat(percentage);
    if (isNaN(parsedPercentage) || parsedPercentage < 0) return;

    const newAllocations = [...allocations];
    newAllocations[index] = { ...newAllocations[index], percentage: parsedPercentage };
    
    const totalWithoutCurrent = newAllocations.reduce((sum, allocation, i) => 
      i === index ? sum : sum + allocation.percentage, 0
    );
    
    if (totalWithoutCurrent + parsedPercentage > 100) return;

    setAllocations(newAllocations);
    onChange?.(newAllocations);
  };

  const formatDisplay = () => {
    return allocations
      .map(allocation => `${allocation.region} (${allocation.percentage}%)`)
      .join(', ');
  };

  return (
    <div className={cn('w-full space-y-4', className)}>
      {/* Display current allocations in grid layout */}
      {allocations.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {allocations.map((allocation, index) => (
            <div key={index} className="flex items-center gap-2 p-3 border rounded-lg bg-background">
              <Badge variant="secondary" className="flex-1 truncate">
                {allocation.region}
              </Badge>
              <div className="flex items-center gap-1 shrink-0">
                <Input
                  type="number"
                  value={allocation.percentage}
                  onChange={(e) => updatePercentage(index, e.target.value)}
                  disabled={disabled}
                  className="w-16 h-8 text-sm"
                  min="0"
                  max="100"
                  step="0.1"
                />
                <span className="text-xs text-muted-foreground">%</span>
              </div>
              {!disabled && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeAllocation(index)}
                  className="h-6 w-6 p-0 shrink-0"
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add new allocation */}
      {!disabled && totalPercentage < 100 && (
        <div className="space-y-2 p-3 border rounded-md bg-muted/50">
          <Label className="text-sm font-medium">Add Geography Allocation</Label>
          <div className="flex gap-2">
            <Select value={newRegion} onValueChange={setNewRegion}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select region..." />
              </SelectTrigger>
              <SelectContent className="bg-background border shadow-md z-50">
                {availableRegions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-1">
              <Input
                type="number"
                value={newPercentage}
                onChange={(e) => setNewPercentage(e.target.value)}
                placeholder="0"
                className="w-20"
                min="0"
                max={100 - totalPercentage}
                step="0.1"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addAllocation}
              disabled={!newRegion || !newPercentage}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">
            Total: {totalPercentage.toFixed(1)}% / 100% 
            {totalPercentage < 100 && (
              <span className="text-yellow-600 ml-1">
                ({(100 - totalPercentage).toFixed(1)}% remaining)
              </span>
            )}
          </div>
        </div>
      )}

      {/* Total validation */}
      {totalPercentage !== 100 && allocations.length > 0 && (
        <div className={cn(
          "text-sm p-2 rounded-md",
          totalPercentage > 100 
            ? "bg-destructive/10 text-destructive" 
            : "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
        )}>
          {totalPercentage > 100 
            ? `Total exceeds 100% (${totalPercentage.toFixed(1)}%)`
            : `Total should equal 100% (currently ${totalPercentage.toFixed(1)}%)`
          }
        </div>
      )}

      {/* Read-only display */}
      {disabled && allocations.length > 0 && (
        <div className="p-3 bg-muted rounded-md">
          <div className="text-sm font-medium mb-1">Geography Distribution:</div>
          <div className="text-sm">{formatDisplay()}</div>
        </div>
      )}
    </div>
  );
};