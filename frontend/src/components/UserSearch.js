import React, { useState } from 'react';
import axios from 'axios';

const UserSearch = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [followStates, setFollowStates] = useState({});

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(`/api/users/search?q=${encodeURIComponent(query)}`);
      setSearchResults(response.data);
      
      // Check following status for each user
      const followingStates = {};
      for (const user of response.data) {
        try {
          const statusResponse = await axios.get(`/api/users/${user._id}/following-status`);
          followingStates[user._id] = statusResponse.data.following;
        } catch (error) {
          followingStates[user._id] = false;
        }
      }
      setFollowStates(followingStates);
    } catch (error) {
      console.error('Search failed:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (userId, isCurrentlyFollowing) => {
    try {
      const endpoint = isCurrentlyFollowing ? 'unfollow' : 'follow';
      await axios.post(`/api/users/${userId}/${endpoint}`);
      
      setFollowStates(prev => ({
        ...prev,
        [userId]: !isCurrentlyFollowing
      }));
    } catch (error) {
      console.error('Follow/unfollow failed:', error);
    }
  };

  const handleInputChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    // Debounce search
    const timeoutId = setTimeout(() => {
      handleSearch(query);
    }, 300);
    
    return () => clearTimeout(timeoutId);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3>Search Users</h3>
        <button onClick={onClose} className="btn btn-secondary btn-sm">
          Close
        </button>
      </div>
      
      <div className="search-container">
        <div className="form-group">
          <input
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            placeholder="Search by username or name..."
            autoFocus
          />
        </div>
        
        {loading && <div className="loading">Searching...</div>}
        
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map(user => (
              <div key={user._id} className="user-item">
                <div className="user-info">
                  <h4>@{user.username}</h4>
                  <p>{user.name}</p>
                  {user.bio && <p style={{ fontSize: '12px', color: '#999' }}>{user.bio}</p>}
                  <p style={{ fontSize: '12px', color: '#666' }}>
                    {user.followers} followers • {user.following} following • {user.postsCount} posts
                  </p>
                </div>
                <button
                  onClick={() => handleFollow(user._id, followStates[user._id])}
                  className={`btn btn-sm ${followStates[user._id] ? 'btn-secondary' : ''}`}
                >
                  {followStates[user._id] ? 'Unfollow' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
        )}
        
        {searchQuery && !loading && searchResults.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
            No users found for "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  );
};

export default UserSearch;