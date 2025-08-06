import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Wand2, Sparkles, Check, X } from 'lucide-react';
import { toast } from 'sonner';

interface MemoSectionRefinerProps {
  content: string;
  onContentChange: (newContent: string) => void;
  sectionName: string;
}

export function MemoSectionRefiner({ content, onContentChange, sectionName }: MemoSectionRefinerProps) {
  const [isRefining, setIsRefining] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [refinedSuggestion, setRefinedSuggestion] = useState('');
  const [showSuggestion, setShowSuggestion] = useState(false);

  const handleRefineEntire = async () => {
    setIsRefining(true);
    toast.success(`AI is refining the entire ${sectionName} section...`);
    
    // Simulate AI refinement
    setTimeout(() => {
      setIsRefining(false);
      toast.success('Section refined successfully!');
    }, 2000);
  };

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      setSelectedText(selection.toString().trim());
      setShowSuggestion(true);
      
      // Simulate AI refinement suggestion
      setTimeout(() => {
        setRefinedSuggestion(
          `Enhanced version: ${selection.toString().trim().replace(/\b\w/g, l => l.toUpperCase())}`
        );
      }, 1000);
    }
  };

  const applySuggestion = () => {
    if (selectedText && refinedSuggestion) {
      const newContent = content.replace(selectedText, refinedSuggestion.replace('Enhanced version: ', ''));
      onContentChange(newContent);
      setShowSuggestion(false);
      setSelectedText('');
      setRefinedSuggestion('');
      toast.success('Refinement applied!');
    }
  };

  const rejectSuggestion = () => {
    setShowSuggestion(false);
    setSelectedText('');
    setRefinedSuggestion('');
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-xs">
            AI-Enhanced
          </Badge>
          <span className="text-xs text-muted-foreground">
            Select text to refine or refine entire section
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefineEntire}
          disabled={isRefining}
          className="text-blue-600 border-blue-200 hover:bg-blue-50"
        >
          {isRefining ? (
            <>
              <Sparkles className="h-4 w-4 mr-2 animate-pulse" />
              Refining...
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4 mr-2" />
              Refine Entire Section
            </>
          )}
        </Button>
      </div>
      
      <div className="relative">
        <Textarea
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          onMouseUp={handleTextSelection}
          className="min-h-[120px] resize-y"
          placeholder={`Enter ${sectionName} content...`}
        />
        
        {showSuggestion && (
          <Popover open={showSuggestion} onOpenChange={setShowSuggestion}>
            <PopoverTrigger asChild>
              <div className="absolute top-2 right-2">
                <Badge className="bg-blue-100 text-blue-700">
                  <Sparkles className="h-3 w-3 mr-1" />
                  AI Suggestion
                </Badge>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium">Original:</p>
                  <p className="text-xs text-muted-foreground bg-gray-50 p-2 rounded">
                    {selectedText}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">AI Suggestion:</p>
                  <p className="text-xs bg-blue-50 p-2 rounded">
                    {refinedSuggestion}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" onClick={applySuggestion} className="flex-1">
                    <Check className="h-3 w-3 mr-1" />
                    Apply
                  </Button>
                  <Button size="sm" variant="outline" onClick={rejectSuggestion} className="flex-1">
                    <X className="h-3 w-3 mr-1" />
                    Reject
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </div>
  );
}