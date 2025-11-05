import React, { useState } from 'react';
import axios from 'axios';

const CommentForm = ({ postId, onCommentAdded }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    if (content.length > 280) {
      setError('Comment must be 280 characters or less');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const response = await axios.post(`/api/comments/post/${postId}`, { 
        content: content.trim() 
      });
      
      setContent('');
      if (onCommentAdded) {
        onCommentAdded(response.data);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  const getCharacterCount = () => {
    return content.length;
  };

  const getCharacterColor = () => {
    const count = getCharacterCount();
    if (count > 280) return 'error';
    if (count > 260) return 'warning';
    return '';
  };

  return (
    <div className="comment-form">
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            rows="2"
            style={{ resize: 'none', fontSize: '14px' }}
          />
          <div className={`char-counter ${getCharacterColor()}`}>
            {getCharacterCount()}/280
          </div>
        </div>
        
        <button 
          type="submit" 
          className="btn btn-sm" 
          disabled={loading || content.length === 0 || content.length > 280}
        >
          {loading ? 'Adding...' : 'Comment'}
        </button>
      </form>
    </div>
  );
};

export default CommentForm;