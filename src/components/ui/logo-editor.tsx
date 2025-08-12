import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, X, Trash2 } from 'lucide-react';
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
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(initialLogo || null);

  const handleClear = () => {
    setSelectedImage(null);
    toast('Logo removed!');
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setSelectedImage(e.target.result as string);
        toast('Logo uploaded successfully!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!selectedImage) {
      toast.error('Please upload a logo first');
      return;
    }
    
    onSave(selectedImage);
    onClose();
    toast('Logo saved successfully!');
  };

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
        {/* Current Logo Preview */}
        {selectedImage && (
          <div className="space-y-2">
            <Label>Current Logo</Label>
            <div className="border border-border rounded-lg p-4 bg-white">
              <img 
                src={selectedImage} 
                alt="Current logo" 
                className="max-w-full max-h-32 object-contain mx-auto"
              />
            </div>
          </div>
        )}

        {/* Upload Actions */}
        <div className="space-y-2">
          <Button variant="outline" onClick={handleUpload} className="w-full">
            <Upload className="h-4 w-4 mr-2" />
            {selectedImage ? 'Change Logo' : 'Upload Logo'}
          </Button>
          {selectedImage && (
            <Button variant="outline" onClick={handleClear} className="w-full">
              <Trash2 className="h-4 w-4 mr-2" />
              Remove Logo
            </Button>
          )}
        </div>

        {/* Save Button */}
        <Button onClick={handleSave} className="w-full" disabled={!selectedImage}>
          Save Logo
        </Button>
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