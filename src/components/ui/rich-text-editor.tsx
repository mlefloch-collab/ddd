import React, { forwardRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getAISuggestedPrompts } from '@/utils/aiPrompts';
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Quote, 
  Undo, 
  Redo,
  Bot,
  Wand2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface RichTextEditorProps {
  content?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  className?: string;
  onAIPopulate?: () => Promise<string>;
  disabled?: boolean;
  fieldName?: string; // Add field name to get specific prompts
}

export const RichTextEditor = forwardRef<HTMLDivElement, RichTextEditorProps>(
  ({ content = '', onChange, placeholder, className, onAIPopulate, disabled, fieldName }, ref) => {
    const [showAIDialog, setShowAIDialog] = useState(false);
    const [aiPrompt, setAIPrompt] = useState('');
    
    const editor = useEditor({
      extensions: [
        StarterKit.configure({
          bulletList: {
            keepMarks: true,
            keepAttributes: false,
          },
          orderedList: {
            keepMarks: true,
            keepAttributes: false,
          },
        }),
      ],
      content,
      onUpdate: ({ editor }) => {
        onChange?.(editor.getHTML());
      },
      editable: !disabled,
      editorProps: {
        attributes: {
          class: cn(
            'prose prose-sm max-w-none min-h-[120px] p-3 focus:outline-none',
            'dark:prose-invert prose-headings:text-foreground prose-p:text-foreground',
            className
          ),
        },
      },
    });

    React.useEffect(() => {
      if (editor && content !== editor.getHTML()) {
        editor.commands.setContent(content);
      }
    }, [content, editor]);

    const handleAIPopulate = async () => {
      if (!aiPrompt.trim()) return;
      
      if (onAIPopulate && editor) {
        try {
          const aiContent = await onAIPopulate();
          editor.commands.setContent(aiContent);
          setShowAIDialog(false);
          setAIPrompt('');
        } catch (error) {
          console.error('Failed to populate with AI:', error);
        }
      }
    };

    if (!editor) {
      return null;
    }

    return (
      <>
        <div ref={ref} className={cn('border rounded-md', className)}>
          {!disabled && (
            <div className="border-b p-2">
              <div className="flex items-center gap-1 flex-wrap">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().toggleBold().run()}
                  className={editor.isActive('bold') ? 'bg-muted' : ''}
                >
                  <Bold className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().toggleItalic().run()}
                  className={editor.isActive('italic') ? 'bg-muted' : ''}
                >
                  <Italic className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().toggleBulletList().run()}
                  className={editor.isActive('bulletList') ? 'bg-muted' : ''}
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().toggleOrderedList().run()}
                  className={editor.isActive('orderedList') ? 'bg-muted' : ''}
                >
                  <ListOrdered className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().toggleBlockquote().run()}
                  className={editor.isActive('blockquote') ? 'bg-muted' : ''}
                >
                  <Quote className="h-4 w-4" />
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().undo().run()}
                  disabled={!editor.can().undo()}
                >
                  <Undo className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => editor.chain().focus().redo().run()}
                  disabled={!editor.can().redo()}
                >
                  <Redo className="h-4 w-4" />
                </Button>
                {onAIPopulate && (
                  <>
                    <Separator orientation="vertical" className="h-6" />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAIDialog(true)}
                      className="text-xs"
                    >
                      <Bot className="h-4 w-4 mr-1" />
                      AI Populate
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
          <EditorContent 
            editor={editor} 
            className={cn(
              'min-h-[120px]',
              disabled && 'opacity-60 cursor-not-allowed'
            )}
            placeholder={placeholder}
          />
        </div>

        {/* AI Populate Dialog */}
        <Dialog open={showAIDialog} onOpenChange={setShowAIDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>AI Content Generation</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Field: {fieldName || 'Rich Text'}</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Generate content for this field using AI assistance
                </p>
              </div>
              
              <div className="space-y-3">
                <Label className="text-sm font-medium">Suggested Prompts</Label>
                <div className="grid grid-cols-1 gap-2">
                  {getAISuggestedPrompts(fieldName || '').map((prompt, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="text-left justify-start h-auto p-3"
                      onClick={() => setAIPrompt(prompt)}
                    >
                      <div>
                        <div className="font-medium">{prompt.split(':')[0]}:</div>
                        <div className="text-sm text-muted-foreground">
                          {prompt.split(':').slice(1).join(':')}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Custom Prompt</Label>
                <Textarea
                  placeholder="Enter your custom prompt for AI generation..."
                  value={aiPrompt}
                  onChange={(e) => setAIPrompt(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowAIDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAIPopulate} disabled={!aiPrompt.trim()}>
                  <Wand2 className="h-4 w-4 mr-2" />
                  Generate Content
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }
);

RichTextEditor.displayName = 'RichTextEditor';