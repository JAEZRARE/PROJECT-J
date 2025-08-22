import React, { useState } from 'react';
import EnhancedPostCard from './EnhancedPostCard';
import { enhancedPosts } from '../data/enhancedMock';

const EnhancedFeed = () => {
  const [posts] = useState(enhancedPosts);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [savedPosts, setSavedPosts] = useState(new Set());

  const handleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
    }
    setLikedPosts(newLikedPosts);
  };

  const handleSave = (postId) => {
    const newSavedPosts = new Set(savedPosts);
    if (newSavedPosts.has(postId)) {
      newSavedPosts.delete(postId);
    } else {
      newSavedPosts.add(postId);
    }
    setSavedPosts(newSavedPosts);
  };

  const handleShare = (postId) => {
    // Share functionality
    console.log('Sharing post:', postId);
  };

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <EnhancedPostCard
          key={post.id}
          post={post}
          onLike={handleLike}
          onSave={handleSave}
          onShare={handleShare}
        />
      ))}
    </div>
  );
};

export default EnhancedFeed;