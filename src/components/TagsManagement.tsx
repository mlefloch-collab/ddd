import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save,
  X,
  Tag,
  Search
} from 'lucide-react';

interface Tag {
  id: string;
  name: string;
  color: string;
  category: string;
  description?: string;
  usageCount: number;
}

const DEFAULT_TAGS: Tag[] = [
  { id: '1', name: 'High Priority', color: '#ef4444', category: 'Priority', usageCount: 12 },
  { id: '2', name: 'Strategic', color: '#3b82f6', category: 'Strategy', usageCount: 8 },
  { id: '3', name: 'Opportunistic', color: '#10b981', category: 'Strategy', usageCount: 5 },
  { id: '4', name: 'ESG Focus', color: '#8b5cf6', category: 'Investment Theme', usageCount: 15 },
  { id: '5', name: 'Core', color: '#f59e0b', category: 'Portfolio', usageCount: 20 },
  { id: '6', name: 'Satellite', color: '#6b7280', category: 'Portfolio', usageCount: 7 },
  { id: '7', name: 'Technology', color: '#06b6d4', category: 'Sector', usageCount: 18 },
  { id: '8', name: 'Healthcare', color: '#ec4899', category: 'Sector', usageCount: 9 },
  { id: '9', name: 'Growth', color: '#84cc16', category: 'Stage', usageCount: 14 },
  { id: '10', name: 'Value', color: '#f97316', category: 'Stage', usageCount: 11 }
];

const TAG_COLORS = [
  '#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b',
  '#6b7280', '#06b6d4', '#ec4899', '#84cc16', '#f97316'
];

const TAG_CATEGORIES = [
  'Priority', 'Strategy', 'Investment Theme', 'Portfolio', 'Sector', 'Stage', 'Risk', 'Geography'
];

export const TagsManagement = () => {
  const [tags, setTags] = useState<Tag[]>(DEFAULT_TAGS);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [newTag, setNewTag] = useState({
    name: '',
    color: TAG_COLORS[0],
    category: TAG_CATEGORIES[0],
    description: ''
  });

  useEffect(() => {
    // Load tags from localStorage
    const savedTags = localStorage.getItem('opportunityTags');
    if (savedTags) {
      setTags(JSON.parse(savedTags));
    }
  }, []);

  const saveTags = (updatedTags: Tag[]) => {
    setTags(updatedTags);
    localStorage.setItem('opportunityTags', JSON.stringify(updatedTags));
  };

  const addTag = () => {
    if (!newTag.name.trim()) return;

    const tag: Tag = {
      id: `tag_${Date.now()}`,
      name: newTag.name.trim(),
      color: newTag.color,
      category: newTag.category,
      description: newTag.description,
      usageCount: 0
    };

    saveTags([...tags, tag]);
    setNewTag({ name: '', color: TAG_COLORS[0], category: TAG_CATEGORIES[0], description: '' });
    setIsAddingTag(false);
  };

  const updateTag = (id: string, updates: Partial<Tag>) => {
    const updatedTags = tags.map(tag => 
      tag.id === id ? { ...tag, ...updates } : tag
    );
    saveTags(updatedTags);
    setEditingTag(null);
  };

  const deleteTag = (id: string) => {
    const updatedTags = tags.filter(tag => tag.id !== id);
    saveTags(updatedTags);
  };

  const filteredTags = tags.filter(tag => {
    const matchesSearch = tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tag.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tag.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const TagDialog = ({ 
    isOpen, 
    onClose, 
    tag, 
    onSave 
  }: { 
    isOpen: boolean; 
    onClose: () => void; 
    tag?: Tag | null; 
    onSave: (tagData: any) => void;
  }) => {
    const [formData, setFormData] = useState(
      tag || { name: '', color: TAG_COLORS[0], category: TAG_CATEGORIES[0], description: '' }
    );

    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="bg-background border shadow-lg z-50">
          <DialogHeader>
            <DialogTitle>{tag ? 'Edit Tag' : 'Add New Tag'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="tagName">Tag Name</Label>
              <Input
                id="tagName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter tag name"
              />
            </div>
            
            <div>
              <Label htmlFor="tagCategory">Category</Label>
              <select
                id="tagCategory"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-2 border rounded-md bg-background"
              >
                {TAG_CATEGORIES.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div>
              <Label htmlFor="tagColor">Color</Label>
              <div className="flex gap-2 mt-2">
                {TAG_COLORS.map(color => (
                  <button
                    key={color}
                    type="button"
                    className={cn(
                      "w-8 h-8 rounded-full border-2",
                      formData.color === color ? "border-gray-800" : "border-gray-300"
                    )}
                    style={{ backgroundColor: color }}
                    onClick={() => setFormData({ ...formData, color })}
                  />
                ))}
              </div>
            </div>
            
            <div>
              <Label htmlFor="tagDescription">Description (Optional)</Label>
              <Input
                id="tagDescription"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Tag description"
              />
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={onClose}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                onClick={() => {
                  onSave(formData);
                  onClose();
                }}
                disabled={!formData.name.trim()}
              >
                <Save className="h-4 w-4 mr-2" />
                {tag ? 'Update' : 'Add'} Tag
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Tags Management</h2>
          <p className="text-muted-foreground">
            Manage tags for categorizing and organizing opportunities
          </p>
        </div>
        <Button onClick={() => setIsAddingTag(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Tag
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2 border rounded-md bg-background"
              >
                <option value="all">All Categories</option>
                {TAG_CATEGORIES.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tags Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {TAG_CATEGORIES.map(category => {
          const categoryTags = tags.filter(tag => tag.category === category);
          const totalUsage = categoryTags.reduce((sum, tag) => sum + tag.usageCount, 0);
          
          return (
            <Card key={category}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-2xl font-bold">{categoryTags.length}</div>
                  <div className="text-xs text-muted-foreground">
                    {totalUsage} total uses
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {categoryTags.slice(0, 3).map(tag => (
                      <Badge 
                        key={tag.id} 
                        variant="secondary" 
                        className="text-xs"
                        style={{ backgroundColor: tag.color + '20', color: tag.color }}
                      >
                        {tag.name}
                      </Badge>
                    ))}
                    {categoryTags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{categoryTags.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tags Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="h-5 w-5" />
            All Tags ({filteredTags.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tag</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTags.map(tag => (
                <TableRow key={tag.id}>
                  <TableCell>
                    <Badge 
                      className="text-white"
                      style={{ backgroundColor: tag.color }}
                    >
                      {tag.name}
                    </Badge>
                  </TableCell>
                  <TableCell>{tag.category}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {tag.description || '-'}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{tag.usageCount}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setEditingTag(tag)}
                      >
                        <Edit3 className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => deleteTag(tag.id)}
                        disabled={tag.usageCount > 0}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add/Edit Tag Dialog */}
      <TagDialog
        isOpen={isAddingTag}
        onClose={() => setIsAddingTag(false)}
        onSave={addTag}
      />
      
      <TagDialog
        isOpen={!!editingTag}
        onClose={() => setEditingTag(null)}
        tag={editingTag}
        onSave={(data) => editingTag && updateTag(editingTag.id, data)}
      />
    </div>
  );
};