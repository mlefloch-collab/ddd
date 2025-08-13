import React, { forwardRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableHeader } from '@tiptap/extension-table-header';
import { TableCell } from '@tiptap/extension-table-cell';
import { Link } from '@tiptap/extension-link';
import { Image } from '@tiptap/extension-image';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { getAISuggestedPrompts } from '@/utils/aiPrompts';
import { OPPORTUNITY_FIELDS } from '@/config/opportunityFields';
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Quote, 
  Undo, 
  Redo,
  Bot,
  Wand2,
  Plus,
  Link as LinkIcon,
  Image as ImageIcon,
  Table as TableIcon,
  FileText,
  Tag,
  AlertCircle,
  Minus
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
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [showTableDialog, setShowTableDialog] = useState(false);
  const [showFieldsDialog, setShowFieldsDialog] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);
  const [fieldSearch, setFieldSearch] = useState('');
    
    const editor = useEditor({
      extensions: [
        StarterKit.configure({
          bulletList: {
            keepMarks: true,
            keepAttributes: false,
            HTMLAttributes: {
              class: 'list-disc list-inside ml-4',
            },
          },
          orderedList: {
            keepMarks: true,
            keepAttributes: false,
            HTMLAttributes: {
              class: 'list-decimal list-inside ml-4',
            },
          },
          listItem: {
            HTMLAttributes: {
              class: 'mb-1',
            },
          },
          // Disable the built-in link to avoid duplicates
          link: false,
        }),
        Table.configure({
          resizable: true,
          HTMLAttributes: {
            class: 'border-collapse border border-black',
          },
        }),
        TableRow.configure({
          HTMLAttributes: {
            class: 'border border-black',
          },
        }),
        TableHeader.configure({
          HTMLAttributes: {
            class: 'border border-black bg-gray-100 font-bold p-2',
          },
        }),
        TableCell.configure({
          HTMLAttributes: {
            class: 'border border-black p-2',
          },
        }),
        Link.configure({
          openOnClick: false,
          HTMLAttributes: {
            class: 'text-blue-600 underline',
          },
        }),
        Image.configure({
          HTMLAttributes: {
            class: 'max-w-full h-auto rounded',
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

    const handleAddLink = () => {
      if (linkUrl && editor) {
        if (linkText) {
          editor.chain().focus().insertContent(`<a href="${linkUrl}">${linkText}</a>`).run();
        } else {
          editor.chain().focus().setLink({ href: linkUrl }).run();
        }
        setLinkUrl('');
        setLinkText('');
        setShowLinkDialog(false);
      }
    };

    const handleAddImage = () => {
      if (imageUrl && editor) {
        editor.chain().focus().setImage({ src: imageUrl, alt: imageAlt || 'Image' }).run();
        setImageUrl('');
        setImageAlt('');
        setShowImageDialog(false);
      }
    };

    const handleCreateTable = () => {
      if (editor && tableRows > 0 && tableCols > 0) {
        editor.chain().focus().insertTable({ 
          rows: tableRows, 
          cols: tableCols, 
          withHeaderRow: true 
        }).run();
        setShowTableDialog(false);
      }
    };

    const insertField = (fieldName: string, fieldLabel: string) => {
      if (editor) {
        editor.chain().focus().insertContent(`<span class="field-placeholder" style="background: #e0f2fe; padding: 2px 6px; border-radius: 3px; font-weight: 500; color: #0277bd;">{{${fieldName}}}</span>`).run();
        setShowFieldsDialog(false);
        setFieldSearch('');
      }
    };

    const insertCalloutBox = () => {
      if (editor) {
        editor.chain().focus().insertContent(`
          <div style="background: #f3f4f6; border-left: 4px solid #3b82f6; padding: 12px; margin: 8px 0; border-radius: 4px;">
            <strong>Note:</strong> Add your callout content here
          </div>
        `).run();
      }
    };

    const insertDividerLine = () => {
      if (editor) {
        editor.chain().focus().setHorizontalRule().run();
      }
    };

    // Filter fields based on search
    const filteredFields = OPPORTUNITY_FIELDS.filter(field =>
      field.label.toLowerCase().includes(fieldSearch.toLowerCase()) ||
      field.name.toLowerCase().includes(fieldSearch.toLowerCase()) ||
      field.section.toLowerCase().includes(fieldSearch.toLowerCase())
    );

    if (!editor) {
      return null;
    }

    return (
      <>
        <div className={cn('border rounded-md', className)}>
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
                
                {/* Insert Elements Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Insert
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56">
                    <DropdownMenuItem onClick={() => setShowImageDialog(true)}>
                      <ImageIcon className="h-4 w-4 mr-2" />
                      Image or file
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setShowLinkDialog(true)}>
                      <LinkIcon className="h-4 w-4 mr-2" />
                      Link
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setShowTableDialog(true)}>
                      <TableIcon className="h-4 w-4 mr-2" />
                      Table
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => editor.chain().focus().insertContent('<div class="template-placeholder" style="background: #fef3c7; padding: 8px; border-radius: 4px; margin: 4px 0;">Template content here</div>').run()}>
                      <FileText className="h-4 w-4 mr-2" />
                      Template
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => editor.chain().focus().insertContent('<div class="snippet" style="background: #f0f9ff; padding: 8px; border-radius: 4px; margin: 4px 0; font-family: monospace;">Code snippet</div>').run()}>
                      <Tag className="h-4 w-4 mr-2" />
                      Snippet
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={insertCalloutBox}>
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Callout box
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={insertDividerLine}>
                      <Minus className="h-4 w-4 mr-2" />
                      Divider line
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                
                {/* Opportunity Fields Button */}
                <Popover open={showFieldsDialog} onOpenChange={setShowFieldsDialog}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                    >
                      <Tag className="h-4 w-4 mr-1" />
                      Fields
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Search opportunity fields..." 
                        value={fieldSearch}
                        onValueChange={setFieldSearch}
                      />
                      <CommandEmpty>No fields found.</CommandEmpty>
                      <CommandList className="max-h-[300px]">
                        <CommandGroup>
                          {filteredFields.map((field) => (
                            <CommandItem
                              key={field.name}
                              onSelect={() => insertField(field.name, field.label)}
                              className="cursor-pointer"
                            >
                              <div className="flex flex-col">
                                <span className="font-medium">{field.label}</span>
                                <span className="text-xs text-muted-foreground">
                                  {field.section} • {field.name}
                                </span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                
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

        {/* Link Dialog */}
        <Dialog open={showLinkDialog} onOpenChange={setShowLinkDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add Link</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="linkUrl">URL</Label>
                <Input
                  id="linkUrl"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://example.com"
                />
              </div>
              <div>
                <Label htmlFor="linkText">Link Text (optional)</Label>
                <Input
                  id="linkText"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  placeholder="Link text"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowLinkDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddLink}>
                  Add Link
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Image Dialog */}
        <Dialog open={showImageDialog} onOpenChange={setShowImageDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add Image</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div>
                <Label htmlFor="imageAlt">Alt Text</Label>
                <Input
                  id="imageAlt"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Image description"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowImageDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddImage}>
                  Add Image
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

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

        {/* Table Creation Dialog */}
        <Dialog open={showTableDialog} onOpenChange={setShowTableDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create Table</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="tableRows">Number of Rows</Label>
                <Input
                  id="tableRows"
                  type="number"
                  min="1"
                  max="20"
                  value={tableRows}
                  onChange={(e) => setTableRows(parseInt(e.target.value) || 1)}
                  placeholder="3"
                />
              </div>
              <div>
                <Label htmlFor="tableCols">Number of Columns</Label>
                <Input
                  id="tableCols"
                  type="number"
                  min="1"
                  max="10"
                  value={tableCols}
                  onChange={(e) => setTableCols(parseInt(e.target.value) || 1)}
                  placeholder="3"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowTableDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateTable}>
                  Create Table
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