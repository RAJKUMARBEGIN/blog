import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PostForm from './PostForm';
import Post from './Post';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' or 'public'

  useEffect(() => {
    fetchPosts();
  }, [activeTab]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      
      const endpoint = activeTab === 'feed' ? '/api/posts/feed' : '/api/posts/public';
      const response = await axios.get(endpoint);
      setPosts(response.data);
    } catch (error) {
      setError('Failed to fetch posts');
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostDeleted = (deletedPostId) => {
    setPosts(posts.filter(post => post._id !== deletedPostId));
  };

  return (
    <div className="container">
      <PostForm onPostCreated={handlePostCreated} />
      
      <div className="card">
        <div className="feed-tabs">
          <button
            className={`feed-tab ${activeTab === 'feed' ? 'active' : ''}`}
            onClick={() => setActiveTab('feed')}
          >
            My Feed
          </button>
          <button
            className={`feed-tab ${activeTab === 'public' ? 'active' : ''}`}
            onClick={() => setActiveTab('public')}
          >
            Public Timeline
          </button>
        </div>
        
        {error && <div className="error">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading posts...</div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
            {activeTab === 'feed' 
              ? 'No posts in your feed. Follow some users to see their posts!' 
              : 'No posts yet. Be the first to post something!'}
          </div>
        ) : (
          <div>
            {posts.map(post => (
              <Post 
                key={post._id} 
                post={post} 
                onPostDeleted={handlePostDeleted}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;