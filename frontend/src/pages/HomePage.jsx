import React, { useMemo } from 'react';
import EnhancedFeed from '../components/EnhancedFeed';
import SmartSuggestions from '../components/SmartSuggestions';
import GamificationPanel from '../components/GamificationPanel';
import AnimatedCard from '../components/AnimatedCard';
import GenreVisualization from '../components/GenreVisualization';
import InteractiveButton from '../components/InteractiveButton';
import StoriesCarousel from '../components/StoriesCarousel';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useLazyImage } from '../hooks/useLazyImage';
import { 
  Plus, 
  Music, 
  Users, 
  TrendingUp,
  Sparkles,
  Play,
  Headphones,
  Heart,
  Star,
  Zap,
  Award,
  Target,
  Globe
} from 'lucide-react';
import { MUSIC_GENRES } from '../data/mock';

const HomePage = React.memo(() => {
  // Memoizar dados para evitar recriação desnecessária
  const quickStats = useMemo(() => [
    { icon: Users, label: 'Conexões', value: '234', color: 'text-blue-600', bg: 'bg-blue-50', growth: '+12' },
    { icon: Music, label: 'Projetos', value: '12', color: 'text-purple-600', bg: 'bg-purple-50', growth: '+3' },
    { icon: Heart, label: 'Curtidas', value: '1.2k', color: 'text-red-600', bg: 'bg-red-50', growth: '+89' },
    { icon: Star, label: 'Rating', value: '4.9', color: 'text-yellow-600', bg: 'bg-yellow-50', growth: '+0.2' }
  ], []);

  const featuredTracks = useMemo(() => [
    {
      id: 1,
      title: 'Beat Trap Pesado',
      artist: 'Carlos Rodriguez',
      image: 'https://images.unsplash.com/photo-1535406208535-1429839cfd13?w=60&h=60&fit=crop',
      duration: '2:34',
      plays: '12.5k',
      genres: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
      mood: 'energetic'
    },
    {
      id: 2,
      title: 'Caminhos Sonoros',
      artist: 'Maria Santos',
      image: 'https://images.unsplash.com/photo-1601856254555-a9c0ebef8af3?w=60&h=60&fit=crop',
      duration: '3:45',
      plays: '8.9k',
      genres: [MUSIC_GENRES.MPB, MUSIC_GENRES.BOSSA_NOVA],
      mood: 'mellow'
    },
    {
      id: 3,
      title: 'Neon Dreams',
      artist: 'João Silva',
      image: 'https://images.unsplash.com/photo-1548502632-6b93092aad0b?w=60&h=60&fit=crop',
      duration: '4:12',
      plays: '15.2k',
      genres: [MUSIC_GENRES.SYNTHWAVE, MUSIC_GENRES.ELECTRONIC],
      mood: 'euphoric'
    }
  ], []);

  const globalStats = useMemo(() => [
    { label: 'Artistas Ativos', value: '2.3M', icon: Users, color: 'text-blue-500' },
    { label: 'Gêneros Musicais', value: '50+', icon: Music, color: 'text-purple-500' },
    { label: 'Colaborações/Mês', value: '15k', icon: Target, color: 'text-green-500' },
    { label: 'Países', value: '120+', icon: Globe, color: 'text-orange-500' }
  ], []);

  // Reduzir partículas para melhor performance (de 20 para 8)
  const particles = useMemo(() => 
    Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${2 + Math.random() * 2}s`
    })), []
  );

  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1 space-y-6">
        {/* Stories Section */}
        <Card className="p-4 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
            Stories Musicais
          </h3>
          <StoriesCarousel />
        </Card>

        {/* Enhanced Welcome Banner with optimized particle effects */}
        <AnimatedCard className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 border-0" hoverEffect="glow">
          <CardContent className="p-8 text-white relative z-10">
            {/* Optimized animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
              {particles.map((particle) => (
                <div
                  key={particle.id}
                  className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-bounce"
                  style={{
                    left: particle.left,
                    top: particle.top,
                    animationDelay: particle.delay,
                    animationDuration: particle.duration
                  }}
                />
              ))}
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">Bem-vindo ao TUNE LINK!</h2>
                  <p className="text-purple-100">Sua plataforma musical global</p>
                </div>
              </div>
              <p className="text-purple-100 mb-6 max-w-2xl leading-relaxed">
                Conecte-se com artistas de <strong>todos os gêneros musicais</strong> ao redor do mundo. 
                Descubra talentos únicos, colabore em projetos incríveis e faça sua música ser ouvida por milhões.
              </p>
              
              {/* Global Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {globalStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-purple-100">{stat.label}</p>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-3">
                <InteractiveButton 
                  className="bg-white text-purple-600 hover:bg-gray-100 shadow-lg"
                  effect="pulse"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Projeto
                </InteractiveButton>
                <InteractiveButton 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-purple-600 backdrop-blur-sm"
                  effect="ripple"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Descobrir Artistas
                </InteractiveButton>
                <InteractiveButton 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-purple-600 backdrop-blur-sm"
                  effect="bounce"
                >
                  <Award className="w-4 h-4 mr-2" />
                  Fazer Teste
                </InteractiveButton>
              </div>
            </div>
          </CardContent>
        </AnimatedCard>

        {/* Enhanced Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <AnimatedCard key={index} hoverEffect="lift" className="cursor-pointer">
              <CardContent className="p-6 text-center relative overflow-hidden">
                {/* Background glow effect */}
                <div className={`absolute inset-0 ${stat.bg} opacity-50 blur-3xl`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 ${stat.bg} rounded-full flex items-center justify-center mx-auto mb-3 transform transition-transform group-hover:scale-110`}>
                    <stat.icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  
                  {stat.growth && (
                    <Badge className="mt-2 bg-green-100 text-green-700 text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.growth}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </AnimatedCard>
          ))}
        </div>

        {/* Enhanced Featured Tracks */}
        <AnimatedCard hoverEffect="glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Faixas em Alta Global</h3>
                  <p className="text-sm text-gray-600">Os maiores sucessos da comunidade</p>
                </div>
              </div>
              <InteractiveButton variant="outline" size="sm" effect="ripple">
                Ver Todas
              </InteractiveButton>
            </div>
            
            <div className="space-y-4">
              {featuredTracks.map((track, index) => (
                <AnimatedCard key={index} className="p-4 group cursor-pointer" hoverEffect="lift">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img 
                        src={track.image} 
                        alt={track.title}
                        className="w-16 h-16 rounded-xl object-cover shadow-lg"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-xl flex items-center justify-center transition-all">
                        <Play className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      
                      {/* Mood indicator */}
                      <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${
                        track.mood === 'energetic' ? 'bg-red-500 animate-pulse' :
                        track.mood === 'mellow' ? 'bg-blue-500' : 'bg-purple-500 animate-spin'
                      }`} />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {track.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-2">{track.artist}</p>
                      
                      {/* Genre visualization */}
                      <GenreVisualization 
                        genres={track.genres} 
                        mood={track.mood}
                        animated={true}
                      />
                    </div>
                    
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">{track.duration}</p>
                      <p className="text-sm text-gray-500 flex items-center justify-end">
                        <Headphones className="w-4 h-4 mr-1" />
                        {track.plays}
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </CardContent>
        </AnimatedCard>

        {/* Main Feed with Filter Tabs */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Feed Global</h3>
              <p className="text-sm text-gray-600">Descubra o que está acontecendo na comunidade</p>
            </div>
            <div className="flex space-x-2">
              <Badge variant="default" className="cursor-pointer hover:bg-purple-700 transition-colors">
                <Zap className="w-3 h-3 mr-1" />
                Recentes
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 transition-colors">
                Seguindo
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 transition-colors">
                Populares
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 transition-colors">
                Minha Região
              </Badge>
            </div>
          </div>
          <EnhancedFeed />
        </div>
      </div>

      {/* Enhanced Right Sidebar */}
      <div className="w-80 space-y-6">
        {/* Gamification Panel */}
        <GamificationPanel />
        
        {/* Enhanced Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <AnimatedCard key={index} hoverEffect="lift" className="cursor-pointer">
              <CardContent className="p-6 text-center relative overflow-hidden">
                {/* Background glow effect */}
                <div className={`absolute inset-0 ${stat.bg} opacity-50 blur-3xl`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 ${stat.bg} rounded-full flex items-center justify-center mx-auto mb-3 transform transition-transform group-hover:scale-110`}>
                    <stat.icon className={`w-7 h-7 ${stat.color}`} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  
                  {stat.growth && (
                    <Badge className="mt-2 bg-green-100 text-green-700 text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.growth}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </AnimatedCard>
          ))}
        </div>

        {/* Enhanced Featured Tracks with Lazy Loading */}
        <AnimatedCard hoverEffect="glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Faixas em Alta Global</h3>
                  <p className="text-sm text-gray-600">Os maiores sucessos da comunidade</p>
                </div>
              </div>
              <InteractiveButton variant="outline" size="sm" effect="ripple">
                Ver Todas
              </InteractiveButton>
            </div>
            
            <div className="space-y-4">
              {featuredTracks.map((track) => (
                <FeaturedTrackCard key={track.id} track={track} />
              ))}
            </div>
          </CardContent>
        </AnimatedCard>

        {/* Main Feed with Filter Tabs */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Feed Global</h3>
              <p className="text-sm text-gray-600">Descubra o que está acontecendo na comunidade</p>
            </div>
            <div className="flex space-x-2">
              <Badge variant="default" className="cursor-pointer hover:bg-purple-700 transition-colors">
                <Zap className="w-3 h-3 mr-1" />
                Recentes
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 transition-colors">
                Seguindo
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 transition-colors">
                Populares
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50 transition-colors">
                Minha Região
              </Badge>
            </div>
          </div>
          <EnhancedFeed />
        </div>
      </div>

      {/* Enhanced Right Sidebar */}
      <div className="w-80 space-y-6">
        {/* Gamification Panel */}
        <GamificationPanel />
        
        {/* Smart Suggestions */}
        <SmartSuggestions />
      </div>
    </div>
  );
});

