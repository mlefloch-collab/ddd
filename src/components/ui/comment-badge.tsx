import React from 'react';
import { Badge } from '@/components/ui/badge';
import { MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CommentBadgeProps {
  count: number;
  className?: string;
  onClick?: () => void;
}

export const CommentBadge: React.FC<CommentBadgeProps> = ({ 
  count, 
  className,
  onClick 
}) => {
  if (count === 0) return null;

  return (
    <Badge 
      variant="destructive" 
      className={cn(
        "cursor-pointer hover:bg-destructive/90 transition-colors flex items-center gap-1",
        className
      )}
      onClick={onClick}
    >
      <MessageSquare className="h-3 w-3" />
      {count}
    </Badge>
  );
};