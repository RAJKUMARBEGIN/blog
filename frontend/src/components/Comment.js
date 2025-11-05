import React from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Comment = ({ comment, onCommentDeleted }) => {
  const { user } = useAuth();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await axios.delete(`/api/comments/${comment._id}`);
      if (onCommentDeleted) {
        onCommentDeleted(comment._id);
      }
    } catch (error) {
      console.error('Failed to delete comment:', error);
    }
  };

  const isOwnComment = user && comment.author._id === user._id;

  return (
    <div className="comment">
      <div className="comment-header">
        <span className="comment-author">{comment.author.name}</span>
        <span className="comment-username">@{comment.author.username}</span>
        <span className="comment-time">{formatDate(comment.createdAt)}</span>
        {isOwnComment && (
          <button 
            onClick={handleDelete} 
            className="comment-delete-btn"
            title="Delete comment"
          >
            ×
          </button>
        )}
      </div>
      
      <div className="comment-content">
        {comment.content}
      </div>
    </div>
  );
};

export default Comment;