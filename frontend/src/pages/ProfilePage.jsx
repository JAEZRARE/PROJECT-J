import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import FanClubPreview from '../components/FanClubPreview';
import { FAN_CLUB_ARTISTS } from '../data/fanClubData';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import {
  Calendar,
  MapPin,
  Music,
  Users,
  Play,
  Heart,
  Share2,
  Edit,
  Camera,
  Headphones,
  Mic,
  Guitar,
  Award,
  Star,
  TrendingUp,
  Eye,
  Clock,
  Globe,
  Instagram,
  Youtube,
  Radio,
  Cloud,
  Verified,
  Settings,
  Upload
} from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const userProfile = {
    id: 1,
    name: 'Carlos Rodriguez',
    username: '@carlosbeats',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    cover: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=300&fit=crop',
    bio: 'Producer de Trap e Hip Hop de São Paulo. Especialista em beats pesados e melodias envolventes. Sempre em busca de novas colaborações e projetos inovadores.',
    type: 'Producer',
    genre: 'Trap',
    location: 'São Paulo, Brasil',
    joinDate: 'Janeiro 2023',
    isVerified: true,
    level: 15,
    xp: 2340,
    nextLevelXp: 2500,
    followers: 12500,
    following: 890,
    tracks: 89,
    collaborations: 23,
    achievements: 12,
    rating: 4.9,
    totalPlays: 2400000,
    totalLikes: 89000,
    socialLinks: {
      instagram: 'carlosbeats',
      youtube: 'carlosbeats',
      spotify: 'carlos-rodriguez',
      soundcloud: 'carlosbeats'
    },
    equipment: [
      'Native Instruments Maschine MK3',
      'Audio-Technica ATH-M50x',
      'Yamaha HS8 Studio Monitors',
      'Focusrite Scarlett 2i2'
    ],
    skills: [
      { name: 'Beat Making', level: 95 },
      { name: 'Mixing', level: 87 },
      { name: 'Mastering', level: 73 },
      { name: 'Sound Design', level: 89 },
      { name: 'Collaboration', level: 92 }
    ]
  };

  const tracks = [
    {
      id: 1,
      title: 'Trap Revolution',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop',
      duration: '3:24',
      plays: 125000,
      likes: 4500,
      date: '2024-02-15',
      genre: 'Trap'
    },
    {
      id: 2,
      title: 'Underground Vibes',
      cover: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=60&h=60&fit=crop',
      duration: '4:12',
      plays: 89000,
      likes: 2800,
      date: '2024-01-28',
      genre: 'Hip Hop'
    },
    {
      id: 3,
      title: 'Melodic Trap',
      cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=60&h=60&fit=crop',
      duration: '3:45',
      plays: 234000,
      likes: 8900,
      date: '2024-01-10',
      genre: 'Trap'
    }
  ];

  const collaborations = [
    {
      id: 1,
      name: 'Maria Santos x Carlos',
      partner: 'Maria Santos',
      partnerAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=60&h=60&fit=crop',
      track: 'Fusion Brasileira',
      status: 'Completed',
      date: '2024-02-01',
      plays: 78000
    },
    {
      id: 2,
      name: 'DJ Luna Remix',
      partner: 'DJ Luna',
      partnerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop',
      track: 'Trap Revolution (Remix)',
      status: 'In Progress',
      date: '2024-02-20',
      plays: 0
    }
  ];

  const achievements = [
    { id: 1, name: 'First Track', description: 'Publicou sua primeira música', icon: '🎵', unlocked: true },
    { id: 2, name: 'Viral Hit', description: '100k plays em uma música', icon: '🔥', unlocked: true },
    { id: 3, name: 'Collaborator', description: '10 colaborações realizadas', icon: '🤝', unlocked: true },
    { id: 4, name: 'Producer Pro', description: 'Nível 15 alcançado', icon: '🎛️', unlocked: true },
    { id: 5, name: 'Trending Artist', description: 'Entrou no trending', icon: '📈', unlocked: false },
    { id: 6, name: 'Million Streams', description: '1M plays totais', icon: '💎', unlocked: false }
  ];

  const getSocialIcon = (platform) => {
    switch(platform) {
      case 'instagram': return <Instagram className="w-4 h-4" />;
      case 'youtube': return <Youtube className="w-4 h-4" />;
      case 'spotify': return <Radio className="w-4 h-4" />;
      case 'soundcloud': return <Cloud className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex gap-6">
      {/* Main Content */}
      <div className="flex-1 space-y-6">
        {/* Profile Header */}
        <Card className="overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-purple-600 to-blue-600">
          <img 
            src={userProfile.cover} 
            alt="Cover"
            className="w-full h-full object-cover opacity-50"
          />
          <Button 
            size="sm" 
            variant="outline" 
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm"
          >
            <Camera className="w-4 h-4 mr-1" />
            Alterar Capa
          </Button>
        </div>
        
        <CardContent className="px-6 pb-6">
          <div className="flex flex-col md:flex-row md:items-end md:space-x-6 -mt-16 relative">
            <div className="relative">
              <img 
                src={userProfile.avatar} 
                alt={userProfile.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
              />
              <Button 
                size="sm" 
                className="absolute bottom-2 right-2 w-8 h-8 rounded-full p-0"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex-1 mt-4 md:mt-0">
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-2xl font-bold">{userProfile.name}</h1>
                {userProfile.isVerified && (
                  <Verified className="w-6 h-6 text-blue-500" />
                )}
              </div>
              
              <p className="text-gray-600 mb-2">{userProfile.username}</p>
              
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-3">
                <span className="flex items-center">
                  <Headphones className="w-4 h-4 mr-1" />
                  {userProfile.type}
                </span>
                <span className="flex items-center">
                  <Music className="w-4 h-4 mr-1" />
                  {userProfile.genre}
                </span>
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {userProfile.location}
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  Desde {userProfile.joinDate}
                </span>
              </div>
              
              <p className="text-gray-700 mb-4">{userProfile.bio}</p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-xl font-bold">{userProfile.followers.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Seguidores</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">{userProfile.following.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Seguindo</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">{userProfile.tracks}</div>
                  <div className="text-sm text-gray-600">Tracks</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">{userProfile.collaborations}</div>
                  <div className="text-sm text-gray-600">Colaborações</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold">{userProfile.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-3 mb-4">
                {Object.entries(userProfile.socialLinks).map(([platform, handle]) => (
                  <Button key={platform} size="sm" variant="outline">
                    {getSocialIcon(platform)}
                    <span className="ml-1 capitalize">{platform}</span>
                  </Button>
                ))}
              </div>
              
              {/* Actions */}
              <div className="flex space-x-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Edit className="w-4 h-4 mr-1" />
                      Editar Perfil
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Editar Perfil</DialogTitle>
                      <DialogDescription>
                        Atualize suas informações de perfil
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <Input placeholder="Nome completo" defaultValue={userProfile.name} />
                      <Textarea placeholder="Bio" defaultValue={userProfile.bio} />
                      <Input placeholder="Localização" defaultValue={userProfile.location} />
                      <Button className="w-full">Salvar Alterações</Button>
                    </div>
                  </DialogContent>
                </Dialog>
                
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-1" />
                  Upload Track
                </Button>
                
                <Button variant="outline">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="tracks">Tracks</TabsTrigger>
          <TabsTrigger value="collaborations">Colaborações</TabsTrigger>
          <TabsTrigger value="achievements">Conquistas</TabsTrigger>
          <TabsTrigger value="equipment">Setup</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Level & XP */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Nível & XP
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-purple-600">Nível {userProfile.level}</div>
                  <div className="text-sm text-gray-600">{userProfile.xp} / {userProfile.nextLevelXp} XP</div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <div 
                    className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(userProfile.xp / userProfile.nextLevelXp) * 100}%` }}
                  ></div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm text-gray-600">
                    {userProfile.nextLevelXp - userProfile.xp} XP para próximo nível
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Estatísticas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="flex items-center text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    Total de Plays
                  </span>
                  <span className="font-semibold">{userProfile.totalPlays.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center text-sm">
                    <Heart className="w-4 h-4 mr-1" />
                    Total de Likes
                  </span>
                  <span className="font-semibold">{userProfile.totalLikes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center text-sm">
                    <Award className="w-4 h-4 mr-1" />
                    Conquistas
                  </span>
                  <span className="font-semibold">{userProfile.achievements}</span>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Habilidades</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {userProfile.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tracks">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Minhas Tracks</h2>
              <Button>
                <Upload className="w-4 h-4 mr-1" />
                Nova Track
              </Button>
            </div>
            
            {tracks.map(track => (
              <Card key={track.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img 
                        src={track.cover} 
                        alt={track.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <Button 
                        size="sm" 
                        className="absolute inset-0 m-auto w-8 h-8 rounded-full"
                      >
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{track.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {track.duration}
                        </span>
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {track.plays.toLocaleString()}
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-3 h-3 mr-1" />
                          {track.likes.toLocaleString()}
                        </span>
                        <Badge variant="outline">{track.genre}</Badge>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        Publicado em {new Date(track.date).toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="collaborations">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Colaborações</h2>
              <Button>
                <Users className="w-4 h-4 mr-1" />
                Nova Colaboração
              </Button>
            </div>
            
            {collaborations.map(collab => (
              <Card key={collab.id}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={collab.partnerAvatar} 
                      alt={collab.partner}
                      className="w-12 h-12 rounded-full"
                    />
                    
                    <div className="flex-1">
                      <h3 className="font-semibold">{collab.name}</h3>
                      <p className="text-gray-600">com {collab.partner}</p>
                      <div className="flex items-center space-x-3 mt-1 text-sm text-gray-600">
                        <span>Track: {collab.track}</span>
                        <Badge variant={collab.status === 'Completed' ? 'default' : 'secondary'}>
                          {collab.status}
                        </Badge>
                        {collab.plays > 0 && (
                          <span className="flex items-center">
                            <Eye className="w-3 h-3 mr-1" />
                            {collab.plays.toLocaleString()} plays
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      {new Date(collab.date).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map(achievement => (
              <Card 
                key={achievement.id} 
                className={`${achievement.unlocked ? 'border-yellow-200 bg-yellow-50' : 'opacity-60'}`}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <h3 className="font-semibold mb-1">{achievement.name}</h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                  {achievement.unlocked && (
                    <Badge className="mt-2">
                      <Award className="w-3 h-3 mr-1" />
                      Conquistado
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="equipment">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Headphones className="w-5 h-5 mr-2" />
                  Meu Setup
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userProfile.equipment.map((item, index) => (
                    <div key={index} className="flex items-center p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <Music className="w-4 h-4 text-blue-600" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                
                <Button className="w-full mt-4" variant="outline">
                  <Edit className="w-4 h-4 mr-1" />
                  Editar Setup
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 space-y-6">
        {/* Fan Club Preview - só mostra se for artista */}
        {FAN_CLUB_ARTISTS.find(artist => artist.name === userProfile.name) && (
          <FanClubPreview 
            artist={FAN_CLUB_ARTISTS.find(artist => artist.name === userProfile.name)}
          />
        )}

        {/* Level Progress Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="w-5 h-5 mr-2 text-yellow-500" />
              Progresso de Nível
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Nível {userProfile.level}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {userProfile.xp} / {userProfile.nextLevelXp} XP
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
              <div 
                className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(userProfile.xp / userProfile.nextLevelXp) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
              {userProfile.nextLevelXp - userProfile.xp} XP para o próximo nível
            </p>
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-500" />
              Conquistas Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.filter(ach => ach.unlocked).slice(0, 3).map(achievement => (
                <div key={achievement.id} className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-gray-100">{achievement.name}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" size="sm">
              Ver Todas as Conquistas
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;