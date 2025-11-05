import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import CommentList from './CommentList';

const Post = ({ post, onPostDeleted }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [loading, setLoading] = useState(false);
  const [showComments, setShowComments] = useState(false);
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

  const handleLike = async () => {
    if (loading) return;
    
    try {
      setLoading(true);
      const response = await axios.post(`/api/posts/${post._id}/like`);
      setLiked(response.data.liked);
      setLikesCount(response.data.likesCount);
    } catch (error) {
      console.error('Failed to like/unlike post:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await axios.delete(`/api/posts/${post._id}`);
      if (onPostDeleted) {
        onPostDeleted(post._id);
      }
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

  const isOwnPost = user && post.author._id === user._id;

  return (
    <div className="post">
      <div className="post-header">
        <span className="post-author">{post.author.name}</span>
        <span className="post-username">@{post.author.username}</span>
        <span className="post-time">{formatDate(post.createdAt)}</span>
      </div>
      
      <div className="post-content">
        {post.content}
      </div>
      
      <div className="post-actions">
        <button 
          onClick={handleLike}
          className={liked ? 'liked' : ''}
          disabled={loading}
        >
          ♥ {likesCount}
        </button>
        
        <button 
          onClick={() => setShowComments(!showComments)}
          style={{ color: showComments ? '#1da1f2' : '#666' }}
        >
          💬 {post.commentsCount || 0}
        </button>
        
        {isOwnPost && (
          <button onClick={handleDelete} style={{ color: '#dc3545' }}>
            Delete
          </button>
        )}
      </div>
      
      <CommentList 
        postId={post._id} 
        isVisible={showComments}
      />
    </div>
  );
};

export default Post;