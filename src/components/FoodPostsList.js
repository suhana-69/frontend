// src/components/FoodPostsList.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function FoodPostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const loggedInUserId = localStorage.getItem('userId');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/foodposts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching posts');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!token) return alert('Please login first');

    const confirmDelete = window.confirm('Are you sure you want to delete this post?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/api/foodposts/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Post deleted successfully');
      fetchPosts(); // Refresh list
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  if (loading) {
    return <p>Loading food posts...</p>;
  }

  return (
    <div>
      <h2>Available Food Posts</h2>

      {posts.length === 0 ? (
        <p>No food posts available at the moment.</p>
      ) : (
        posts.map((post) => {
          const isOwner = post.donor && post.donor._id?.toString() === loggedInUserId;
          return (
            <div
              key={post._id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '5px',
                padding: '10px',
                marginBottom: '10px'
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <p><strong>Quantity:</strong> {post.quantity}</p>
              <p><strong>Location:</strong> {post.location}</p>
              <p><strong>Status:</strong> {post.status}</p>
              <p><strong>Donor:</strong> {post.donor?.name || 'Unknown'}</p>

              {/* Only show edit/delete if current user is owner */}
              {isOwner && (
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => alert('Edit functionality coming soon')}>Edit</button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    style={{ marginLeft: '8px', color: 'red' }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
