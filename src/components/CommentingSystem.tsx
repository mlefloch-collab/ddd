import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  CheckCircle,
  Reply,
  RotateCcw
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
  edited?: boolean;
  editedAt?: Date;
  isResolved?: boolean;
  resolvedBy?: string;
  resolvedAt?: Date;
  parentId?: string; // For threaded replies
  replies?: Comment[];
}

interface CommentingSystemProps {
  opportunityId: string;
  currentUser?: string;
  mode?: 'edit' | 'view';
  sectionId?: string; // To filter comments by section
  onCommentCountChange?: (sectionId: string, unresolvedCount: number) => void;
}

const SECTIONS = [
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

// Mock comments data
const MOCK_COMMENTS: Comment[] = [
  {
    id: 'comment_1',
    content: 'The target IRR looks optimistic. We should validate these projections against comparable investments in our portfolio.',
    author: 'Sarah Johnson',
    authorInitials: 'SJ',
    timestamp: new Date('2024-01-15T10:30:00'),
    section: 'Investment Terms',
    fieldName: 'targetIRR',
    isPinned: true,
    mentions: ['John Smith'],
    isResolved: false,
    replies: [
      {
        id: 'reply_1',
        content: 'I agree. I\'ve pulled some comparable data - will share by EOD.',
        author: 'John Smith',
        authorInitials: 'JS',
        timestamp: new Date('2024-01-15T14:20:00'),
        section: 'Investment Terms',
        parentId: 'comment_1',
        isPinned: false,
        isResolved: false
      }
    ]
  },
  {
    id: 'comment_2', 
    content: 'Due diligence report looks comprehensive. Legal review is still pending - expecting completion by end of week.',
    author: 'Michael Chen',
    authorInitials: 'MC',
    timestamp: new Date('2024-01-14T15:45:00'),
    section: 'Documentation & Checklist',
    isPinned: false,
    isResolved: true,
    resolvedBy: 'Michael Chen',
    resolvedAt: new Date('2024-01-16T09:15:00')
  },
  {
    id: 'comment_3',
    content: 'Risk assessment section needs more detail on market concentration risk.',
    author: 'Alex Rivera',
    authorInitials: 'AR',
    timestamp: new Date('2024-01-16T11:30:00'),
    section: 'Analysis & Scoring',
    isPinned: false,
    isResolved: false
  }
];

export const CommentingSystem = ({ 
  opportunityId, 
  currentUser = 'Current User',
  mode = 'edit',
  sectionId,
  onCommentCountChange
}: CommentingSystemProps) => {
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>(sectionId || 'all');
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  const isReadonly = false; // Always allow comments

  const filteredComments = comments.filter(comment => 
    !comment.parentId && (selectedSection === 'all' || comment.section === selectedSection)
  );

  const sortedComments = [...filteredComments].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return b.timestamp.getTime() - a.timestamp.getTime();
  });

  // Calculate unresolved comments count for this section
  const unresolvedCount = React.useMemo(() => {
    const allCommentsInSection = comments.filter(comment => 
      selectedSection === 'all' || comment.section === selectedSection
    );
    return allCommentsInSection.filter(comment => !comment.isResolved).length;
  }, [comments, selectedSection]);

  // Notify parent component of unresolved count changes
  React.useEffect(() => {
    if (onCommentCountChange && sectionId && selectedSection !== 'all') {
      onCommentCountChange(selectedSection, unresolvedCount);
    }
  }, [unresolvedCount, selectedSection, sectionId, onCommentCountChange]);

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: `comment_${Date.now()}`,
      content: newComment.trim(),
      author: currentUser,
      authorInitials: currentUser.split(' ').map(n => n[0]).join(''),
      timestamp: new Date(),
      section: selectedSection === 'all' ? undefined : selectedSection,
      isPinned: false,
      mentions: extractMentions(newComment),
      isResolved: false,
      replies: []
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  const addReply = (parentId: string) => {
    if (!replyContent.trim()) return;

    const reply: Comment = {
      id: `reply_${Date.now()}`,
      content: replyContent.trim(),
      author: currentUser,
      authorInitials: currentUser.split(' ').map(n => n[0]).join(''),
      timestamp: new Date(),
      section: selectedSection === 'all' ? undefined : selectedSection,
      parentId,
      isPinned: false,
      mentions: extractMentions(replyContent),
      isResolved: false
    };

    setComments(prev => {
      const updated = prev.map(comment => {
        if (comment.id === parentId) {
          return {
            ...comment,
            replies: [...(comment.replies || []), reply]
          };
        }
        return comment;
      });
      return updated;
    });

    setReplyContent('');
    setReplyingTo(null);
  };

  const extractMentions = (text: string): string[] => {
    const mentionRegex = /@(\w+)/g;
    const mentions = [];
    let match;
    while ((match = mentionRegex.exec(text)) !== null) {
      mentions.push(match[1]);
    }
    return mentions;
  };

  const togglePin = (commentId: string) => {
    setComments(comments.map(comment =>
      comment.id === commentId 
        ? { ...comment, isPinned: !comment.isPinned }
        : comment
    ));
  };

  const toggleResolve = (commentId: string) => {
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          isResolved: !comment.isResolved,
          resolvedBy: !comment.isResolved ? currentUser : undefined,
          resolvedAt: !comment.isResolved ? new Date() : undefined
        };
      }
      return comment;
    }));
  };

  const deleteComment = (commentId: string) => {
    setComments(comments.filter(comment => comment.id !== commentId));
  };

  const startEdit = (commentId: string, content: string) => {
    setEditingComment(commentId);
    setEditContent(content);
  };

  const saveEdit = () => {
    if (!editContent.trim() || !editingComment) return;

    setComments(comments.map(comment =>
      comment.id === editingComment
        ? { 
            ...comment, 
            content: editContent.trim(),
            edited: true,
            editedAt: new Date(),
            mentions: extractMentions(editContent)
          }
        : comment
    ));

    setEditingComment(null);
    setEditContent('');
  };

  const cancelEdit = () => {
    setEditingComment(null);
    setEditContent('');
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 24 * 60) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return timestamp.toLocaleDateString();
    }
  };

  const pinnedCount = comments.filter(c => c.isPinned && !c.parentId).length;
  const totalCount = comments.filter(c => !c.parentId).length;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Comments & Notes
            <Badge variant="outline">{totalCount}</Badge>
            {unresolvedCount > 0 && (
              <Badge variant="destructive">
                {unresolvedCount} unresolved
              </Badge>
            )}
            {pinnedCount > 0 && (
              <Badge variant="secondary">
                <Pin className="h-3 w-3 mr-1" />
                {pinnedCount} pinned
              </Badge>
            )}
          </div>
          <Select value={selectedSection} onValueChange={setSelectedSection}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-background border shadow-md z-50">
              <SelectItem value="all">All Sections</SelectItem>
              {SECTIONS.map(section => (
                <SelectItem key={section} value={section}>
                  {section}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* New Comment Input */}
        {!isReadonly && (
          <div className="space-y-3">
            <div className="flex gap-3">
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback className="text-xs">
                  {currentUser.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment... Use @username to mention someone"
                  rows={3}
                  className="resize-none"
                />
                <div className="flex justify-between items-center">
                  <div className="text-xs text-muted-foreground">
                    <Hash className="h-3 w-3 inline mr-1" />
                    Use @username to mention, #hashtag for topics
                  </div>
                  <Button 
                    onClick={addComment}
                    disabled={!newComment.trim()}
                    size="sm"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-4">
          {sortedComments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No comments yet</p>
              <p className="text-sm">Start a conversation about this opportunity</p>
            </div>
          ) : (
            sortedComments.map(comment => (
              <div key={comment.id} className="space-y-3">
                <div 
                  className={cn(
                    "flex gap-3 p-3 rounded-lg border bg-card",
                    comment.isPinned && "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800",
                    comment.isResolved && "opacity-60 bg-muted/50"
                  )}
                >
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarFallback className="text-xs">
                      {comment.authorInitials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{comment.author}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTimestamp(comment.timestamp)}
                          {comment.edited && (
                            <span className="text-xs">(edited {formatTimestamp(comment.editedAt!)})</span>
                          )}
                        </span>
                        {comment.section && (
                          <Badge variant="outline" className="text-xs">
                            {comment.section}
                          </Badge>
                        )}
                        {comment.fieldName && (
                          <Badge variant="secondary" className="text-xs">
                            {comment.fieldName}
                          </Badge>
                        )}
                        {comment.isPinned && (
                          <Pin className="h-3 w-3 text-yellow-600" />
                        )}
                        {comment.isResolved && (
                          <Badge variant="outline" className="text-xs text-green-600 border-green-600">
                            <CheckCircle className="h-2 w-2 mr-1" />
                            Resolved
                          </Badge>
                        )}
                      </div>
                      
                      {!isReadonly && (
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleResolve(comment.id)}
                            className="h-6 w-6 p-0"
                            title={comment.isResolved ? "Reopen comment" : "Resolve comment"}
                          >
                            {comment.isResolved ? (
                              <RotateCcw className="h-3 w-3 text-muted-foreground" />
                            ) : (
                              <CheckCircle className="h-3 w-3 text-green-600" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => togglePin(comment.id)}
                            className="h-6 w-6 p-0"
                          >
                            <Pin className={cn(
                              "h-3 w-3",
                              comment.isPinned ? "text-yellow-600" : "text-muted-foreground"
                            )} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => startEdit(comment.id, comment.content)}
                            className="h-6 w-6 p-0"
                          >
                            <Edit3 className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteComment(comment.id)}
                            className="h-6 w-6 p-0"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                    </div>
                    
                    {editingComment === comment.id ? (
                      <div className="space-y-2">
                        <Textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          rows={3}
                          className="resize-none"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={saveEdit}>Save</Button>
                          <Button size="sm" variant="outline" onClick={cancelEdit}>Cancel</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-sm">
                        {comment.content.split(/(@\w+|#\w+)/).map((part, index) => {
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
                          } else {
                            return <span key={index}>{part}</span>;
                          }
                        })}
                      </div>
                    )}
                    
                    {comment.mentions && comment.mentions.length > 0 && (
                      <div className="flex gap-1">
                        {comment.mentions.map(mention => (
                          <Badge key={mention} variant="outline" className="text-xs">
                            <AtSign className="h-2 w-2 mr-1" />
                            {mention}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {comment.isResolved && comment.resolvedBy && (
                      <div className="text-xs text-muted-foreground">
                        Resolved by {comment.resolvedBy} {comment.resolvedAt && formatTimestamp(comment.resolvedAt)}
                      </div>
                    )}

                    {/* Reply button */}
                    {!isReadonly && !comment.isResolved && (
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                          className="h-6 text-xs"
                        >
                          <Reply className="h-3 w-3 mr-1" />
                          Reply
                        </Button>
                      </div>
                    )}

                    {/* Reply input */}
                    {replyingTo === comment.id && (
                      <div className="mt-3 ml-4 space-y-2">
                        <div className="flex gap-2">
                          <Avatar className="h-6 w-6 mt-1">
                            <AvatarFallback className="text-xs">
                              {currentUser.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <Textarea
                              value={replyContent}
                              onChange={(e) => setReplyContent(e.target.value)}
                              placeholder="Write a reply..."
                              rows={2}
                              className="resize-none text-sm"
                            />
                            <div className="flex gap-2 mt-2">
                              <Button 
                                size="sm" 
                                onClick={() => addReply(comment.id)}
                                disabled={!replyContent.trim()}
                              >
                                Reply
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setReplyingTo(null);
                                  setReplyContent('');
                                }}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Render replies */}
                {comment.replies && comment.replies.length > 0 && (
                  <div className="ml-8 space-y-3">
                    {comment.replies.map(reply => (
                      <div 
                        key={reply.id}
                        className={cn(
                          "flex gap-3 p-3 rounded-lg border bg-card/50",
                          reply.isResolved && "opacity-60 bg-muted/30"
                        )}
                      >
                        <Avatar className="h-6 w-6 mt-1">
                          <AvatarFallback className="text-xs">
                            {reply.authorInitials}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">{reply.author}</span>
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatTimestamp(reply.timestamp)}
                              </span>
                            </div>
                            
                            {!isReadonly && (
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => deleteComment(reply.id)}
                                  className="h-5 w-5 p-0"
                                >
                                  <Trash2 className="h-2 w-2" />
                                </Button>
                              </div>
                            )}
                          </div>
                          
                          <div className="text-sm">
                            {reply.content.split(/(@\w+|#\w+)/).map((part, index) => {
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
                              } else {
                                return <span key={index}>{part}</span>;
                              }
                            })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};