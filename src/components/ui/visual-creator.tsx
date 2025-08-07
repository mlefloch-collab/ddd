import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, BarChart, PieChart, Plus, Trash2, Download, Edit, Eye, Palette, Settings } from 'lucide-react';
import { toast } from 'sonner';
import { Canvas as FabricCanvas, Rect, Circle, Textbox, Group } from 'fabric';

interface Visual {
  id: string;
  type: 'table' | 'chart' | 'pie';
  section: string;
  title: string;
  data?: any;
  colors?: string[];
  position?: { x: number; y: number };
  canvasData?: string;
}

interface VisualCreatorProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  fabricCanvas: FabricCanvas | null;
  setFabricCanvas: (canvas: FabricCanvas | null) => void;
  onVisualCreated: (visual: Visual) => void;
  savedVisuals?: Visual[];
  onVisualsChange?: (visuals: Visual[]) => void;
}

export function VisualCreator({ 
  canvasRef, 
  fabricCanvas, 
  setFabricCanvas, 
  onVisualCreated, 
  savedVisuals = [],
  onVisualsChange 
}: VisualCreatorProps) {
  const [selectedSection, setSelectedSection] = useState('');
  const [visuals, setVisuals] = useState<Visual[]>(savedVisuals);
  const [visualTitle, setVisualTitle] = useState('');
  const [selectedColors, setSelectedColors] = useState(['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b']);
  const [editingVisual, setEditingVisual] = useState<Visual | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editData, setEditData] = useState<Record<string, string>>({});
  const [memoVisuals, setMemoVisuals] = useState<Visual[]>([]);

  const colorPresets = [
    ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'], // Blue, Green, Purple, Orange
    ['#ef4444', '#f97316', '#eab308', '#84cc16'], // Red, Orange, Yellow, Lime
    ['#06b6d4', '#8b5cf6', '#ec4899', '#f59e0b'], // Cyan, Purple, Pink, Orange
    ['#1f2937', '#374151', '#6b7280', '#9ca3af'], // Grays
  ];

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 1000,
      height: 700,
      backgroundColor: '#ffffff',
    });

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, [canvasRef, setFabricCanvas]);

  // Update parent when visuals change
  useEffect(() => {
    onVisualsChange?.(visuals);
  }, [visuals, onVisualsChange]);

  const createPolishedTable = () => {
    if (!fabricCanvas || !selectedSection || !visualTitle) {
      toast.error('Please select a section and enter a title');
      return;
    }

    const newVisual: Visual = {
      id: Date.now().toString(),
      type: 'table',
      section: selectedSection,
      title: visualTitle,
      data: getSampleData(selectedSection),
      colors: selectedColors,
      position: { x: 50, y: 50 }
    };

    // Create a polished table with better styling
    const tableGroup: any[] = [];
    
    // Background
    const tableBg = new Rect({
      left: 50,
      top: 50,
      width: 400,
      height: 250,
      fill: '#ffffff',
      stroke: '#e5e7eb',
      strokeWidth: 1,
      rx: 8,
      ry: 8
    });
    tableGroup.push(tableBg);

    // Header
    const headerBg = new Rect({
      left: 50,
      top: 50,
      width: 400,
      height: 40,
      fill: selectedColors[0] + '20', // Add transparency
      stroke: '#e5e7eb',
      strokeWidth: 1,
      rx: 8,
      ry: 8
    });
    tableGroup.push(headerBg);

    // Title
    const title = new Textbox(visualTitle, {
      left: 60,
      top: 60,
      width: 380,
      fontSize: 16,
      fontWeight: 'bold',
      textAlign: 'center',
      fill: '#374151',
      fontFamily: 'Inter, sans-serif'
    });
    tableGroup.push(title);

    // Sample rows with data
    const sampleData = getSampleData(selectedSection);
    Object.entries(sampleData).slice(0, 4).forEach(([key, value], index) => {
      const rowY = 100 + (index * 35);
      
      // Row background (alternating colors)
      const rowBg = new Rect({
        left: 50,
        top: rowY,
        width: 400,
        height: 35,
        fill: index % 2 === 0 ? '#ffffff' : '#f9fafb',
        stroke: '#e5e7eb',
        strokeWidth: 0.5
      });
      tableGroup.push(rowBg);

      // Key cell
      const keyText = new Textbox(key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()), {
        left: 60,
        top: rowY + 10,
        width: 180,
        fontSize: 12,
        fontWeight: '500',
        fill: '#374151',
        fontFamily: 'Inter, sans-serif'
      });
      tableGroup.push(keyText);

      // Value cell
      const valueText = new Textbox(String(value), {
        left: 260,
        top: rowY + 10,
        width: 180,
        fontSize: 12,
        fill: '#6b7280',
        fontFamily: 'Inter, sans-serif'
      });
      tableGroup.push(valueText);
    });

    // Group all elements
    const group = new Group(tableGroup, {
      left: 50,
      top: 50
    });

    fabricCanvas.add(group);
    fabricCanvas.renderAll();

    setVisuals(prev => [...prev, newVisual]);
    onVisualCreated(newVisual);
    toast.success(`Polished table "${visualTitle}" created for ${selectedSection}`);
    setVisualTitle('');
  };

  const createPolishedChart = () => {
    if (!fabricCanvas || !selectedSection || !visualTitle) {
      toast.error('Please select a section and enter a title');
      return;
    }

    const newVisual: Visual = {
      id: Date.now().toString(),
      type: 'chart',
      section: selectedSection,
      title: visualTitle,
      data: getSampleData(selectedSection),
      colors: selectedColors,
      position: { x: 500, y: 50 }
    };

    const chartGroup: any[] = [];

    // Chart background with shadow
    const chartBg = new Rect({
      left: 500,
      top: 50,
      width: 280,
      height: 200,
      fill: '#ffffff',
      stroke: '#e5e7eb',
      strokeWidth: 1,
      rx: 8,
      ry: 8
    });
    chartGroup.push(chartBg);

    // Chart title
    const title = new Textbox(visualTitle, {
      left: 510,
      top: 60,
      width: 260,
      fontSize: 14,
      fontWeight: 'bold',
      textAlign: 'center',
      fill: '#374151',
      fontFamily: 'Inter, sans-serif'
    });
    chartGroup.push(title);

    // Enhanced bars with custom colors and labels
    const colors = selectedColors;
    const sampleData = Object.values(getSampleData(selectedSection)).slice(0, 4);
    const maxValue = Math.max(...sampleData.map(v => parseFloat(String(v).replace(/[^0-9.]/g, '')) || 100));

    sampleData.forEach((value, index) => {
      const numValue = parseFloat(String(value).replace(/[^0-9.]/g, '')) || 50;
      const barHeight = (numValue / maxValue) * 120;
      const barX = 520 + (index * 60);
      const barY = 220 - barHeight;

      // Bar with rounded corners
      const bar = new Rect({
        left: barX,
        top: barY,
        width: 40,
        height: barHeight,
        fill: colors[index % colors.length],
        rx: 4,
        ry: 4
      });
      chartGroup.push(bar);

      // Value label on top of bar
      const valueLabel = new Textbox(String(value), {
        left: barX - 10,
        top: barY - 20,
        width: 60,
        fontSize: 10,
        fontWeight: 'bold',
        textAlign: 'center',
        fill: '#374151',
        fontFamily: 'Inter, sans-serif'
      });
      chartGroup.push(valueLabel);
    });

    // Group all elements
    const group = new Group(chartGroup, {
      left: 500,
      top: 50
    });

    fabricCanvas.add(group);
    fabricCanvas.renderAll();

    setVisuals(prev => [...prev, newVisual]);
    onVisualCreated(newVisual);
    toast.success(`Polished chart "${visualTitle}" created for ${selectedSection}`);
    setVisualTitle('');
  };

  const createPieChart = () => {
    if (!fabricCanvas || !selectedSection || !visualTitle) {
      toast.error('Please select a section and enter a title');
      return;
    }

    const newVisual: Visual = {
      id: Date.now().toString(),
      type: 'pie',
      section: selectedSection,
      title: visualTitle,
      data: getSampleData(selectedSection),
      colors: selectedColors,
      position: { x: 50, y: 320 }
    };

    const pieGroup: any[] = [];

    // Pie chart background
    const pieBg = new Rect({
      left: 50,
      top: 320,
      width: 300,
      height: 250,
      fill: '#ffffff',
      stroke: '#e5e7eb',
      strokeWidth: 1,
      rx: 8,
      ry: 8
    });
    pieGroup.push(pieBg);

    // Title
    const title = new Textbox(visualTitle, {
      left: 60,
      top: 330,
      width: 280,
      fontSize: 14,
      fontWeight: 'bold',
      textAlign: 'center',
      fill: '#374151',
      fontFamily: 'Inter, sans-serif'
    });
    pieGroup.push(title);

    // Simplified pie segments with custom colors
    const colors = selectedColors;
    const angles = [90, 120, 90, 60]; // degrees for each segment
    
    angles.forEach((angle, index) => {
      const circle = new Circle({
        left: 200,
        top: 420,
        radius: 60,
        fill: colors[index % colors.length],
        stroke: '#ffffff',
        strokeWidth: 2,
        startAngle: index * 90,
        endAngle: (index + 1) * 90
      });
      pieGroup.push(circle);
    });

    // Group all elements
    const group = new Group(pieGroup, {
      left: 50,
      top: 320
    });

    fabricCanvas.add(group);
    fabricCanvas.renderAll();

    setVisuals(prev => [...prev, newVisual]);
    onVisualCreated(newVisual);
    toast.success(`Pie chart "${visualTitle}" created for ${selectedSection}`);
    setVisualTitle('');
  };

  const editVisual = (visual: Visual) => {
    setEditingVisual(visual);
    setEditData(visual.data || {});
    setIsEditDialogOpen(true);
  };

  const saveEditedVisual = () => {
    if (!editingVisual) return;
    
    const updatedVisual = {
      ...editingVisual,
      data: editData
    };
    
    setVisuals(prev => prev.map(v => v.id === editingVisual.id ? updatedVisual : v));
    setIsEditDialogOpen(false);
    setEditingVisual(null);
    toast.success('Visual updated successfully');
  };

  const deleteVisual = (visualId: string) => {
    setVisuals(prev => prev.filter(v => v.id !== visualId));
    toast.success('Visual deleted');
  };

  const addToMemo = (visual: Visual) => {
    if (!fabricCanvas) return;
    
    // Capture current canvas state as image
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2
    });
    
    const memoVisual = {
      ...visual,
      canvasData: dataURL
    };
    
    setMemoVisuals(prev => [...prev, memoVisual]);
    toast.success(`${visual.title} added to memo`);
  };

  const removeFromMemo = (visualId: string) => {
    setMemoVisuals(prev => prev.filter(v => v.id !== visualId));
    toast.success('Visual removed from memo');
  };

  const getSampleData = (section: string) => {
    const dataMap: Record<string, Record<string, any>> = {
      financials: {
        arr: '€45M',
        growth: '35%',
        ebitdaMargin: '25%',
        customers: '180'
      },
      metrics: {
        retention: '95%',
        nps: '72',
        cac: '€15K',
        ltv: '€180K'
      },
      marketCompetition: {
        marketSize: '€15B+',
        marketShare: '65%',
        growth: '12-15%',
        position: 'Leader'
      },
      valuation: {
        preMoneyValuation: '€71M',
        multiple: '8x ARR',
        expectedIRR: '25-30%',
        exitHorizon: '5-7 years'
      },
      businessPlan: {
        marketExpansion: '40%',
        productDev: '35%',
        teamScaling: '20%',
        workingCapital: '5%'
      }
    };
    
    return dataMap[section] || dataMap.financials;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Enhanced Visual Creator</span>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">{visuals.length} created</Badge>
              <Badge variant="outline">{memoVisuals.length} in memo</Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="create" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="create">Create Visual</TabsTrigger>
              <TabsTrigger value="manage">Manage Visuals</TabsTrigger>
              <TabsTrigger value="memo">Memo Preview</TabsTrigger>
            </TabsList>
            
            <TabsContent value="create" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Select Section</Label>
                  <Select value={selectedSection} onValueChange={setSelectedSection}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose section..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="financials">Financials</SelectItem>
                      <SelectItem value="metrics">Metrics</SelectItem>
                      <SelectItem value="marketCompetition">Market & Competition</SelectItem>
                      <SelectItem value="valuation">Valuation</SelectItem>
                      <SelectItem value="businessPlan">Business Plan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>Visual Title</Label>
                  <Input
                    value={visualTitle}
                    onChange={(e) => setVisualTitle(e.target.value)}
                    placeholder="Enter visual title..."
                  />
                </div>
              </div>
              
              <div>
                <Label>Color Scheme</Label>
                <div className="flex space-x-2 mt-2">
                  {colorPresets.map((preset, index) => (
                    <div
                      key={index}
                      className={`flex space-x-1 p-2 rounded cursor-pointer border-2 ${
                        JSON.stringify(selectedColors) === JSON.stringify(preset)
                          ? 'border-blue-500' 
                          : 'border-gray-200'
                      }`}
                      onClick={() => setSelectedColors(preset)}
                    >
                      {preset.map((color, colorIndex) => (
                        <div
                          key={colorIndex}
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={createPolishedTable}
                  disabled={!selectedSection || !visualTitle}
                  className="flex-1"
                >
                  <Table className="h-4 w-4 mr-2" />
                  Add Table
                </Button>
                <Button
                  variant="outline"
                  onClick={createPolishedChart}
                  disabled={!selectedSection || !visualTitle}
                  className="flex-1"
                >
                  <BarChart className="h-4 w-4 mr-2" />
                  Add Chart
                </Button>
                <Button
                  variant="outline"
                  onClick={createPieChart}
                  disabled={!selectedSection || !visualTitle}
                  className="flex-1"
                >
                  <PieChart className="h-4 w-4 mr-2" />
                  Add Pie Chart
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="manage" className="space-y-4">
              {visuals.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {visuals.map((visual) => (
                    <Card key={visual.id} className="relative">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {visual.type === 'table' && <Table className="h-4 w-4" />}
                            {visual.type === 'chart' && <BarChart className="h-4 w-4" />}
                            {visual.type === 'pie' && <PieChart className="h-4 w-4" />}
                            <span className="font-medium">{visual.title}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">{visual.section}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => editVisual(visual)}
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => addToMemo(visual)}
                            className="text-blue-600"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add to Memo
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteVisual(visual.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No visuals created yet. Use the Create Visual tab to get started.
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="memo" className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-4">Memo Visuals ({memoVisuals.length})</h3>
                {memoVisuals.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {memoVisuals.map((visual) => (
                      <Card key={visual.id} className="relative">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{visual.title}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeFromMemo(visual.id)}
                              className="text-red-600 h-6 w-6 p-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-2">
                          {visual.canvasData && (
                            <img 
                              src={visual.canvasData} 
                              alt={visual.title}
                              className="w-full h-24 object-cover rounded"
                            />
                          )}
                          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                            <span>{visual.section}</span>
                            <span>{visual.type}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    No visuals added to memo yet.
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <canvas ref={canvasRef} className="max-w-full" />
      </div>

      {/* Edit Visual Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Visual: {editingVisual?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Visual Title</Label>
              <Input
                value={editingVisual?.title || ''}
                onChange={(e) => setEditingVisual(prev => prev ? {...prev, title: e.target.value} : null)}
              />
            </div>
            <div>
              <Label>Data Values</Label>
              <div className="space-y-2">
                {Object.entries(editData).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-2 gap-2">
                    <Input
                      value={key}
                      onChange={(e) => {
                        const newData = {...editData};
                        delete newData[key];
                        newData[e.target.value] = value;
                        setEditData(newData);
                      }}
                      placeholder="Key"
                    />
                    <Input
                      value={String(value)}
                      onChange={(e) => setEditData(prev => ({...prev, [key]: e.target.value}))}
                      placeholder="Value"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveEditedVisual}>
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}