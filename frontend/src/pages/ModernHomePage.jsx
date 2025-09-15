import React, { useState, useRef, useEffect } from 'react';
import CentralizedLayout from '../components/layout/CentralizedLayout';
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

  // Stories inspirado no Instagram
  const stories = [
    {
      id: 1,
      user: 'Carlos Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop',
      gradient: 'from-purple-500 to-pink-500',
      hasNew: true
    },
    {
      id: 2,
      user: 'Maria Santos',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c50e?w=80&h=80&fit=crop',
      gradient: 'from-blue-500 to-cyan-500',
      hasNew: true
    },
    {
      id: 3,
      user: 'DJ Lucas',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
      gradient: 'from-green-500 to-teal-500',
      hasNew: false
    },
    {
      id: 4,
      user: 'Ana Vocal',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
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

  // Faixas em alta inspirado no Spotify
  const trendingTracks = [
    {
      id: 1,
      title: 'Beat Trap Pesado',
      artist: 'Carlos Rodriguez',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      duration: '2:34',
      plays: '125k',
      isPlaying: false
    },
    {
      id: 2,
      title: 'Vibes Noturnas',
      artist: 'Maria Santos',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      duration: '3:45',
      plays: '89k',
      isPlaying: false
    },
    {
      id: 3,
      title: 'Electronic Dreams',
      artist: 'DJ Lucas',
      cover: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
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
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop',
        verified: true
      },
      content: 'Acabei de finalizar um beat insano! 🔥 Quem quer colaborar?',
      media: {
        type: 'audio',
        thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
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
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c50e?w=60&h=60&fit=crop',
        verified: true
      },
      content: 'Live session hoje às 20h! Vai ser especial ✨',
      media: {
        type: 'video',
        thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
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
    <CentralizedLayout>
      {/* Espaçamento para header fixo */}
      <div className="pt-20">
        
        {/* Hero Section - Estilo Apple com gradientes Spotify */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 p-12 text-white">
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
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <div className="text-sm text-purple-100">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-3 rounded-full font-semibold">
                  <Plus className="w-5 h-5 mr-2" />
                  Criar Projeto
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 text-lg px-8 py-3 rounded-full font-semibold">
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
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Stories Musicais
            </h2>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={() => scrollStories('left')}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => scrollStories('right')}>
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
                <div className={`w-20 h-20 rounded-full p-1 bg-gradient-to-r ${story.gradient} ${story.hasNew ? 'shadow-lg' : 'opacity-60'}`}>
                  <div className="w-full h-full rounded-full border-4 border-white overflow-hidden">
                    <Avatar className="w-full h-full">
                      <AvatarImage src={story.avatar} alt={story.user} />
                      <AvatarFallback>{story.user[0]}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 max-w-[80px] truncate">
                  {story.user}
                </p>
                {story.hasNew && (
                  <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mt-1" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Trending Tracks - Inspirado no Spotify */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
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
            <Button variant="outline">Ver Todas</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {trendingTracks.map((track, index) => (
              <Card key={track.id} className="group hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-4">
                  <div className="relative mb-4">
                    <img 
                      src={track.cover} 
                      alt={track.title}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg flex items-center justify-center transition-all">
                      <Button className="opacity-0 group-hover:opacity-100 rounded-full w-14 h-14 bg-green-500 hover:bg-green-600">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </Button>
                    </div>
                    <Badge className="absolute top-2 left-2 bg-green-500 text-white">
                      #{index + 1}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-green-600 transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{track.artist}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {track.plays}
                      </span>
                      <span>{track.duration}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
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
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Feed Global
            </h2>
            <div className="flex space-x-2">
              <Badge variant="default" className="cursor-pointer">Recentes</Badge>
              <Badge variant="outline" className="cursor-pointer">Seguindo</Badge>
              <Badge variant="outline" className="cursor-pointer">Populares</Badge>
            </div>
          </div>

          <div className="space-y-6">
            {feedPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  {/* Header do Post */}
                  <div className="flex items-center space-x-3 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={post.user.avatar} alt={post.user.name} />
                      <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold">{post.user.name}</h4>
                        {post.user.verified && (
                          <Badge className="bg-blue-100 text-blue-700 text-xs">✓</Badge>
                        )}
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-500 text-sm">{post.timestamp}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{post.user.username}</p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <p className="mb-4 text-gray-800 dark:text-gray-200">{post.content}</p>

                  {/* Media */}
                  <div className="relative mb-4 rounded-lg overflow-hidden">
                    <img 
                      src={post.media.thumbnail} 
                      alt="Post media"
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <Button className="rounded-full w-16 h-16 bg-white/90 hover:bg-white">
                        <Play className="w-6 h-6 text-gray-900 ml-1" />
                      </Button>
                    </div>
                    <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                      {post.media.duration}
                    </Badge>
                  </div>

                  {/* Engagement */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-500">
                        <Heart className="w-5 h-5 mr-1" />
                        {post.engagement.likes}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-600">
                        <MessageCircle className="w-5 h-5 mr-1" />
                        {post.engagement.comments}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-600">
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
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full">
              Carregar Mais Posts
            </Button>
          </div>
        </section>
      </div>
    </CentralizedLayout>
  );
};

export default ModernHomePage;