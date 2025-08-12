import React, { useEffect, useRef, useState } from 'react';
import { Canvas as FabricCanvas, Circle, Rect, Triangle, Textbox, FabricImage } from 'fabric';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Type, Square, Circle as CircleIcon, Triangle as TriangleIcon, Download, Trash2, Palette, Upload } from 'lucide-react';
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
        img.scaleToWidth(canvas.width!);
        img.scaleToHeight(canvas.height!);
        img.set({ selectable: false });
        canvas.add(img);
        canvas.sendObjectToBack(img);
        canvas.renderAll();
      });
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
      if (e.target?.result) {
        FabricImage.fromURL(e.target.result as string).then((img) => {
          img.scaleToWidth(fabricCanvas.width!);
          img.scaleToHeight(fabricCanvas.height!);
          img.set({ selectable: false });
          fabricCanvas.add(img);
          fabricCanvas.sendObjectToBack(img);
          fabricCanvas.renderAll();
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

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Logo Editor</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-2 p-4 bg-muted/50 rounded-lg">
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
              
              <Separator orientation="vertical" className="h-6" />
              
              <Button size="sm" variant="outline" onClick={handleUpload}>
                <Upload className="h-3 w-3 mr-1" />
                Upload
              </Button>
              <Button size="sm" variant="outline" onClick={handleClear}>
                <Trash2 className="h-3 w-3 mr-1" />
                Clear
              </Button>
            </div>

            {/* Color Picker */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Color
              </Label>
              <div className="flex flex-wrap gap-2">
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
                <Input
                  type="color"
                  value={activeColor}
                  onChange={(e) => handleColorChange(e.target.value)}
                  className="w-8 h-8 p-0 border-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Canvas */}
            <div className="border border-border rounded-lg bg-white p-4 flex justify-center">
              <canvas ref={canvasRef} className="border border-muted rounded" />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Download className="h-4 w-4 mr-2" />
                Save Logo
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </>
  );
};