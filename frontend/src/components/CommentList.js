import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Comment from './Comment';
import CommentForm from './CommentForm';

const CommentList = ({ postId, isVisible }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isVisible) {
      fetchComments();
    }
  }, [isVisible, postId]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await axios.get(`/api/comments/post/${postId}`);
      setComments(response.data);
    } catch (error) {
      setError('Failed to load comments');
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentAdded = (newComment) => {
    setComments([...comments, newComment]);
  };

  const handleCommentDeleted = (deletedCommentId) => {
    setComments(comments.filter(comment => comment._id !== deletedCommentId));
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="comments-section">
      <CommentForm postId={postId} onCommentAdded={handleCommentAdded} />
      
      {error && <div className="error">{error}</div>}
      
      {loading ? (
        <div className="loading">Loading comments...</div>
      ) : comments.length === 0 ? (
        <div className="no-comments">
          No comments yet. Be the first to comment!
        </div>
      ) : (
        <div className="comments-list">
          {comments.map(comment => (
            <Comment 
              key={comment._id} 
              comment={comment} 
              onCommentDeleted={handleCommentDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentList;