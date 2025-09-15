import React, { useState, useMemo, useCallback } from 'react';
import EnhancedPostCard from './EnhancedPostCard';
import { enhancedPosts } from '../data/enhancedMock';

const EnhancedFeed = React.memo(() => {
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [savedPosts, setSavedPosts] = useState(new Set());

  // Memoizar posts para evitar re-criação desnecessária
  const posts = useMemo(() => enhancedPosts, []);

  // Callbacks otimizados para evitar re-renders dos posts
  const handleLike = useCallback((postId) => {
    setLikedPosts(prev => {
      const newLikedPosts = new Set(prev);
      if (newLikedPosts.has(postId)) {
        newLikedPosts.delete(postId);
      } else {
        newLikedPosts.add(postId);
      }
      return newLikedPosts;
    });
  }, []);

  const handleSave = useCallback((postId) => {
    setSavedPosts(prev => {
      const newSavedPosts = new Set(prev);
      if (newSavedPosts.has(postId)) {
        newSavedPosts.delete(postId);
      } else {
        newSavedPosts.add(postId);
      }
      return newSavedPosts;
    });
  }, []);

  const handleShare = useCallback((postId) => {
    // Share functionality otimizada
    if (navigator.share) {
      navigator.share({
        title: 'TUNE LINK - Confira este post!',
        url: `${window.location.origin}/post/${postId}`
      });
    } else {
      // Fallback para browsers sem Web Share API
      navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
      console.log('Link copiado para clipboard:', postId);
    }
  }, []);

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <EnhancedPostCard
          key={post.id}
          post={post}
          isLiked={likedPosts.has(post.id)}
          isSaved={savedPosts.has(post.id)}
          onLike={handleLike}
          onSave={handleSave}
          onShare={handleShare}
        />
      ))}
    </div>
  );
});

EnhancedFeed.displayName = 'EnhancedFeed';

export default EnhancedFeed;