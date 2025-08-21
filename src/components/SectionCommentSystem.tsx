import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  MessageSquare, 
  Plus, 
  User, 
  Clock, 
  CheckCircle, 
  Circle, 
  X 
} from 'lucide-react';

export interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: Date;
  resolved: boolean;
  sectionName: string;
  fieldName?: string;
}

interface SectionCommentSystemProps {
  selectedSection: string | null;
  comments: Record<string, Comment[]>;
  onAddComment: (sectionName: string, text: string, fieldName?: string) => void;
  onToggleResolved: (sectionName: string, commentId: string) => void;
  onDeleteComment: (sectionName: string, commentId: string) => void;
  selectedField?: string | null;
}

export const SectionCommentSystem: React.FC<SectionCommentSystemProps> = ({
  selectedSection,
  comments,
  onAddComment,
  onToggleResolved,
  onDeleteComment,
  selectedField
}) => {
  const [newCommentText, setNewCommentText] = React.useState('');

  const currentSectionComments = selectedSection ? (comments[selectedSection] || []) : [];
  const allComments = Object.values(comments).flat();

  const handleAddComment = () => {
    if (newCommentText.trim() && selectedSection) {
      onAddComment(selectedSection, newCommentText.trim(), selectedField || undefined);
      setNewCommentText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleAddComment();
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center space-x-2">
        <MessageSquare className="h-4 w-4" />
        <h3 className="font-semibold">Section Comments</h3>
      </div>

      {selectedSection && (
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
          <p className="text-sm text-blue-700 font-medium">
            Commenting on: {selectedSection}
          </p>
        </div>
      )}

      {/* Add Comment */}
      <div className="space-y-3">
        <Textarea
          placeholder="Add a comment about this section..."
          className="min-h-[80px]"
          value={newCommentText}
          onChange={(e) => setNewCommentText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-500">Press Ctrl+Enter to add comment</p>
          <Button 
            size="sm"
            onClick={handleAddComment}
            disabled={!newCommentText.trim() || !selectedSection}
          >
            <Plus className="h-3 w-3 mr-1" />
            Add
          </Button>
        </div>
      </div>

      {/* Comments on this section */}
      {selectedSection && currentSectionComments.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-sm">
            Comments on this section ({currentSectionComments.length})
          </h4>
          {currentSectionComments.map((comment) => (
            <div key={comment.id} className="bg-gray-50 rounded-lg p-3 border">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <User className="h-3 w-3" />
                  <span>{comment.author}</span>
                  <Clock className="h-3 w-3" />
                  <span>{comment.timestamp.toLocaleString()}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteComment(selectedSection, comment.id)}
                  className="h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              <p className="text-sm mt-2">{comment.text}</p>
              <div className="flex items-center justify-between mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onToggleResolved(selectedSection, comment.id)}
                  className={`text-xs ${comment.resolved ? 'text-green-600' : 'text-gray-600'}`}
                >
                  {comment.resolved ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Resolved
                    </>
                  ) : (
                    <>
                      <Circle className="h-3 w-3 mr-1" />
                      Mark as resolved
                    </>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All Comments */}
      <div className="space-y-3">
        <h4 className="font-medium text-sm">All Comments ({allComments.length})</h4>
        {allComments.length === 0 ? (
          <p className="text-sm text-gray-500">No comments yet</p>
        ) : (
          allComments.map((comment) => (
            <div key={`${comment.sectionName}-${comment.id}`} className="text-sm border-l-2 border-gray-200 pl-3">
              <div className="font-medium text-gray-900">{comment.sectionName}</div>
              <div className="text-gray-600">{comment.text}</div>
              <div className="text-xs text-gray-400 mt-1 flex items-center space-x-2">
                <span>{comment.author}</span>
                <span>•</span>
                <span>{comment.timestamp.toLocaleDateString()}</span>
                {comment.resolved && (
                  <>
                    <span>•</span>
                    <span className="text-green-600 flex items-center">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Resolved
                    </span>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};