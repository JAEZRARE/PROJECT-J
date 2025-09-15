import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import {
  Play, 
  Pause, 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal,
  Volume2,
  Zap,
  Fire,
  TrendingUp,
  Users,
  Clock,
  Eye,
  Gift,
  Star,
  Verified,
  Music,
  Headphones,
  Radio,
  Sparkles,
  Crown,
  Disc,
  BarChart3
} from 'lucide-react';

const RevolutionaryTimeline = () => {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isPlaying, setIsPlaying] = useState({});

  const timelinePosts = [
    {
      id: 1,
      type: 'drop',
      user: {
        name: 'TRAP STAR Carlos',
        username: '@carlosbeats',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop',
        isVerified: true,
        level: 15,
        badge: 'TRAP STAR'
      },
      content: {
        title: 'NEW DROP 🔥',
        text: 'Acabei de dropar meu novo beat! Quem tá pronto pra essa vibe? 🚀',
        track: {
          title: 'Midnight Trap',
          duration: '3:24',
          waveform: 'https://w.soundcloud.com/player/?url=sample',
          plays: '12.5K',
          likes: '2.1K'
        }
      },
      interactions: {
        likes: 2156,
        comments: 341,
        shares: 128,
        plays: 12500
      },
      timestamp: '2 min',
      isHot: true,
      mood: 'fire'
    },
    {
      id: 2,
      type: 'collab_request',
      user: {
        name: 'JAZZ SOUL Maria',
        username: '@mariasounds',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=60&h=60&fit=crop',
        isVerified: false,
        level: 12,
        badge: 'JAZZ SOUL'
      },
      content: {
        title: 'LOOKING FOR COLLAB ✨',
        text: 'Procurando um produtor pra uma fusão jazz-trap! Alguém topa essa experiência? 🎷🔥',
        collab: {
          type: 'Jazz x Trap Fusion',
          budget: 'R$ 500-1500',
          deadline: '2 semanas'
        }
      },
      interactions: {
        likes: 892,
        comments: 156,
        shares: 67,
        interested: 23
      },
      timestamp: '15 min',
      isHot: false,
      mood: 'creative'
    },
    {
      id: 3,
      type: 'live_announcement',
      user: {
        name: 'FUNK MASTER DJ Luna',
        username: '@djluna',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop',
        isVerified: true,
        level: 20,
        badge: 'FUNK MASTER'
      },
      content: {
        title: 'GOING LIVE 🔴',
        text: 'Live session em 30min! Vou criar um beat do zero com vocês! 🎛️',
        live: {
          scheduledTime: '20:00',
          topic: 'Beat Making Session',
          expectedViewers: '500+'
        }
      },
      interactions: {
        likes: 1234,
        comments: 89,
        shares: 234,
        reminders: 456
      },
      timestamp: '32 min',
      isHot: true,
      mood: 'live'
    },
    {
      id: 4,
      type: 'achievement',
      user: {
        name: 'ROCK STAR João',
        username: '@joaomelodic',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop',
        isVerified: false,
        level: 8,
        badge: 'ROCK STAR'
      },
      content: {
        title: 'LEVEL UP! 🏆',
        text: 'Cheguei no Level 8 e desbloqueei o badge ROCK STAR! Valeu galera! 🎸⚡',
        achievement: {
          name: 'Rock Star',
          description: 'Alcançou 1000 plays em uma música',
          rarity: 'Rare',
          xp: '+250 XP'
        }
      },
      interactions: {
        likes: 567,
        comments: 78,
        shares: 34,
        congrats: 145
      },
      timestamp: '1h',
      isHot: false,
      mood: 'celebration'
    },
    {
      id: 5,
      type: 'trending_challenge',
      user: {
        name: 'TUNE LINK',
        username: '@tunelink',
        avatar: '/logo-mini.png',
        isVerified: true,
        level: '∞',
        badge: 'OFFICIAL'
      },
      content: {
        title: 'WEEKLY CHALLENGE 🏁',
        text: '#BeatBattle2024 começa agora! Crie o beat mais insano em 7 dias! Premio: R$ 2000 💰',
        challenge: {
          name: 'Beat Battle 2024',
          prize: 'R$ 2.000',
          participants: '127',
          timeLeft: '6d 14h'
        }
      },
      interactions: {
        likes: 3421,
        comments: 892,
        shares: 567,
        participants: 127
      },
      timestamp: '2h',
      isHot: true,
      mood: 'challenge'
    }
  ];

  useEffect(() => {
    setPosts(timelinePosts);
  }, []);

  const getMoodColor = (mood) => {
    const colors = {
      fire: 'from-red-500 to-orange-500',
      creative: 'from-purple-500 to-blue-500', 
      live: 'from-red-600 to-red-400',
      celebration: 'from-yellow-500 to-orange-500',
      challenge: 'from-green-500 to-blue-500'
    };
    return colors[mood] || 'from-gray-500 to-gray-400';
  };

  const getMoodIcon = (mood) => {
    const icons = {
      fire: <Fire className="w-4 h-4" />,
      creative: <Sparkles className="w-4 h-4" />,
      live: <Radio className="w-4 h-4" />,
      celebration: <Crown className="w-4 h-4" />,
      challenge: <Zap className="w-4 h-4" />
    };
    return icons[mood] || <Music className="w-4 h-4" />;
  };

  const getTypeIcon = (type) => {
    const icons = {
      drop: <Disc className="w-5 h-5" />,
      collab_request: <Users className="w-5 h-5" />,
      live_announcement: <Radio className="w-5 h-5" />,
      achievement: <Crown className="w-5 h-5" />,
      trending_challenge: <TrendingUp className="w-5 h-5" />
    };
    return icons[type] || <Music className="w-5 h-5" />;
  };

  const handlePlay = (postId) => {
    setIsPlaying(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const filteredPosts = posts.filter(post => {
    if (filter === 'all') return true;
    if (filter === 'hot') return post.isHot;
    if (filter === 'drops') return post.type === 'drop';
    if (filter === 'collabs') return post.type === 'collab_request';
    if (filter === 'live') return post.type === 'live_announcement';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        <Button 
          variant={filter === 'all' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('all')}
          className="whitespace-nowrap"
        >
          <Music className="w-4 h-4 mr-1" />
          Tudo
        </Button>
        <Button 
          variant={filter === 'hot' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('hot')}
          className="whitespace-nowrap bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600"
        >
          <Fire className="w-4 h-4 mr-1" />
          Hot
        </Button>
        <Button 
          variant={filter === 'drops' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('drops')}
          className="whitespace-nowrap"
        >
          <Disc className="w-4 h-4 mr-1" />
          Drops
        </Button>
        <Button 
          variant={filter === 'collabs' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('collabs')}
          className="whitespace-nowrap"
        >
          <Users className="w-4 h-4 mr-1" />
          Collabs
        </Button>
        <Button 
          variant={filter === 'live' ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setFilter('live')}
          className="whitespace-nowrap"
        >
          <Radio className="w-4 h-4 mr-1" />
          Live
        </Button>
      </div>

      {/* Timeline Posts */}
      <div className="space-y-4">
        {filteredPosts.map((post, index) => (
          <Card key={post.id} className={`group hover:shadow-xl transition-all duration-300 border-l-4 ${post.isHot ? 'border-l-red-500 bg-gradient-to-r from-red-50/20 to-transparent' : 'border-l-blue-500'}`}>
            <CardContent className="p-0">
              {/* Header */}
              <div className="flex items-start justify-between p-4 pb-2">
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12 ring-2 ring-white shadow-md">
                      <AvatarImage src={post.user.avatar} alt={post.user.name} />
                      <AvatarFallback>{post.user.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    {post.user.isVerified && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <Verified className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <span className="font-bold text-gray-900">{post.user.name}</span>
                      <span className="text-gray-500 text-sm">{post.user.username}</span>
                      <Badge className={`text-xs px-2 py-0.5 bg-gradient-to-r ${getMoodColor(post.mood)} text-white border-0`}>
                        {getMoodIcon(post.mood)}
                        <span className="ml-1">{post.user.badge}</span>
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Lv.{post.user.level}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-500 mt-1">
                      <span className="flex items-center">
                        {getTypeIcon(post.type)}
                        <span className="ml-1 font-medium">{post.content.title}</span>
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {post.timestamp}
                      </span>
                      {post.isHot && (
                        <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs px-2 py-0.5">
                          <Fire className="w-3 h-3 mr-1" />
                          HOT
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>

              {/* Content */}
              <div className="px-4 pb-3">
                <p className="text-gray-800 mb-3 leading-relaxed">{post.content.text}</p>

                {/* Track Player (for drops) */}
                {post.type === 'drop' && post.content.track && (
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-3 border">
                    <div className="flex items-center space-x-4">
                      <Button 
                        className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        onClick={() => handlePlay(post.id)}
                      >
                        {isPlaying[post.id] ? 
                          <Pause className="w-5 h-5 text-white" /> : 
                          <Play className="w-5 h-5 text-white" />
                        }
                      </Button>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold">{post.content.track.title}</span>
                          <span className="text-sm text-gray-500">{post.content.track.duration}</span>
                        </div>
                        
                        {/* Waveform Visualization */}
                        <div className="flex items-center space-x-1 h-8">
                          {[...Array(40)].map((_, i) => (
                            <div 
                              key={i}
                              className={`w-1 rounded-full transition-all duration-150 ${
                                isPlaying[post.id] && i < 20 ? 'bg-purple-500' : 'bg-gray-300'
                              }`}
                              style={{ 
                                height: `${Math.random() * 20 + 10}px`,
                                animationDelay: `${i * 50}ms`
                              }}
                            />
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {post.content.track.plays}
                          </span>
                          <span className="flex items-center">
                            <Heart className="w-3 h-3 mr-1" />
                            {post.content.track.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Collab Request */}
                {post.type === 'collab_request' && post.content.collab && (
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 mb-3 border border-purple-200">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Tipo:</span>
                        <div className="font-semibold text-purple-700">{post.content.collab.type}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Budget:</span>
                        <div className="font-semibold text-green-600">{post.content.collab.budget}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Prazo:</span>
                        <div className="font-semibold text-blue-600">{post.content.collab.deadline}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Live Announcement */}
                {post.type === 'live_announcement' && post.content.live && (
                  <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-4 mb-3 border border-red-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
                        <Radio className="w-6 h-6 text-white animate-pulse" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-red-700 mb-1">{post.content.live.topic}</div>
                        <div className="text-sm text-gray-600">
                          {post.content.live.scheduledTime} • {post.content.live.expectedViewers} esperados
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
                        Lembrar-me
                      </Button>
                    </div>
                  </div>
                )}

                {/* Achievement */}
                {post.type === 'achievement' && post.content.achievement && (
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 mb-3 border border-yellow-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                        <Crown className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-yellow-700 mb-1">{post.content.achievement.name}</div>
                        <div className="text-sm text-gray-600 mb-1">{post.content.achievement.description}</div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-orange-100 text-orange-700">{post.content.achievement.rarity}</Badge>
                          <Badge className="bg-green-100 text-green-700">{post.content.achievement.xp}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Challenge */}
                {post.type === 'trending_challenge' && post.content.challenge && (
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 mb-3 border border-green-200">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Prêmio:</span>
                        <div className="font-bold text-green-600 text-lg">{post.content.challenge.prize}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Participantes:</span>
                        <div className="font-semibold text-blue-600">{post.content.challenge.participants}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Tempo restante:</span>
                        <div className="font-semibold text-orange-600">{post.content.challenge.timeLeft}</div>
                      </div>
                      <div>
                        <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white">
                          Participar
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactions */}
              <div className="flex items-center justify-between p-4 pt-2 border-t border-gray-100">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="text-sm font-medium">{formatNumber(post.interactions.likes)}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">{formatNumber(post.interactions.comments)}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span className="text-sm font-medium">{formatNumber(post.interactions.shares)}</span>
                  </button>

                  {post.interactions.plays && (
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Headphones className="w-5 h-5" />
                      <span className="text-sm font-medium">{formatNumber(post.interactions.plays)}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-purple-600">
                    <Gift className="w-4 h-4" />
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-yellow-600">
                    <Star className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RevolutionaryTimeline;