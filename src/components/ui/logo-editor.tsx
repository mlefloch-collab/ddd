import React, { useEffect, useRef, useState } from 'react';
import { Canvas as FabricCanvas, Circle, Rect, Triangle, Textbox, FabricImage } from 'fabric';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Type, Square, Circle as CircleIcon, Triangle as TriangleIcon, Download, Trash2, Palette, Upload, X } from 'lucide-react';
import { toast } from 'sonner';

interface LogoEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (logoDataUrl: string) => void;
  initialLogo?: string;
}

export const LogoEditor: React.FC<LogoEditorProps> = ({
  isOpen,
  onClose,
  onSave,
  initialLogo
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeColor, setActiveColor] = useState('#3b82f6');
  const [activeTool, setActiveTool] = useState<'select' | 'text' | 'rectangle' | 'circle' | 'triangle'>('select');

  useEffect(() => {
    if (!canvasRef.current || !isOpen) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 400,
      height: 200,
      backgroundColor: '#ffffff',
    });

    setFabricCanvas(canvas);

    // Load initial logo if provided
    if (initialLogo) {
      FabricImage.fromURL(initialLogo).then((img) => {
        const scale = Math.min(canvas.width! / img.width!, canvas.height! / img.height!) * 0.8;
        img.scale(scale);
        img.set({ 
          left: (canvas.width! - img.width! * scale) / 2,
          top: (canvas.height! - img.height! * scale) / 2,
          selectable: true 
        });
        canvas.add(img);
        canvas.renderAll();
      }).catch(console.error);
    }

    return () => {
      canvas.dispose();
    };
  }, [isOpen, initialLogo]);

  const handleToolClick = (tool: typeof activeTool) => {
    setActiveTool(tool);

    if (!fabricCanvas) return;

    if (tool === 'text') {
      const textbox = new Textbox('Company Name', {
        left: 50,
        top: 50,
        width: 200,
        fontSize: 24,
        fontFamily: 'Arial',
        fill: activeColor,
        fontWeight: 'bold'
      });
      fabricCanvas.add(textbox);
      fabricCanvas.setActiveObject(textbox);
    } else if (tool === 'rectangle') {
      const rect = new Rect({
        left: 50,
        top: 50,
        fill: activeColor,
        width: 100,
        height: 60,
        rx: 5,
        ry: 5
      });
      fabricCanvas.add(rect);
    } else if (tool === 'circle') {
      const circle = new Circle({
        left: 50,
        top: 50,
        fill: activeColor,
        radius: 40,
      });
      fabricCanvas.add(circle);
    } else if (tool === 'triangle') {
      const triangle = new Triangle({
        left: 50,
        top: 50,
        fill: activeColor,
        width: 80,
        height: 80,
      });
      fabricCanvas.add(triangle);
    }
  };

  const handleColorChange = (color: string) => {
    setActiveColor(color);
    if (!fabricCanvas) return;

    const activeObject = fabricCanvas.getActiveObject();
    if (activeObject) {
      if (activeObject.type === 'textbox') {
        activeObject.set('fill', color);
      } else {
        activeObject.set('fill', color);
      }
      fabricCanvas.renderAll();
    }
  };

  const handleClear = () => {
    if (!fabricCanvas) return;
    fabricCanvas.clear();
    fabricCanvas.backgroundColor = '#ffffff';
    fabricCanvas.renderAll();
    toast('Canvas cleared!');
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !fabricCanvas) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && fabricCanvas) {
        console.log('Loading image:', e.target.result);
        FabricImage.fromURL(e.target.result as string).then((img) => {
          console.log('Image loaded successfully');
          const scale = Math.min(fabricCanvas.width! / img.width!, fabricCanvas.height! / img.height!) * 0.8;
          img.scale(scale);
          img.set({ 
            left: (fabricCanvas.width! - img.width! * scale) / 2,
            top: (fabricCanvas.height! - img.height! * scale) / 2,
            selectable: true 
          });
          fabricCanvas.add(img);
          fabricCanvas.renderAll();
          toast('Image added successfully!');
        }).catch((error) => {
          console.error('Error loading image:', error);
          toast.error('Failed to load image');
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!fabricCanvas) return;
    
    const dataUrl = fabricCanvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2
    });
    
    onSave(dataUrl);
    onClose();
    toast('Logo saved successfully!');
  };

  const colorOptions = [
    '#3b82f6', '#ef4444', '#10b981', '#f59e0b', 
    '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16',
    '#000000', '#6b7280', '#ffffff'
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed left-0 top-0 w-80 h-full bg-background border-r border-border z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">Logo Editor</h2>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Toolbar */}
        <div className="space-y-2">
          <Label>Tools</Label>
          <div className="flex flex-wrap gap-2">
            <Badge 
              variant={activeTool === 'select' ? 'default' : 'secondary'}
              className="cursor-pointer"
              onClick={() => setActiveTool('select')}
            >
              Select
            </Badge>
            <Badge 
              variant={activeTool === 'text' ? 'default' : 'secondary'}
              className="cursor-pointer flex items-center gap-1"
              onClick={() => handleToolClick('text')}
            >
              <Type className="h-3 w-3" />
              Text
            </Badge>
            <Badge 
              variant={activeTool === 'rectangle' ? 'default' : 'secondary'}
              className="cursor-pointer flex items-center gap-1"
              onClick={() => handleToolClick('rectangle')}
            >
              <Square className="h-3 w-3" />
              Rectangle
            </Badge>
            <Badge 
              variant={activeTool === 'circle' ? 'default' : 'secondary'}
              className="cursor-pointer flex items-center gap-1"
              onClick={() => handleToolClick('circle')}
            >
              <CircleIcon className="h-3 w-3" />
              Circle
            </Badge>
            <Badge 
              variant={activeTool === 'triangle' ? 'default' : 'secondary'}
              className="cursor-pointer flex items-center gap-1"
              onClick={() => handleToolClick('triangle')}
            >
              <TriangleIcon className="h-3 w-3" />
              Triangle
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Color Picker */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            Color
          </Label>
          <div className="grid grid-cols-4 gap-2">
            {colorOptions.map((color) => (
              <button
                key={color}
                className={`w-8 h-8 rounded-full border-2 ${
                  activeColor === color ? 'border-primary' : 'border-muted'
                }`}
                style={{ backgroundColor: color }}
                onClick={() => handleColorChange(color)}
              />
            ))}
          </div>
          <Input
            type="color"
            value={activeColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="w-full h-8"
          />
        </div>

        <Separator />

        {/* Actions */}
        <div className="space-y-2">
          <Button variant="outline" onClick={handleUpload} className="w-full">
            <Upload className="h-4 w-4 mr-2" />
            Upload Image
          </Button>
          <Button variant="outline" onClick={handleClear} className="w-full">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear Canvas
          </Button>
        </div>

        <Separator />

        {/* Save Button */}
        <Button onClick={handleSave} className="w-full">
          <Download className="h-4 w-4 mr-2" />
          Save Logo
        </Button>
      </div>

      {/* Canvas positioned on the right side of the panel */}
      <div className="absolute left-80 top-0 p-4">
        <div className="border border-border rounded-lg bg-white p-4">
          <canvas ref={canvasRef} className="border border-muted rounded" />
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};