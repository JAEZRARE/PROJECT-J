import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { 
  Play, 
  Heart, 
  MessageCircle, 
  Share2, 
  Music,
  Users,
  Star,
  Eye,
  Clock,
  MapPin,
  Headphones,
  Mic,
  Calendar,
  TrendingUp,
  Zap,
  Volume2,
  Award,
  Sparkles
} from 'lucide-react';

// Revolutionary Timeline - Feed em colunas alternadas com algoritmo personalizado
const RevolutionaryTimeline = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const observerRef = useRef();
  const timelineRef = useRef();

  // Algoritmo personalizado de relevância musical
  const calculateRelevanceScore = (post) => {
    const now = Date.now();
    const postAge = now - post.timestamp;
    const hoursSincePost = postAge / (1000 * 60 * 60);
    
    // Fatores do algoritmo
    const engagementScore = (post.likes * 2) + (post.comments * 3) + (post.shares * 5);
    const recencyScore = Math.max(0, 100 - (hoursSincePost * 2)); // Decai com o tempo
    const genrePopularityScore = getGenrePopularity(post.genre);
    const locationScore = getLocationRelevance(post.location);
    const artistTierScore = getArtistTierScore(post.artistTier);
    
    // Fórmula de relevância personalizada
    const relevanceScore = (
      (engagementScore * 0.4) +
      (recencyScore * 0.25) +
      (genrePopularityScore * 0.15) +
      (locationScore * 0.1) +
      (artistTierScore * 0.1)
    );
    
    return relevanceScore;
  };

  // Mock data para demonstração
  const generateMockPosts = (pageNum) => {
    const mockData = [
      {
        id: `post_${pageNum}_1`,
        type: 'track',
        user: {
          id: 1,
          name: 'Carlos Rodriguez',
          username: '@carlosbeats',
          avatar: 'https://i.pravatar.cc/150?img=1',
          verified: true,
          tier: 'FANÁTICO',
          location: 'São Paulo, Brasil'
        },
        content: {
          title: 'Novo Beat Trap 🔥',
          description: 'Acabei de terminar essa produção insana! Quem quer colaborar? #TrapBrasil #Producer',
          audioUrl: 'https://example.com/audio1.mp3',
          waveform: [20, 45, 32, 78, 65, 43, 89, 34, 67, 23, 56, 78, 45, 67, 89, 23],
          duration: '2:34',
          bpm: 140,
          key: 'Am',
          genre: 'Trap',
          tags: ['#trap', '#brasil', '#collab']
        },
        engagement: {
          likes: 1247,
          comments: 89,
          shares: 45,
          plays: 3420
        },
        timestamp: Date.now() - (Math.random() * 8 * 60 * 60 * 1000), // Random within 8 hours
        location: 'São Paulo, Brasil',
        genre: 'Trap',
        artistTier: 'premium'
      },
      {
        id: `post_${pageNum}_2`,
        type: 'collaboration',
        user: {
          id: 2,
          name: 'Maria Santos',
          username: '@mariavocals',
          avatar: 'https://i.pravatar.cc/150?img=2',
          verified: true,
          tier: 'FÃZAÇO',
          location: 'Rio de Janeiro, Brasil'
        },
        content: {
          title: 'Procuro Produtor para Single',
          description: 'Estou gravando meu novo EP e preciso de um produtor experiente em R&B/Soul. Orçamento disponível! 💰',
          budget: 'R$ 3.000',
          deadline: '15 dias',
          requirements: ['Experiência em R&B', 'Portfolio disponível', 'Deadline flexível'],
          genre: 'R&B',
          tags: ['#rnb', '#soul', '#collab', '#female']
        },
        engagement: {
          likes: 892,
          comments: 156,
          shares: 78,
          applications: 23
        },
        timestamp: Date.now() - (Math.random() * 6 * 60 * 60 * 1000),
        location: 'Rio de Janeiro, Brasil',
        genre: 'R&B',
        artistTier: 'premium'
      },
      {
        id: `post_${pageNum}_3`,
        type: 'live_session',
        user: {
          id: 3,
          name: 'DJ Lucas Tech',
          username: '@djlucastech',
          avatar: 'https://i.pravatar.cc/150?img=3',
          verified: false,
          tier: 'FÃ BASE',
          location: 'Belo Horizonte, Brasil'
        },
        content: {
          title: 'Live Session - Tech House',
          description: 'Set ao vivo direto do meu home studio! Vem curtir as novidades do tech house europeu 🎧',
          isLive: true,
          viewerCount: 234,
          startTime: Date.now() - (30 * 60 * 1000), // Started 30 min ago
          genre: 'Tech House',
          tags: ['#techhouse', '#live', '#dj', '#electronic']
        },
        engagement: {
          likes: 567,
          comments: 234,
          shares: 89,
          currentViewers: 234
        },
        timestamp: Date.now() - (30 * 60 * 1000),
        location: 'Belo Horizonte, Brasil',
        genre: 'Electronic',
        artistTier: 'basic'
      },
      {
        id: `post_${pageNum}_4`,
        type: 'achievement',
        user: {
          id: 4,
          name: 'Ana Songwriter',
          username: '@anasongs',
          avatar: 'https://i.pravatar.cc/150?img=4',
          verified: true,
          tier: 'FANÁTICO',
          location: 'Salvador, Brasil'
        },
        content: {
          title: 'Primeira Música em Plataformas! 🎉',
          description: 'Minha primeira composição chegou a 10k streams no Spotify! Obrigada a todos que apoiaram ❤️',
          achievement: {
            type: 'milestone',
            title: '10K Streams',
            icon: '🏆',
            unlockedAt: Date.now()
          },
          spotifyLink: 'https://open.spotify.com/track/example',
          genre: 'Pop',
          tags: ['#songwriter', '#milestone', '#pop', '#spotify']
        },
        engagement: {
          likes: 1890,
          comments: 245,
          shares: 123,
          congratulations: 456
        },
        timestamp: Date.now() - (Math.random() * 4 * 60 * 60 * 1000),
        location: 'Salvador, Brasil',
        genre: 'Pop',
        artistTier: 'premium'
      }
    ];

    return mockData.map(post => ({
      ...post,
      relevanceScore: calculateRelevanceScore(post)
    })).sort((a, b) => b.relevanceScore - a.relevanceScore);
  };

  // Funções auxiliares do algoritmo
  const getGenrePopularity = (genre) => {
    const genreScores = {
      'Trap': 95,
      'Hip-Hop': 90,
      'Pop': 85,
      'R&B': 80,
      'Electronic': 75,
      'Rock': 70,
      'Sertanejo': 65,
      'MPB': 60
    };
    return genreScores[genre] || 50;
  };

  const getLocationRelevance = (location) => {
    // Simular relevância baseada em localização do usuário
    const userLocation = 'São Paulo, Brasil'; // Mock user location
    return location === userLocation ? 100 : 70;
  };

  const getArtistTierScore = (tier) => {
    const tierScores = {
      'premium': 100,
      'verified': 80,
      'basic': 60
    };
    return tierScores[tier] || 50;
  };

  // Lazy loading com Intersection Observer
  const lastPostRef = useCallback((node) => {
    if (loading) return;
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        loadMorePosts();
      }
    }, { threshold: 0.1 });
    
    if (node) observerRef.current.observe(node);
  }, [loading, hasMore]);

  // Carregar mais posts
  const loadMorePosts = useCallback(async () => {
    if (loading) return;
    
    setLoading(true);
    
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newPosts = generateMockPosts(page);
    
    setPosts(prev => {
      const allPosts = [...prev, ...newPosts];
      // Re-ordenar por relevância após adicionar novos posts
      return allPosts.sort((a, b) => b.relevanceScore - a.relevanceScore);
    });
    
    setPage(prev => prev + 1);
    setLoading(false);
    
    // Simular fim dos posts após 5 páginas
    if (page >= 5) {
      setHasMore(false);
    }
  }, [page, loading]);

  // Carregar posts iniciais
  useEffect(() => {
    loadMorePosts();
  }, []); // Dependência vazia para carregar apenas uma vez

  // Renderizar diferentes tipos de post
  const renderPostContent = (post) => {
    switch (post.type) {
      case 'track':
        return renderTrackPost(post);
      case 'collaboration':
        return renderCollaborationPost(post);
      case 'live_session':
        return renderLiveSessionPost(post);
      case 'achievement':
        return renderAchievementPost(post);
      default:
        return renderDefaultPost(post);
    }
  };

  const renderTrackPost = (post) => (
    <div className="space-y-4">
      {/* Waveform Visual */}
      <div className="relative bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Volume2 className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {post.content.title}
            </span>
          </div>
          <Badge className="bg-purple-600 text-white">
            {post.content.bpm} BPM
          </Badge>
        </div>
        
        {/* Mock Waveform */}
        <div className="flex items-end space-x-1 h-16 mb-3">
          {post.content.waveform.map((height, index) => (
            <div
              key={index}
              className="bg-gradient-to-t from-purple-600 to-blue-600 rounded-t transition-all duration-300 cursor-pointer hover:from-purple-700 hover:to-blue-700"
              style={{ height: `${height}%`, width: '4px' }}
            />
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-full">
              <Play className="w-4 h-4 mr-2" />
              Play
            </Button>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {post.content.duration}
            </span>
            <Badge variant="outline">
              {post.content.key}
            </Badge>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Headphones className="w-4 h-4" />
            <span>{post.engagement.plays.toLocaleString()} plays</span>
          </div>
        </div>
      </div>
      
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        {post.content.description}
      </p>
      
      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {post.content.tags.map((tag, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );

  const renderCollaborationPost = (post) => (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
        <div className="flex items-center space-x-2 mb-3">
          <Users className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-800 dark:text-green-300">
            Colaboração Disponível
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
          {post.content.title}
        </h3>
        
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Orçamento:</span>
            <p className="font-semibold text-green-600">{post.content.budget}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600 dark:text-gray-400">Prazo:</span>
            <p className="font-semibold">{post.content.deadline}</p>
          </div>
        </div>
        
        <div className="mb-3">
          <span className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Requisitos:</span>
          <ul className="list-disc list-inside space-y-1 text-sm">
            {post.content.requirements.map((req, index) => (
              <li key={index} className="text-gray-700 dark:text-gray-300">{req}</li>
            ))}
          </ul>
        </div>
        
        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
          <Star className="w-4 h-4 mr-2" />
          Candidatar-se ({post.engagement.applications} interessados)
        </Button>
      </div>
      
      <p className="text-gray-700 dark:text-gray-300">
        {post.content.description}
      </p>
    </div>
  );

  const renderLiveSessionPost = (post) => (
    <div className="space-y-4">
      <div className="relative bg-gradient-to-r from-red-500 to-pink-600 rounded-xl p-6 text-white overflow-hidden">
        {/* Live indicator animation */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
            <span className="text-sm font-semibold">AO VIVO</span>
          </div>
        </div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2">{post.content.title}</h3>
          <p className="text-red-100 mb-4">{post.content.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Eye className="w-4 h-4" />
                <span>{post.content.currentViewers} assistindo</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>
                  {Math.floor((Date.now() - post.content.startTime) / (1000 * 60))}min
                </span>
              </div>
            </div>
            <Button className="bg-white text-red-600 hover:bg-red-50">
              <Play className="w-4 h-4 mr-2" />
              Assistir
            </Button>
          </div>
        </div>
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform skew-y-12" />
        </div>
      </div>
    </div>
  );

  const renderAchievementPost = (post) => (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl">
            {post.content.achievement.icon}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100">
              {post.content.title}
            </h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              Conquista desbloqueada: {post.content.achievement.title}
            </p>
          </div>
        </div>
        
        <p className="text-gray-700 dark:text-gray-300 mb-3">
          {post.content.description}
        </p>
        
        {post.content.spotifyLink && (
          <Button variant="outline" className="w-full">
            <Music className="w-4 h-4 mr-2" />
            Ouvir no Spotify
          </Button>
        )}
      </div>
    </div>
  );

  const renderDefaultPost = (post) => (
    <div className="space-y-4">
      <p className="text-gray-700 dark:text-gray-300">
        {post.content.description || 'Conteúdo do post...'}
      </p>
    </div>
  );

  // Determinar coluna baseado no índice (alternado)
  const getColumnClass = (index) => {
    return index % 2 === 0 ? 'justify-start' : 'justify-end';
  };

  const getCardClass = (index) => {
    const baseClass = "w-full max-w-lg transition-all duration-500 hover:scale-[1.02]";
    return index % 2 === 0 
      ? `${baseClass} ml-0 mr-auto` 
      : `${baseClass} ml-auto mr-0`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      <div className="max-w-4xl mx-auto px-6 py-8">
        
        {/* Timeline Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Revolutionary Timeline
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Feed inteligente com algoritmo personalizado que combina relevância, engajamento e suas preferências musicais
          </p>
        </div>

        {/* Timeline Content */}
        <div ref={timelineRef} className="space-y-8">
          {posts.map((post, index) => (
            <div
              key={post.id}
              ref={index === posts.length - 1 ? lastPostRef : null}
              className={`flex ${getColumnClass(index)} animate-fade-in`}
              style={{
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'both'
              }}
            >
              <Card className={`${getCardClass(index)} hover:shadow-2xl border-0 shadow-lg bg-white dark:bg-gray-800 overflow-hidden`}>
                <CardContent className="p-6">
                  
                  {/* Post Header */}
                  <div className="flex items-start space-x-3 mb-4">
                    <Avatar className="w-12 h-12 border-2 border-purple-200">
                      <AvatarImage src={post.user.avatar} alt={post.user.name} />
                      <AvatarFallback className="bg-purple-100">
                        {post.user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
                          {post.user.name}
                        </h4>
                        {post.user.verified && (
                          <Badge className="bg-blue-100 text-blue-700 text-xs">
                            ✓
                          </Badge>
                        )}
                        {post.user.tier && (
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                            {post.user.tier}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{post.user.username}</span>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{post.user.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>
                            {Math.floor((Date.now() - post.timestamp) / (1000 * 60 * 60))}h
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Relevance Score Indicator */}
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4 text-purple-600" />
                      <span className="text-xs font-semibold text-purple-600">
                        {Math.round(post.relevanceScore)}
                      </span>
                    </div>
                  </div>

                  {/* Post Content */}
                  {renderPostContent(post)}

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700 mt-4">
                    <div className="flex items-center space-x-6">
                      <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-full">
                        <Heart className="w-5 h-5 mr-1" />
                        {post.engagement.likes.toLocaleString()}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-500 hover:bg-blue-50 rounded-full">
                        <MessageCircle className="w-5 h-5 mr-1" />
                        {post.engagement.comments}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-600 hover:text-green-500 hover:bg-green-50 rounded-full">
                        <Share2 className="w-5 h-5 mr-1" />
                        {post.engagement.shares}
                      </Button>
                    </div>
                    
                    <Badge variant="secondary" className="text-xs">
                      {post.content.genre || post.genre}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-4 border-purple-600 border-t-transparent"></div>
              <span className="text-gray-600 dark:text-gray-400">
                Carregando mais conteúdo...
              </span>
            </div>
          </div>
        )}

        {/* End of Timeline */}
        {!hasMore && posts.length > 0 && (
          <div className="text-center py-8">
            <div className="inline-flex items-center space-x-2 text-gray-500">
              <Sparkles className="w-5 h-5" />
              <span>Você está em dia com o que há de mais relevante!</span>
            </div>
          </div>
        )}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default RevolutionaryTimeline;