import React, { useState } from 'react';
import axios from 'axios';

const PostForm = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Post content cannot be empty');
      return;
    }

    if (content.length > 280) {
      setError('Post must be 280 characters or less');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const response = await axios.post('/api/posts', { content: content.trim() });
      
      setContent('');
      if (onPostCreated) {
        onPostCreated(response.data);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create post');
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
    <div className="card">
      <h3>What's happening?</h3>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts..."
            rows="3"
            style={{ resize: 'none' }}
          />
          <div className={`char-counter ${getCharacterColor()}`}>
            {getCharacterCount()}/280
          </div>
        </div>
        
        <button 
          type="submit" 
          className="btn" 
          disabled={loading || content.length === 0 || content.length > 280}
        >
          {loading ? 'Posting...' : 'Post'}
        </button>
      </form>
    </div>
  );
};

export default PostForm;