import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { 
  Play, 
  Heart, 
  MessageCircle, 
  Share2, 
  Plus,
  Music,
  Users,
  TrendingUp,
  Star,
  Eye,
  Headphones,
  Radio,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Globe,
  Award
} from 'lucide-react';

const ModernHomePage = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const storiesRef = useRef(null);

  // Stories inspirado no Instagram - URLs de placeholder seguras
  const stories = [
    {
      id: 1,
      user: 'Carlos Rodriguez',
      avatar: 'https://i.pravatar.cc/80?img=1',
      gradient: 'from-purple-500 to-pink-500',
      hasNew: true
    },
    {
      id: 2,
      user: 'Maria Santos',
      avatar: 'https://i.pravatar.cc/80?img=2',
      gradient: 'from-blue-500 to-cyan-500',
      hasNew: true
    },
    {
      id: 3,
      user: 'DJ Lucas',
      avatar: 'https://i.pravatar.cc/80?img=3',
      gradient: 'from-green-500 to-teal-500',
      hasNew: false
    },
    {
      id: 4,
      user: 'Ana Vocal',
      avatar: 'https://i.pravatar.cc/80?img=4',
      gradient: 'from-orange-500 to-red-500',
      hasNew: true
    }
  ];

  // Estatísticas globais inspiradas no YouTube
  const globalStats = [
    { label: 'Artistas Ativos', value: '2.3M', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Gêneros Musicais', value: '50+', icon: Music, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Colaborações/Mês', value: '15k', icon: Award, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Países', value: '120+', icon: Globe, color: 'text-orange-500', bg: 'bg-orange-50' }
  ];

  // Faixas em alta inspirado no Spotify - URLs de placeholder
  const trendingTracks = [
    {
      id: 1,
      title: 'Beat Trap Pesado',
      artist: 'Carlos Rodriguez',
      cover: 'https://picsum.photos/300/300?random=1',
      duration: '2:34',
      plays: '125k',
      isPlaying: false
    },
    {
      id: 2,
      title: 'Vibes Noturnas',
      artist: 'Maria Santos',
      cover: 'https://picsum.photos/300/300?random=2',
      duration: '3:45',
      plays: '89k',
      isPlaying: false
    },
    {
      id: 3,
      title: 'Electronic Dreams',
      artist: 'DJ Lucas',
      cover: 'https://picsum.photos/300/300?random=3',
      duration: '4:12',
      plays: '201k',
      isPlaying: false
    }
  ];

  // Posts do feed inspirado no TikTok + Instagram
  const feedPosts = [
    {
      id: 1,
      user: {
        name: 'Carlos Rodriguez',
        username: '@carlosbeats',
        avatar: 'https://i.pravatar.cc/60?img=1',
        verified: true
      },
      content: 'Acabei de finalizar um beat insano! 🔥 Quem quer colaborar?',
      media: {
        type: 'audio',
        thumbnail: 'https://picsum.photos/400/400?random=4',
        duration: '2:45'
      },
      engagement: { likes: 1250, comments: 89, shares: 45 },
      timestamp: '2h'
    },
    {
      id: 2,
      user: {
        name: 'Maria Santos',
        username: '@mariavocals',
        avatar: 'https://i.pravatar.cc/60?img=2',
        verified: true
      },
      content: 'Live session hoje às 20h! Vai ser especial ✨',
      media: {
        type: 'video',
        thumbnail: 'https://picsum.photos/400/400?random=5',
        duration: '0:30'
      },
      engagement: { likes: 890, comments: 156, shares: 78 },
      timestamp: '4h'
    }
  ];

  // Scroll horizontal para stories (inspirado no Instagram)
  const scrollStories = (direction) => {
    if (storiesRef.current) {
      const scrollAmount = 200;
      storiesRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Container Centralizado */}
      <div className="max-w-6xl mx-auto px-6">
        {/* Espaçamento para header fixo */}
        <div className="pt-20">
          
          {/* Hero Section - Estilo Apple com gradientes Spotify */}
          <section className="mb-12">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 p-12 text-white shadow-2xl">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-6" />
              </div>
              
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center space-x-2 mb-6">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                  <h1 className="text-5xl font-bold tracking-tight">
                    Bem-vindo ao TUNE LINK
                  </h1>
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                
                <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto leading-relaxed">
                  A plataforma que conecta artistas, produtores e músicos de todo o mundo. 
                  Descubra talentos, colabore em projetos e faça sua música ser ouvida.
                </p>

                {/* Estatísticas Globais */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  {globalStats.map((stat, index) => (
                    <div key={index} className="text-center transform hover:scale-105 transition-transform duration-200">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
                        <stat.icon className="w-8 h-8" />
                      </div>
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-purple-100">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
                    <Plus className="w-5 h-5 mr-2" />
                    Criar Projeto
                  </Button>
                  <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-purple-600 text-lg px-8 py-3 rounded-full font-semibold transition-all duration-200">
                    <Users className="w-5 h-5 mr-2" />
                    Descobrir Artistas
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Stories Section - Inspirado no Instagram */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
                <Music className="w-6 h-6 mr-2 text-purple-600" />
                Stories Musicais
              </h2>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => scrollStories('left')} className="rounded-full">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => scrollStories('right')} className="rounded-full">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div 
              ref={storiesRef}
              className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4"
            >
              {stories.map((story) => (
                <div key={story.id} className="flex-shrink-0 text-center cursor-pointer group">
                  <div className={`w-20 h-20 rounded-full p-1 bg-gradient-to-r ${story.gradient} ${story.hasNew ? 'shadow-lg animate-pulse' : 'opacity-60'} group-hover:scale-105 transition-transform duration-200`}>
                    <div className="w-full h-full rounded-full border-4 border-white overflow-hidden">
                      <Avatar className="w-full h-full">
                        <AvatarImage src={story.avatar} alt={story.user} />
                        <AvatarFallback className="bg-gray-200">{story.user[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 max-w-[80px] truncate font-medium">
                    {story.user}
                  </p>
                  {story.hasNew && (
                    <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1 shadow-lg" />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Trending Tracks - Inspirado no Spotify */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Faixas em Alta
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Os maiores sucessos da comunidade
                  </p>
                </div>
              </div>
              <Button variant="outline" className="rounded-full">Ver Todas</Button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {trendingTracks.map((track, index) => (
                <Card key={track.id} className="group hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2 bg-white dark:bg-gray-800 border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="relative mb-4">
                      <img 
                        src={track.cover} 
                        alt={track.title}
                        className="w-full aspect-square object-cover rounded-xl shadow-md"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-xl flex items-center justify-center transition-all duration-300">
                        <Button className="opacity-0 group-hover:opacity-100 rounded-full w-16 h-16 bg-green-500 hover:bg-green-600 shadow-2xl transform scale-0 group-hover:scale-100 transition-all duration-300">
                          <Play className="w-6 h-6 text-white ml-1" />
                        </Button>
                      </div>
                      <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
                        #{index + 1}
                      </Badge>
                    </div>
                    
                    <h3 className="font-bold text-lg mb-2 group-hover:text-green-600 transition-colors duration-200">
                      {track.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 font-medium">{track.artist}</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                          <Eye className="w-4 h-4 mr-1" />
                          {track.plays}
                        </span>
                        <span className="bg-purple-100 dark:bg-purple-800 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full">
                          {track.duration}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" className="rounded-full hover:bg-red-50 hover:text-red-500">
                          <Heart className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="rounded-full hover:bg-blue-50 hover:text-blue-500">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Feed Principal - Inspirado no TikTok + Instagram */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
                <Radio className="w-6 h-6 mr-2 text-blue-600" />
                Feed Global
              </h2>
              <div className="flex space-x-2">
                <Badge variant="default" className="cursor-pointer bg-purple-600 hover:bg-purple-700 text-white">Recentes</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">Seguindo</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">Populares</Badge>
              </div>
            </div>

            <div className="space-y-6">
              {feedPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 border-0 shadow-lg">
                  <CardContent className="p-6">
                    {/* Header do Post */}
                    <div className="flex items-center space-x-3 mb-4">
                      <Avatar className="w-12 h-12 border-2 border-purple-200">
                        <AvatarImage src={post.user.avatar} alt={post.user.name} />
                        <AvatarFallback className="bg-purple-100">{post.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold text-gray-900 dark:text-gray-100">{post.user.name}</h4>
                          {post.user.verified && (
                            <Badge className="bg-blue-100 text-blue-700 text-xs px-2 py-1">✓ Verificado</Badge>
                          )}
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-500 text-sm">{post.timestamp}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{post.user.username}</p>
                      </div>
                    </div>

                    {/* Conteúdo */}
                    <p className="mb-4 text-gray-800 dark:text-gray-200 leading-relaxed">{post.content}</p>

                    {/* Media */}
                    <div className="relative mb-4 rounded-xl overflow-hidden shadow-lg">
                      <img 
                        src={post.media.thumbnail} 
                        alt="Post media"
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center group hover:bg-opacity-50 transition-all duration-200">
                        <Button className="rounded-full w-16 h-16 bg-white/90 hover:bg-white shadow-2xl transform group-hover:scale-110 transition-all duration-200">
                          <Play className="w-6 h-6 text-gray-900 ml-1" />
                        </Button>
                      </div>
                      <Badge className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1">
                        {post.media.duration}
                      </Badge>
                    </div>

                    {/* Engagement */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-full">
                          <Heart className="w-5 h-5 mr-1" />
                          {post.engagement.likes}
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
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More - Inspirado no TikTok */}
            <div className="text-center mt-8">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <TrendingUp className="w-5 h-5 mr-2" />
                Carregar Mais Posts
              </Button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ModernHomePage;