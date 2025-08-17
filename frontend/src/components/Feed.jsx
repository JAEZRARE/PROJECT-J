import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Play, 
  MoreHorizontal,
  Music2,
  Headphones,
  Users,
  Award
} from 'lucide-react';
import { mockPosts } from '../data/mock';

const Feed = () => {
  const [posts] = useState(mockPosts);
  const [likedPosts, setLikedPosts] = useState(new Set());

  const handleLike = (postId) => {
    const newLikedPosts = new Set(likedPosts);
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId);
    } else {
      newLikedPosts.add(postId);
    }
    setLikedPosts(newLikedPosts);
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
        return 'bg-purple-100 text-purple-700';
      case 'collaboration':
        return 'bg-blue-100 text-blue-700';
      case 'achievement':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Card key={post.id} className="hover:shadow-lg transition-shadow duration-200">
          <CardContent className="p-0">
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
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
                      <span className="text-gray-500">{post.user.username}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-500 text-sm">{post.timestamp}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className={`${getPostTypeColor(post.type)} text-xs`}>
                        {getPostIcon(post.type)}
                        <span className="ml-1 capitalize">{post.type}</span>
                      </Badge>
                      {post.user.badges && post.user.badges.map((badge, index) => (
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
              
              {/* Genres */}
              {post.genres && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.genres.map((genre, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      #{genre}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Media */}
            {post.media && (
              <div className="relative mb-4">
                <img 
                  src={post.media.url} 
                  alt={post.title}
                  className="w-full h-64 object-cover"
                />
                {post.media.type === 'audio' && (
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <Button size="lg" className="rounded-full bg-white text-black hover:bg-gray-100">
                      <Play className="w-6 h-6 ml-1" />
                    </Button>
                    {post.media.duration && (
                      <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                        <Headphones className="w-4 h-4 inline mr-1" />
                        {post.media.duration}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center space-x-6">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleLike(post.id)}
                  className={`transition-colors ${likedPosts.has(post.id) ? 'text-red-600 hover:text-red-700' : 'text-gray-600 hover:text-red-600'}`}
                >
                  <Heart className={`w-5 h-5 mr-2 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                  {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {post.comments}
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-green-600">
                  <Share2 className="w-5 h-5 mr-2" />
                  {post.shares}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Feed;