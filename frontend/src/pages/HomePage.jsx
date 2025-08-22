import React from 'react';
import EnhancedFeed from '../components/EnhancedFeed';
import SmartSuggestions from '../components/SmartSuggestions';
import GamificationPanel from '../components/GamificationPanel';
import AnimatedCard from '../components/AnimatedCard';
import GenreVisualization from '../components/GenreVisualization';
import InteractiveButton from '../components/InteractiveButton';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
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

const HomePage = () => {
  const quickStats = [
    { icon: Users, label: 'Conexões', value: '234', color: 'text-blue-600', bg: 'bg-blue-50', growth: '+12' },
    { icon: Music, label: 'Projetos', value: '12', color: 'text-purple-600', bg: 'bg-purple-50', growth: '+3' },
    { icon: Heart, label: 'Curtidas', value: '1.2k', color: 'text-red-600', bg: 'bg-red-50', growth: '+89' },
    { icon: Star, label: 'Rating', value: '4.9', color: 'text-yellow-600', bg: 'bg-yellow-50', growth: '+0.2' }
  ];

  const featuredTracks = [
    {
      title: 'Beat Trap Pesado',
      artist: 'Carlos Rodriguez',
      image: 'https://images.unsplash.com/photo-1535406208535-1429839cfd13?w=60&h=60&fit=crop',
      duration: '2:34',
      plays: '12.5k',
      genres: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
      mood: 'energetic'
    },
    {
      title: 'Caminhos Sonoros',
      artist: 'Maria Santos',
      image: 'https://images.unsplash.com/photo-1601856254555-a9c0ebef8af3?w=60&h=60&fit=crop',
      duration: '3:45',
      plays: '8.9k',
      genres: [MUSIC_GENRES.MPB, MUSIC_GENRES.BOSSA_NOVA],
      mood: 'mellow'
    },
    {
      title: 'Neon Dreams',
      artist: 'João Silva',
      image: 'https://images.unsplash.com/photo-1548502632-6b93092aad0b?w=60&h=60&fit=crop',
      duration: '4:12',
      plays: '15.2k',
      genres: [MUSIC_GENRES.SYNTHWAVE, MUSIC_GENRES.ELECTRONIC],
      mood: 'euphoric'
    }
  ];

  const globalStats = [
    { label: 'Artistas Ativos', value: '2.3M', icon: Users, color: 'text-blue-500' },
    { label: 'Gêneros Musicais', value: '50+', icon: Music, color: 'text-purple-500' },
    { label: 'Colaborações/Mês', value: '15k', icon: Target, color: 'text-green-500' },
    { label: 'Países', value: '120+', icon: Globe, color: 'text-orange-500' }
  ];

  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1 space-y-6">
        {/* Welcome Banner */}
        <Card className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 border-0">
          <CardContent className="p-6 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
              <Music className="w-full h-full" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-3">
                <Sparkles className="w-6 h-6" />
                <h2 className="text-2xl font-bold">Bem-vindo ao TUNE LINK!</h2>
              </div>
              <p className="text-purple-100 mb-4 max-w-2xl">
                Conecte-se com artistas e produtores que compartilham sua paixão musical. 
                Descubra novos talentos, colabore em projetos incríveis e faça sua música ser ouvida.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="bg-white text-purple-600 hover:bg-gray-100">
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Projeto
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
                  <Users className="w-4 h-4 mr-2" />
                  Descobrir Artistas
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 text-center">
                <div className={`w-12 h-12 ${stat.bg} rounded-full flex items-center justify-center mx-auto mb-2`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Tracks */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-semibold text-gray-900">Faixas em Alta</h3>
              </div>
              <Button variant="outline" size="sm">Ver Todas</Button>
            </div>
            <div className="space-y-3">
              {featuredTracks.map((track, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                  <div className="relative">
                    <img 
                      src={track.image} 
                      alt={track.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-lg flex items-center justify-center transition-all">
                      <Play className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{track.title}</h4>
                    <p className="text-sm text-gray-600">{track.artist}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{track.duration}</p>
                    <p className="text-xs text-gray-500 flex items-center">
                      <Headphones className="w-3 h-3 mr-1" />
                      {track.plays}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Feed */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Feed Principal</h3>
            <div className="flex space-x-2">
              <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
                Recentes
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Seguindo
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Populares
              </Badge>
            </div>
          </div>
          <Feed />
        </div>
      </div>

      {/* Right Sidebar */}
      <RightSidebar />
    </div>
  );
};

export default HomePage;