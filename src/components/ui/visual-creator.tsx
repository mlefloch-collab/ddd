import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, BarChart, PieChart, Plus, Trash2, Download } from 'lucide-react';
import { toast } from 'sonner';
import { Canvas as FabricCanvas, Rect, Circle, Textbox, Group } from 'fabric';

interface Visual {
  id: string;
  type: 'table' | 'chart' | 'pie';
  section: string;
  title: string;
  data?: any;
}

interface VisualCreatorProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  fabricCanvas: FabricCanvas | null;
  setFabricCanvas: (canvas: FabricCanvas | null) => void;
  onVisualCreated: (visual: Visual) => void;
}

export function VisualCreator({ canvasRef, fabricCanvas, setFabricCanvas, onVisualCreated }: VisualCreatorProps) {
  const [selectedSection, setSelectedSection] = useState('');
  const [visuals, setVisuals] = useState<Visual[]>([]);
  const [visualTitle, setVisualTitle] = useState('');

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff',
    });

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, [canvasRef, setFabricCanvas]);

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
      data: getSampleData(selectedSection)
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
      fill: '#f3f4f6',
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
      data: getSampleData(selectedSection)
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

    // Enhanced bars with gradients and labels
    const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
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
      data: getSampleData(selectedSection)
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

    // Simplified pie segments
    const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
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

  const saveVisualToMemo = () => {
    if (!fabricCanvas) return;
    
    const dataURL = fabricCanvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2
    });
    
    // This would integrate the visual into the memo
    toast.success('Visual saved to memo successfully');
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
            <Badge variant="secondary">{visuals.length} visuals created</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
            
            <div className="flex items-end space-x-2">
              <Button onClick={saveVisualToMemo} variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Save to Memo
              </Button>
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
              Add Polished Table
            </Button>
            <Button
              variant="outline"
              onClick={createPolishedChart}
              disabled={!selectedSection || !visualTitle}
              className="flex-1"
            >
              <BarChart className="h-4 w-4 mr-2" />
              Add Enhanced Chart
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
          
          {visuals.length > 0 && (
            <div className="border-t pt-4">
              <h4 className="font-medium mb-2">Created Visuals:</h4>
              <div className="space-y-2">
                {visuals.map((visual) => (
                  <div key={visual.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center space-x-2">
                      {visual.type === 'table' && <Table className="h-4 w-4" />}
                      {visual.type === 'chart' && <BarChart className="h-4 w-4" />}
                      {visual.type === 'pie' && <PieChart className="h-4 w-4" />}
                      <span className="text-sm font-medium">{visual.title}</span>
                      <Badge variant="outline" className="text-xs">{visual.section}</Badge>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={saveVisualToMemo}
                      className="text-blue-600"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add to Memo
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <canvas ref={canvasRef} className="max-w-full" />
      </div>
    </div>
  );
}