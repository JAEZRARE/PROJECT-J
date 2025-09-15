import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import AnimatedCard from './AnimatedCard';
import InteractiveButton from './InteractiveButton';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Play, 
  MoreHorizontal,
  MapPin,
  Calendar,
  Clock,
  Users,
  ExternalLink,
  Bookmark,
  TrendingUp,
  Award,
  Music,
  Zap,
  Radio,
  Gift,
  Eye,
  PlayCircle,
  Bell
} from 'lucide-react';
import { POST_TYPES, EVENT_TYPES } from '../data/enhancedMock';

const EnhancedPostCard = ({ post, onLike, onSave, onShare }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike && onLike(post.id);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    onSave && onSave(post.id);
  };

  const getPostTypeIcon = (type) => {
    switch (type) {
      case POST_TYPES.SPONSORED:
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case POST_TYPES.EVENT:
        return <Calendar className="w-4 h-4 text-green-600" />;
      case POST_TYPES.BRAND_CAMPAIGN:
        return <Award className="w-4 h-4 text-purple-600" />;
      case POST_TYPES.PLAYLIST:
        return <Music className="w-4 h-4 text-orange-600" />;
      case POST_TYPES.LIVE_STREAM:
        return <Radio className="w-4 h-4 text-red-600" />;
      case POST_TYPES.CHALLENGE:
        return <Zap className="w-4 h-4 text-yellow-600" />;
      default:
        return <Music className="w-4 h-4 text-gray-600" />;
    }
  };

  const getPostTypeColor = (type) => {
    switch (type) {
      case POST_TYPES.SPONSORED:
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case POST_TYPES.EVENT:
        return 'bg-green-100 text-green-700 border-green-200';
      case POST_TYPES.BRAND_CAMPAIGN:
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case POST_TYPES.PLAYLIST:
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case POST_TYPES.LIVE_STREAM:
        return 'bg-red-100 text-red-700 border-red-200';
      case POST_TYPES.CHALLENGE:
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const renderPostContent = () => {
    switch (post.type) {
      case POST_TYPES.SPONSORED:
        return <SponsoredContent post={post} />;
      case POST_TYPES.EVENT:
        return <EventContent post={post} />;
      case POST_TYPES.BRAND_CAMPAIGN:
        return <BrandCampaignContent post={post} />;
      case POST_TYPES.PLAYLIST:
        return <PlaylistContent post={post} />;
      case POST_TYPES.LIVE_STREAM:
        return <LiveStreamContent post={post} />;
      case POST_TYPES.CHALLENGE:
        return <ChallengeContent post={post} />;
      default:
        return <DefaultContent post={post} />;
    }
  };

  return (
    <AnimatedCard hoverEffect="glow" className="overflow-hidden">
      <CardContent className="p-0">
        {/* Post Header */}
        <div className="p-4 pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                  <AvatarImage src={post.user?.avatar} alt={post.user?.name} />
                  <AvatarFallback>{post.user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                {post.user?.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full animate-pulse"></div>
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{post.user?.name}</h3>
                  <span className="text-gray-500 dark:text-gray-400">{post.user?.username}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    {post.timestamp instanceof Date 
                      ? post.timestamp.toLocaleString('pt-BR', { 
                          hour: '2-digit', 
                          minute: '2-digit',
                          day: '2-digit',
                          month: 'short' 
                        })
                      : post.timestamp
                    }
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={`${getPostTypeColor(post.type)} text-xs border`}>
                    {getPostTypeIcon(post.type)}
                    <span className="ml-1 capitalize">{post.type.replace('_', ' ')}</span>
                  </Badge>
                  
                  {post.isSponsored && (
                    <Badge className="bg-blue-100 text-blue-700 text-xs">
                      Patrocinado
                    </Badge>
                  )}
                  
                  {post.isBrandCampaign && (
                    <Badge className="bg-purple-100 text-purple-700 text-xs">
                      Parceria
                    </Badge>
                  )}

                  {post.location && (
                    <Badge variant="outline" className="text-xs">
                      <MapPin className="w-3 h-3 mr-1" />
                      {post.location.city}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Post Content - Dynamic based on type */}
        {renderPostContent()}

        {/* Actions Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center space-x-6">
            <InteractiveButton 
              variant="ghost" 
              size="sm" 
              onClick={handleLike}
              effect="pulse"
              className={`transition-colors ${isLiked ? 'text-red-600 hover:text-red-700' : 'text-gray-600 hover:text-red-600'}`}
            >
              <Heart className={`w-5 h-5 mr-2 ${isLiked ? 'fill-current animate-bounce' : ''}`} />
              {post.likes + (isLiked ? 1 : 0)}
            </InteractiveButton>

            <InteractiveButton variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600" effect="ripple">
              <MessageCircle className="w-5 h-5 mr-2" />
              {post.comments}
            </InteractiveButton>

            <InteractiveButton variant="ghost" size="sm" className="text-gray-600 hover:text-green-600" effect="ripple">
              <Share2 className="w-5 h-5 mr-2" />
              {post.shares}
            </InteractiveButton>

            {/* Post-specific metrics */}
            {post.type === POST_TYPES.EVENT && post.rsvp && (
              <div className="flex items-center text-sm text-gray-500">
                <Users className="w-4 h-4 mr-1" />
                {post.rsvp.going} indo
              </div>
            )}

            {post.type === POST_TYPES.LIVE_STREAM && post.live_metrics && (
              <div className="flex items-center text-sm text-gray-500">
                <Eye className="w-4 h-4 mr-1" />
                {post.live_metrics.registered} inscritos
              </div>
            )}
          </div>

          <InteractiveButton
            variant="ghost"
            size="sm"
            onClick={handleSave}
            className={`${isSaved ? 'text-yellow-600' : 'text-gray-400'}`}
            effect="pulse"
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </InteractiveButton>
        </div>
      </CardContent>
    </AnimatedCard>
  );
};

// Sponsored Content Component
const SponsoredContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    <div className="relative mb-4">
      <img src={post.media.url} alt={post.title} className="w-full h-64 object-cover rounded-lg" />
      {post.media.type === 'video' && (
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center rounded-lg">
          <PlayCircle className="w-16 h-16 text-white opacity-80" />
        </div>
      )}
    </div>

    {post.cta && (
      <InteractiveButton 
        className="w-full mb-3" 
        style={{ backgroundColor: post.cta.color }}
        effect="pulse"
      >
        <ExternalLink className="w-4 h-4 mr-2" />
        {post.cta.text}
      </InteractiveButton>
    )}

    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
      <div className="flex items-center space-x-4">
        <span>{post.sponsored_metrics?.impressions?.toLocaleString()} visualizações</span>
        <span>{post.sponsored_metrics?.engagement_rate}% engajamento</span>
      </div>
      <div className="flex items-center space-x-1">
        <span>Por</span>
        <img src={post.sponsor?.logo} alt={post.sponsor?.name} className="w-4 h-4 rounded" />
        <span className="font-medium">{post.sponsor?.name}</span>
      </div>
    </div>
  </div>
);

// Event Content Component
const EventContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    <div className="relative mb-4">
      <img src={post.media.url} alt={post.event.name} className="w-full h-64 object-cover rounded-lg" />
      <div className="absolute top-3 left-3 bg-black bg-opacity-70 text-white px-3 py-1 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-bold">{new Date(post.event.date).getDate()}</div>
          <div className="text-xs">{new Date(post.event.date).toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase()}</div>
        </div>
      </div>
    </div>

    {/* Event Details */}
    <div className="space-y-3 mb-4">
      <div className="flex items-center space-x-3">
        <Calendar className="w-5 h-5 text-green-600" />
        <div>
          <p className="font-medium text-gray-900 dark:text-gray-100">{post.event.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {new Date(post.event.date).toLocaleDateString('pt-BR')} às {post.event.time}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <MapPin className="w-5 h-5 text-red-600" />
        <div>
          <p className="font-medium text-gray-900 dark:text-gray-100">{post.event.venue}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{post.event.address}</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Users className="w-5 h-5 text-blue-600" />
        <div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Capacidade: {post.event.capacity} pessoas
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Ingressos: R$ {post.event.ticket_price.min} - R$ {post.event.ticket_price.max}
          </p>
        </div>
      </div>
    </div>

    {/* Lineup */}
    {post.event.lineup && (
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">Lineup:</p>
        <div className="flex flex-wrap gap-2">
          {post.event.lineup.map((artist, index) => (
            <Badge key={index} variant="outline">{artist}</Badge>
          ))}
        </div>
      </div>
    )}

    {/* RSVP Buttons */}
    <div className="flex space-x-3">
      <InteractiveButton className="flex-1 bg-green-600 hover:bg-green-700" effect="pulse">
        <Calendar className="w-4 h-4 mr-2" />
        Vou Participar
      </InteractiveButton>
      <InteractiveButton variant="outline" className="flex-1" effect="ripple">
        <Heart className="w-4 h-4 mr-2" />
        Interessado
      </InteractiveButton>
    </div>
  </div>
);

// Brand Campaign Content Component
const BrandCampaignContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    <div className="relative mb-4">
      <img src={post.media.url} alt={post.title} className="w-full h-64 object-cover rounded-lg" />
    </div>

    {post.discount_code && (
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 p-4 rounded-lg mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100">Desconto Exclusivo!</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Use o código na compra</p>
          </div>
          <div className="bg-white dark:bg-gray-800 px-3 py-2 rounded-lg border border-dashed border-purple-300">
            <span className="font-bold text-purple-600">{post.discount_code}</span>
          </div>
        </div>
      </div>
    )}

    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
      <span>Parceria paga</span>
      <div className="flex items-center space-x-2">
        <span>{post.campaign_metrics?.engagement_goal} meta de engajamento</span>
        <span>•</span>
        <span>{post.campaign_metrics?.conversion_rate}% conversão</span>
      </div>
    </div>
  </div>
);

// Playlist Content Component
const PlaylistContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    {/* Playlist Preview */}
    <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg p-4 mb-4">
      <div className="flex items-center space-x-4 mb-3">
        <img src={post.playlist.cover} alt={post.playlist.name} className="w-16 h-16 rounded-lg shadow-lg" />
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 dark:text-gray-100">{post.playlist.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{post.playlist.track_count} faixas • {post.playlist.duration}</p>
          <div className="flex items-center space-x-2 mt-1">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-500">{post.playlist.followers || '0'} seguidores</span>
          </div>
        </div>
        <InteractiveButton className="bg-green-600 hover:bg-green-700 rounded-full p-3" effect="pulse">
          <Play className="w-5 h-5 text-white" />
        </InteractiveButton>
      </div>

      {/* Preview Tracks */}
      {post.playlist?.preview_tracks && (
        <div className="space-y-2">
          {post.playlist.preview_tracks.map((track, index) => (
            <div key={index} className="flex items-center space-x-3 text-sm">
              <span className="text-gray-500 w-4">{index + 1}</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-gray-100">{track.title}</p>
                <p className="text-gray-600 dark:text-gray-400">{track.artist}</p>
              </div>
              <span className="text-gray-500">{track.duration}</span>
            </div>
          ))}
        </div>
      )}
    </div>

    {/* Playlist Actions */}
    <div className="flex space-x-3">
      <InteractiveButton className="flex-1" effect="pulse">
        <Heart className="w-4 h-4 mr-2" />
        Seguir Playlist
      </InteractiveButton>
      <InteractiveButton variant="outline" effect="ripple">
        <Share2 className="w-4 h-4 mr-2" />
        Compartilhar
      </InteractiveButton>
    </div>
  </div>
);

// Live Stream Content Component
const LiveStreamContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    <div className="relative mb-4">
      <img src={post.media.url} alt={post.live_stream.title} className="w-full h-64 object-cover rounded-lg" />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-lg">
        <div className="text-center text-white">
          <Radio className="w-12 h-12 mx-auto mb-2 animate-pulse" />
          <p className="font-bold">LIVE em breve</p>
        </div>
      </div>
      <Badge className="absolute top-3 left-3 bg-red-600 text-white animate-pulse">
        🔴 LIVE
      </Badge>
    </div>

    {/* Live Details */}
    <div className="space-y-3 mb-4">
      <div className="flex items-center space-x-3">
        <Clock className="w-5 h-5 text-blue-600" />
        <div>
          <p className="font-medium text-gray-900 dark:text-gray-100">{post.live_stream.title}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {new Date(post.live_stream.scheduled_for).toLocaleString('pt-BR')}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <Music className="w-5 h-5 text-purple-600" />
        <div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Gênero: {post.live_stream.genre}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Duração estimada: {post.live_stream.expected_duration} min
          </p>
        </div>
      </div>
    </div>

    <InteractiveButton className="w-full bg-red-600 hover:bg-red-700" effect="pulse">
      <Bell className="w-4 h-4 mr-2" />
      Definir Lembrete
    </InteractiveButton>
  </div>
);

// Challenge Content Component
const ChallengeContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    <div className="relative mb-4">
      <img src={post.media.url} alt={post.challenge.name} className="w-full h-64 object-cover rounded-lg" />
      <div className="absolute top-3 right-3 bg-yellow-500 text-black px-3 py-1 rounded-lg font-bold">
        <Gift className="w-4 h-4 inline mr-1" />
        R$ {post.challenge.prize.split('+')[1]?.trim() || '1000'}
      </div>
    </div>

    {/* Challenge Details */}
    <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg mb-4">
      <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">{post.challenge.name}</h4>
      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{post.challenge.description}</p>
      
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400">Participantes</p>
          <p className="font-bold text-lg">{post.challenge.participants}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400">Submissões</p>
          <p className="font-bold text-lg">{post.challenge.submissions}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          Prazo: {new Date(post.challenge.deadline).toLocaleDateString('pt-BR')}
        </span>
        <Badge className="bg-yellow-500 text-black">
          {post.challenge.prize}
        </Badge>
      </div>
    </div>

    <InteractiveButton className="w-full bg-yellow-600 hover:bg-yellow-700" effect="pulse">
      <Zap className="w-4 h-4 mr-2" />
      Participar do Challenge
    </InteractiveButton>
  </div>
);

// Default Content Component
const DefaultContent = ({ post }) => (
  <div className="px-4 pb-4">
    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{post.title}</h2>
    <p className="text-gray-700 dark:text-gray-300 mb-4">{post.description}</p>
    
    {post.media && (
      <div className="relative mb-4">
        <img src={post.media.url} alt={post.title} className="w-full h-64 object-cover rounded-lg" />
      </div>
    )}
  </div>
);

export default EnhancedPostCard;