// Componente otimizado para tracks com lazy loading
const FeaturedTrackCard = React.memo(({ track }) => {
  const { imageSrc, isLoaded, imageRef } = useLazyImage(
    track.image, 
    'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0zMCAyNUM3LjkwODYgMjUgNy45MDg2IDM1IDMwIDM1QzUyLjA5MTQgMzUgNTIuMDkxNCAyNSAzMCAyNVoiIGZpbGw9IiNEMUQ1REIiLz4KPC9zdmc+'
  );

  return (
    <AnimatedCard className="p-4 group cursor-pointer" hoverEffect="lift">
      <div className="flex items-center space-x-4">
        <div className="relative" ref={imageRef}>
          <img 
            src={imageSrc} 
            alt={track.title}
            className={`w-16 h-16 rounded-xl object-cover shadow-lg transition-opacity duration-300 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {!isLoaded && (
            <div className="absolute inset-0 bg-gray-200 rounded-xl animate-pulse" />
          )}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-xl flex items-center justify-center transition-all">
            <Play className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          {/* Mood indicator */}
          <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full ${
            track.mood === 'energetic' ? 'bg-red-500 animate-pulse' :
            track.mood === 'mellow' ? 'bg-blue-500' : 'bg-purple-500 animate-spin'
          }`} />
        </div>
        
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
            {track.title}
          </h4>
          <p className="text-sm text-gray-600 mb-2">{track.artist}</p>
          
          {/* Genre visualization */}
          <GenreVisualization 
            genres={track.genres} 
            mood={track.mood}
            animated={true}
          />
        </div>
        
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">{track.duration}</p>
          <p className="text-sm text-gray-500 flex items-center justify-end">
            <Headphones className="w-4 h-4 mr-1" />
            {track.plays}
          </p>
        </div>
      </div>
    </AnimatedCard>
  );
});

FeaturedTrackCard.displayName = 'FeaturedTrackCard';
HomePage.displayName = 'HomePage';

export default HomePage;