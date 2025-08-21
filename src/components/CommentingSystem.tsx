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
  Hash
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
}

interface CommentingSystemProps {
  opportunityId: string;
  mode: 'edit' | 'view';
  section?: string;
  fieldName?: string;
}

const SECTIONS = [
  'Overview',
  'Investment Terms',
  'Market Analysis',
  'Due Diligence',
  'Team Assessment',
  'Risk Analysis',
  'Financial Projections',
  'Exit Strategy'
];

const CommentingSystem: React.FC<CommentingSystemProps> = ({ 
  opportunityId, 
  mode, 
  section = 'all',
  fieldName
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [selectedSection, setSelectedSection] = useState(section);
  const [currentUser] = useState('John Doe'); // This would come from auth context

  const isReadonly = mode === 'view';

  useEffect(() => {
    // Load existing comments for this opportunity
    const savedComments = localStorage.getItem(`comments_${opportunityId}`);
    if (savedComments) {
      try {
        const parsed = JSON.parse(savedComments);
        const commentsWithDates = parsed.map((comment: any) => ({
          ...comment,
          timestamp: new Date(comment.timestamp)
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

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      content: newComment.trim(),
      author: currentUser,
      authorInitials: currentUser.split(' ').map(n => n[0]).join(''),
      timestamp: new Date(),
      section: selectedSection === 'all' ? 'General' : selectedSection,
      fieldName,
      isPinned: false,
      mentions: extractMentions(newComment),
      hashtags: extractHashtags(newComment)
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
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
    if (selectedSection === 'all') return true;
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
    </Card>
  );
};

export default CommentingSystem;
