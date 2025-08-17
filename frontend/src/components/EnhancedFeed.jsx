import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import AnimatedCard from './AnimatedCard';
import GenreVisualization from './GenreVisualization';
import WaveformVisualizer from './WaveformVisualizer';
import InteractiveButton from './InteractiveButton';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Play, 
  MoreHorizontal,
  Music2,
  Users,
  Award,
  Flame,
  Eye,
  Bookmark,
  Volume2,
  TrendingUp
} from 'lucide-react';
import { mockPosts } from '../data/mock';

const EnhancedFeed = () => {
  const [posts] = useState(mockPosts);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [savedPosts, setSavedPosts] = useState(new Set());
  const [playingPosts, setPlayingPosts] = useState(new Set());

  const handleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
      // Add some confetti effect here in a real app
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

  const handlePlayPause = (postId, isPlaying) => {
    const newPlayingPosts = new Set(playingPosts);
    if (isPlaying) {
      newPlayingPosts.add(postId);
    } else {
      newPlayingPosts.delete(postId);
    }
    setPlayingPosts(newPlayingPosts);
  };

  const getPostIcon = (type) => {
    switch (type) {
      case 'track':
        return <Music2 className="w-4 h-4 text-purple-600" />;
      case 'collaboration':
        return <Users className="w-4 h-4 text-blue-600" />;
      case 'achievement':
        return <Award className="w-4 h-4 text-yellow-600" />;
      default:
        return <Music2 className="w-4 h-4 text-gray-600" />;
    }
  };

  const getPostTypeColor = (type) => {
    switch (type) {
      case 'track':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'collaboration':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'achievement':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <AnimatedCard 
          key={post.id} 
          hoverEffect="glow"
          className="overflow-hidden"
        >
          <div className="p-0">
            {/* Post Header */}
            <div className="p-4 pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                      <AvatarImage src={post.user.avatar} alt={post.user.name} />
                      <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {post.user.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full animate-pulse"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
                      <span className="text-gray-500">{post.user.username}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-500 text-sm">{post.timestamp}</span>
                      {post.trending && (
                        <Badge className="bg-red-100 text-red-700 text-xs animate-pulse">
                          <Flame className="w-3 h-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className={`${getPostTypeColor(post.type)} text-xs border`}>
                        {getPostIcon(post.type)}
                        <span className="ml-1 capitalize">{post.type}</span>
                      </Badge>
                      
                      {post.user.level && (
                        <Badge variant="secondary" className="text-xs">
                          Nível {post.user.level}
                        </Badge>
                      )}
                      
                      {post.user.badges && post.user.badges.slice(0, 2).map((badge, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-3">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h2>
              <p className="text-gray-700 mb-4">{post.description}</p>
              
              {/* Enhanced Genres with visualization */}
              {post.genres && (
                <div className="mb-4">
                  <GenreVisualization 
                    genres={post.genres} 
                    mood={post.mood}
                    animated={true}
                  />
                </div>
              )}

              {/* Collaboration Details */}
              {post.collaboration && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">Buscando Colaboração</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-blue-700 font-medium">Tipo:</span>
                      <p className="text-blue-600">{post.collaboration.seeking}</p>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Estilo:</span>
                      <p className="text-blue-600">{post.collaboration.style}</p>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium">Nível:</span>
                      <p className="text-blue-600">{post.collaboration.level}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Venue/Achievement info */}
              {post.venue && (
                <div className="mb-4 flex items-center space-x-2 text-sm text-gray-600">
                  <Award className="w-4 h-4" />
                  <span>Apresentação no {post.venue}</span>
                </div>
              )}
            </div>

            {/* Enhanced Media Section */}
            {post.media && (
              <div className="relative mb-4">
                <img 
                  src={post.media.url} 
                  alt={post.title}
                  className="w-full h-64 object-cover"
                />
                
                {/* Audio Waveform Overlay */}
                {post.media.type === 'audio' && post.media.waveform && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <WaveformVisualizer
                      duration={post.media.duration}
                      isPlaying={playingPosts.has(post.id)}
                      onPlayPause={(isPlaying) => handlePlayPause(post.id, isPlaying)}
                      className="w-3/4"
                    />
                  </div>
                )}

                {/* Video Play Button */}
                {post.media.type === 'video' && (
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <InteractiveButton 
                      size="lg" 
                      className="rounded-full bg-white text-black hover:bg-gray-100"
                      effect="pulse"
                    >
                      <Play className="w-6 h-6 ml-1" />
                    </InteractiveButton>
                  </div>
                )}

                {/* Media Stats */}
                {post.plays && (
                  <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{post.plays.toLocaleString()}</span>
                  </div>
                )}
              </div>
            )}

            {/* Enhanced Actions Bar */}
            <div className="px-4 py-3 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  {/* Like Button with Animation */}
                  <InteractiveButton 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleLike(post.id)}
                    effect="pulse"
                    className={`transition-colors ${likedPosts.has(post.id) ? 'text-red-600 hover:text-red-700' : 'text-gray-600 hover:text-red-600'}`}
                  >
                    <Heart className={`w-5 h-5 mr-2 ${likedPosts.has(post.id) ? 'fill-current animate-bounce' : ''}`} />
                    {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                  </InteractiveButton>

                  {/* Comment Button */}
                  <InteractiveButton variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600" effect="ripple">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    {post.comments}
                    {post.hasNewComments && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
                    )}
                  </InteractiveButton>

                  {/* Share Button */}
                  <InteractiveButton variant="ghost" size="sm" className="text-gray-600 hover:text-green-600" effect="ripple">
                    <Share2 className="w-5 h-5 mr-2" />
                    {post.shares}
                  </InteractiveButton>

                  {/* Play Count for Audio */}
                  {post.media?.type === 'audio' && (
                    <div className="flex items-center text-sm text-gray-500">
                      <Volume2 className="w-4 h-4 mr-1" />
                      {post.plays?.toLocaleString()} plays
                    </div>
                  )}
                </div>

                {/* Save Button */}
                <InteractiveButton
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSave(post.id)}
                  className={`${savedPosts.has(post.id) ? 'text-yellow-600' : 'text-gray-400'}`}
                  effect="pulse"
                >
                  <Bookmark className={`w-5 h-5 ${savedPosts.has(post.id) ? 'fill-current' : ''}`} />
                </InteractiveButton>
              </div>

              {/* Engagement Stats */}
              <div className="mt-2 pt-2 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-4">
                  {post.trending && (
                    <div className="flex items-center space-x-1 text-red-600">
                      <TrendingUp className="w-3 h-3" />
                      <span>Em alta</span>
                    </div>
                  )}
                  <span>{(post.likes + post.comments + post.shares)} interações</span>
                </div>
                <span>Alcance: {((post.likes + post.comments) * 2.5).toFixed(0)}k</span>
              </div>
            </div>
          </div>
        </AnimatedCard>
      ))}
    </div>
  );
};

export default EnhancedFeed;