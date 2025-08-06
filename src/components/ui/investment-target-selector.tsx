import React, { useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';

interface InvestmentTarget {
  id: string;
  name: string;
  status: 'Active' | 'Under Review' | 'Draft';
}

interface InvestmentTargetSelectorProps {
  value?: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
}

// Mock investment targets - in real implementation, this would come from a service/API
const INVESTMENT_TARGETS: InvestmentTarget[] = [
  { id: 'IT-2025-001', name: 'European Growth Equity', status: 'Active' },
  { id: 'IT-2025-002', name: 'Asia-Pacific Technology Growth', status: 'Under Review' },
  { id: 'IT-2025-003', name: 'Emerging Market Opportunities', status: 'Draft' },
  { id: 'IT-2025-004', name: 'Infrastructure Transformation', status: 'Active' },
  { id: 'IT-2025-005', name: 'Healthcare Innovation Fund', status: 'Active' },
  { id: 'IT-2025-006', name: 'Global Healthcare Technology Growth', status: 'Active' }
];

// Filter to only show active targets for opportunities
const getActiveTargets = () => INVESTMENT_TARGETS.filter(target => target.status === 'Active');

export const InvestmentTargetSelector: React.FC<InvestmentTargetSelectorProps> = ({
  value = [],
  onChange,
  placeholder = "Select investment targets...",
  className
}) => {
  const [open, setOpen] = useState(false);

  const selectedTargets = INVESTMENT_TARGETS.filter(target => value.includes(target.id));
  
  const handleSelect = (targetId: string) => {
    const newValue = value.includes(targetId)
      ? value.filter(id => id !== targetId)
      : [...value, targetId];
    onChange(newValue);
  };

  const removeTarget = (targetId: string) => {
    onChange(value.filter(id => id !== targetId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Under Review':
        return 'bg-amber-100 text-amber-800';
      case 'Draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={cn('space-y-3', className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between bg-background"
          >
            {value.length === 0 ? placeholder : `${value.length} target(s) selected`}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0 bg-background z-50" align="start">
          <Command className="bg-background">
            <CommandInput placeholder="Search investment targets..." />
            <CommandList>
              <CommandEmpty>No investment targets found.</CommandEmpty>
              <CommandGroup>
                {getActiveTargets().map((target) => (
                  <CommandItem
                    key={target.id}
                    value={target.name}
                    onSelect={() => handleSelect(target.id)}
                    className="cursor-pointer"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value.includes(target.id) ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="flex items-center justify-between w-full">
                      <span>{target.name}</span>
                      <Badge
                        variant="secondary"
                        className={cn('text-xs', getStatusColor(target.status))}
                      >
                        {target.status}
                      </Badge>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Selected targets display */}
      {selectedTargets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {selectedTargets.map((target) => (
            <Badge
              key={target.id}
              variant="secondary"
              className="pr-1 bg-primary/10 text-primary hover:bg-primary/20"
            >
              {target.name}
              <button
                className="ml-1 ring-offset-background rounded-full outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    removeTarget(target.id);
                  }
                }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onClick={() => removeTarget(target.id)}
              >
                ✕
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};