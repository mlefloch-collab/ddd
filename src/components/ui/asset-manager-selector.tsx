import React, { useState } from 'react';
import { Plus, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';

interface AssetManager {
  id: string;
  name: string;
  type?: string;
  location?: string;
  description?: string;
}

interface AssetManagerSelectorProps {
  value?: string;
  onChange: (value: string, manager?: AssetManager) => void;
  disabled?: boolean;
}

// Mock data - in real app, this would come from an API
const mockAssetManagers: AssetManager[] = [
  { id: '1', name: 'BlackRock Private Equity', type: 'Private Equity', location: 'New York' },
  { id: '2', name: 'Apollo Global Management', type: 'Private Equity', location: 'New York' },
  { id: '3', name: 'KKR & Co.', type: 'Private Equity', location: 'New York' },
  { id: '4', name: 'Carlyle Group', type: 'Private Equity', location: 'Washington DC' },
  { id: '5', name: 'Brookfield Asset Management', type: 'Real Estate', location: 'Toronto' },
];

export const AssetManagerSelector: React.FC<AssetManagerSelectorProps> = ({
  value,
  onChange,
  disabled = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newManager, setNewManager] = useState({
    name: '',
    type: '',
    location: '',
    description: ''
  });
  const { toast } = useToast();

  const selectedManager = mockAssetManagers.find(manager => manager.name === value);

  const handleAddNew = () => {
    if (!newManager.name.trim()) {
      toast({
        title: "Error",
        description: "Asset manager name is required",
        variant: "destructive"
      });
      return;
    }

    // In real app, this would call an API to create the manager
    const createdManager: AssetManager = {
      id: `new-${Date.now()}`,
      ...newManager
    };
    onChange(newManager.name, createdManager);
    setIsOpen(false);
    setNewManager({ name: '', type: '', location: '', description: '' });
    
    toast({
      title: "Success",
      description: "Asset manager added successfully"
    });
  };

  return (
    <TooltipProvider>
      <div className="space-y-2">
        <Select value={value} onValueChange={onChange} disabled={disabled}>
          <Tooltip>
            <TooltipTrigger asChild>
              <SelectTrigger>
                <SelectValue placeholder="Select asset manager..." className="truncate" />
              </SelectTrigger>
            </TooltipTrigger>
            {value && (
              <TooltipContent>
                <p>{value}</p>
              </TooltipContent>
            )}
          </Tooltip>
        <SelectContent className="bg-background border-border shadow-lg z-50">
          {mockAssetManagers.map((manager) => (
            <SelectItem 
              key={manager.id} 
              value={manager.name}
              onSelect={() => onChange(manager.name, manager)}
            >
              <div className="flex items-center space-x-2">
                <Building2 className="h-4 w-4" />
                <span>{manager.name}</span>
                {manager.type && (
                  <span className="text-muted-foreground text-sm">({manager.type})</span>
                )}
              </div>
            </SelectItem>
          ))}
          <div className="border-t border-border mt-1 pt-1">
            <div
              className="flex items-center px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground rounded-sm"
              onClick={() => setIsOpen(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Asset Manager
            </div>
          </div>
        </SelectContent>
      </Select>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Add New Asset Manager</DialogTitle>
            <DialogDescription>
              Create a new asset manager profile. This will be available for future opportunities.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={newManager.name}
                onChange={(e) => setNewManager(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter asset manager name..."
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="type">Type</Label>
              <Select 
                value={newManager.type} 
                onValueChange={(value) => setNewManager(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Private Equity">Private Equity</SelectItem>
                  <SelectItem value="Real Estate">Real Estate</SelectItem>
                  <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                  <SelectItem value="Venture Capital">Venture Capital</SelectItem>
                  <SelectItem value="Credit">Credit</SelectItem>
                  <SelectItem value="Hedge Fund">Hedge Fund</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={newManager.location}
                onChange={(e) => setNewManager(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Enter location..."
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newManager.description}
                onChange={(e) => setNewManager(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter description..."
                rows={3}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddNew}>
              Add Asset Manager
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

        {selectedManager && (
          <div className="text-sm text-muted-foreground">
            {selectedManager.type && `${selectedManager.type} • `}
            {selectedManager.location}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
};