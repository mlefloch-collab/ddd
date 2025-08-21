import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';
import { 
  MessageSquare, 
  Send, 
  Edit3, 
  Trash2, 
  Pin,
  Clock,
  User,
  AtSign,
  Hash,
  CheckIcon,
  X
} from 'lucide-react';

interface Comment {
  id: string;
  content: string;
  author: string;
  authorInitials: string;
  timestamp: Date;
  section?: string;
  fieldName?: string;
  isPinned: boolean;
  mentions?: string[];
  hashtags?: string[];
  isEdited?: boolean;
  editTimestamp?: Date;
}

interface CommentingSystemProps {
  opportunityId: string;
  mode: 'edit' | 'view';
  section?: string;
  fieldName?: string;
}

const SECTIONS = [
  'All Sections',
  'General Information',
  'Investment Terms',
  'Fund Structure',
  'Asset Manager',
  'Financials',
  'Analysis & Scoring',
  'Timeline & Process',
  'Team & Documentation',
  'Documentation & Checklist'
];

const CommentingSystem: React.FC<CommentingSystemProps> = ({ 
  opportunityId, 
  mode, 
  section = 'all',
  fieldName
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [selectedSection, setSelectedSection] = useState('All Sections');
  const [currentUser] = useState('John Doe'); // This would come from auth context
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  const isReadonly = mode === 'view';

  useEffect(() => {
    // Load existing comments for this opportunity
    const savedComments = localStorage.getItem(`comments_${opportunityId}`);
    if (savedComments) {
      try {
        const parsed = JSON.parse(savedComments);
        const commentsWithDates = parsed.map((comment: any) => ({
          ...comment,
          timestamp: new Date(comment.timestamp),
          editTimestamp: comment.editTimestamp ? new Date(comment.editTimestamp) : undefined
        }));
        setComments(commentsWithDates);
      } catch (error) {
        console.error('Failed to load comments:', error);
        setComments([]);
      }
    }
  }, [opportunityId]);

  // Save comments to localStorage whenever they change
  useEffect(() => {
    if (comments.length > 0) {
      localStorage.setItem(`comments_${opportunityId}`, JSON.stringify(comments));
    }
  }, [comments, opportunityId]);

  const extractHashtags = (text: string): string[] => {
    const hashtagRegex = /#(\w+)/g;
    const matches = text.match(hashtagRegex);
    return matches ? matches.map(tag => tag.substring(1)) : [];
  };

  const extractMentions = (text: string): string[] => {
    const mentionRegex = /@(\w+)/g;
    const matches = text.match(mentionRegex);
    return matches ? matches.map(mention => mention.substring(1)) : [];
  };

  const formatTimestamp = (timestamp: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMinutes = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMinutes < 1) return 'now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return timestamp.toLocaleDateString();
  };

  const highlightText = (text: string): React.ReactNode => {
    const parts = text.split(/(@\w+|#\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span key={index} className="text-blue-600 font-medium">
            {part}
          </span>
        );
      } else if (part.startsWith('#')) {
        return (
          <span key={index} className="text-purple-600 font-medium">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      content: newComment.trim(),
      author: currentUser,
      authorInitials: currentUser.split(' ').map(n => n[0]).join(''),
      timestamp: new Date(),
      section: selectedSection === 'All Sections' ? 'General Information' : selectedSection,
      fieldName,
      isPinned: false,
      mentions: extractMentions(newComment),
      hashtags: extractHashtags(newComment),
      isEdited: false
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const startEdit = (comment: Comment) => {
    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  const saveEdit = (commentId: string) => {
    if (!editContent.trim()) return;

    setComments(prev => prev.map(c => 
      c.id === commentId 
        ? { 
            ...c, 
            content: editContent.trim(),
            mentions: extractMentions(editContent),
            hashtags: extractHashtags(editContent),
            isEdited: true,
            editTimestamp: new Date()
          } 
        : c
    ));
    setEditingId(null);
    setEditContent('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  const deleteComment = (commentId: string) => {
    setComments(prev => prev.filter(c => c.id !== commentId));
  };

  const togglePin = (commentId: string) => {
    setComments(prev => prev.map(c => 
      c.id === commentId ? { ...c, isPinned: !c.isPinned } : c
    ));
  };

  const sortedComments = [...comments].sort((a, b) => {
    // Pinned comments first
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    // Then by date (newest first)
    return b.timestamp.getTime() - a.timestamp.getTime();
  });

  const filteredComments = sortedComments.filter(comment => {
    if (selectedSection === 'All Sections') return true;
    return comment.section === selectedSection;
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      addComment();
    }
  };

  const pinnedCount = comments.filter(c => c.isPinned).length;
  const totalCount = comments.length;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Comments
          </CardTitle>
          <div className="flex items-center gap-2">
            {pinnedCount > 0 && (
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                <Pin className="h-3 w-3 mr-1" />
                {pinnedCount} pinned
              </Badge>
            )}
            <Badge variant="outline">
              {totalCount} total
            </Badge>
          </div>
        </div>
        
        {/* Section Filter */}
        <div className="flex items-center gap-2">
          <Select value={selectedSection} onValueChange={setSelectedSection}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Filter by section" />
            </SelectTrigger>
            <SelectContent>
              {SECTIONS.map((sectionName) => (
                <SelectItem key={sectionName} value={sectionName}>
                  {sectionName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* New Comment Input */}
        {!isReadonly && (
          <div className="space-y-3">
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a comment... Use @mention to tag users and #hashtag to categorize"
              className="min-h-[80px] resize-none"
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Press Ctrl+Enter to post • {newComment.length}/500 characters
              </p>
              <Button 
                onClick={addComment} 
                disabled={!newComment.trim() || newComment.length > 500}
                size="sm"
              >
                <Send className="h-4 w-4 mr-2" />
                Post Comment
              </Button>
            </div>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-3">
          {filteredComments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">No comments yet</p>
              <p className="text-sm">
                {isReadonly 
                  ? "Comments will appear here when team members add them"
                  : "Be the first to start the conversation"
                }
              </p>
            </div>
          ) : (
            filteredComments.map((comment) => (
              <div
                key={comment.id}
                className={cn(
                  "p-4 rounded-lg border transition-all hover:shadow-md",
                  comment.isPinned 
                    ? "bg-yellow-50 border-yellow-200" 
                    : "bg-card"
                )}
              >
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">
                      {comment.authorInitials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-sm">
                        {comment.author}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatTimestamp(comment.timestamp)}
                      </div>
                      {comment.isEdited && (
                        <Badge variant="outline" className="text-xs">
                          edited
                        </Badge>
                      )}
                      {comment.isPinned && (
                        <Pin className="h-3 w-3 text-yellow-600" />
                      )}
                    </div>

                    {/* Comment Content */}
                    {editingId === comment.id ? (
                      <div className="space-y-2">
                        <Textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          className="min-h-[60px] text-sm"
                        />
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            onClick={() => saveEdit(comment.id)}
                            disabled={!editContent.trim()}
                          >
                            <CheckIcon className="h-3 w-3 mr-1" />
                            Save
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={cancelEdit}
                          >
                            <X className="h-3 w-3 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed">
                        {highlightText(comment.content)}
                      </p>
                    )}

                    {/* Tags and Badges */}
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {comment.section && (
                        <Badge variant="secondary" className="text-xs">
                          {comment.section}
                        </Badge>
                      )}
                      {comment.fieldName && (
                        <Badge variant="outline" className="text-xs">
                          {comment.fieldName}
                        </Badge>
                      )}
                      {comment.hashtags && comment.hashtags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs bg-purple-50 text-purple-700">
                          <Hash className="h-2 w-2 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                      {comment.mentions && comment.mentions.map((mention) => (
                        <Badge key={mention} variant="outline" className="text-xs bg-blue-50 text-blue-700">
                          <AtSign className="h-2 w-2 mr-1" />
                          {mention}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {!isReadonly && (
                    <div className="flex items-center gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => togglePin(comment.id)}
                        className={cn(
                          "h-8 w-8 p-0",
                          comment.isPinned && "text-yellow-600"
                        )}
                      >
                        <Pin className="h-3 w-3" />
                      </Button>
                      
                      {comment.author === currentUser && (
                        <>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => startEdit(comment)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit3 className="h-3 w-3" />
                          </Button>
                          
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Comment</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete this comment? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => deleteComment(comment.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CommentingSystem;
