import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { 
  Settings, 
  MapPin, 
  Calendar,
  Music,
  Users,
  Heart,
  Play,
  Edit,
  Award,
  Star,
  Headphones,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Plus,
  Link as LinkIcon
} from 'lucide-react';
import { mockUsers, PERSONALITY_TYPES } from '../data/mock';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('portfolio');
  
  // Using first user as current user profile
  const user = mockUsers[0];
  
  const personalityColors = {
    [PERSONALITY_TYPES.COLERICO]: 'bg-red-100 text-red-700 border-red-200',
    [PERSONALITY_TYPES.FLEUMATICO]: 'bg-blue-100 text-blue-700 border-blue-200',
    [PERSONALITY_TYPES.MELANCOLICO]: 'bg-purple-100 text-purple-700 border-purple-200',
    [PERSONALITY_TYPES.SANGUINEO]: 'bg-yellow-100 text-yellow-700 border-yellow-200'
  };

  const profileStats = [
    { label: 'Conexões', value: user.connections, icon: Users, color: 'text-blue-600' },
    { label: 'Projetos', value: user.portfolio.length, icon: Music, color: 'text-purple-600' },
    { label: 'Curtidas', value: '1.2k', icon: Heart, color: 'text-red-600' },
    { label: 'Visualizações', value: '45.6k', icon: Play, color: 'text-green-600' }
  ];

  const achievements = [
    { title: 'Top Producer', description: 'Entre os 10% melhores produtores', icon: Award, color: 'text-yellow-600' },
    { title: 'Colaborador Ativo', description: '50+ colaborações realizadas', icon: Users, color: 'text-blue-600' },
    { title: 'Criativo', description: 'Projetos únicos e inovadores', icon: Star, color: 'text-purple-600' }
  ];

  const socialLinks = [
    { platform: 'Instagram', url: '@carlosbeats', icon: LinkIcon },
    { platform: 'SoundCloud', url: '/carlosrodriguez', icon: LinkIcon },
    { platform: 'Spotify', url: 'Carlos Rodriguez', icon: LinkIcon }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-purple-600 to-blue-600">
          <img 
            src={user.coverImage} 
            alt="Cover"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute top-4 right-4">
            <Button variant="secondary" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Editar Perfil
            </Button>
          </div>
        </div>
        
        <CardContent className="relative px-6 pb-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:space-x-6 -mt-16">
            {/* Avatar */}
            <div className="relative mb-4 lg:mb-0">
              <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {user.isOnline && (
                <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{user.name}</h1>
                  <p className="text-lg text-gray-600 mb-2">{user.username}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {user.location}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Membro desde 2023
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Mensagem
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{user.bio}</p>

              {/* Personality Types */}
              <div className="flex flex-wrap gap-2 mb-4">
                {user.personality.map((type, index) => (
                  <Badge key={index} variant="outline" className={personalityColors[type]}>
                    {type}
                  </Badge>
                ))}
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {user.genres.map((genre, index) => (
                  <Badge key={index} variant="secondary">
                    #{genre}
                  </Badge>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {profileStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="about">Sobre</TabsTrigger>
          <TabsTrigger value="achievements">Conquistas</TabsTrigger>
          <TabsTrigger value="connections">Conexões</TabsTrigger>
        </TabsList>

        {/* Portfolio Tab */}
        <TabsContent value="portfolio" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Meus Projetos</h2>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Projeto
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {user.portfolio.map((project) => (
              <Card key={project.id} className="group hover:shadow-lg transition-shadow">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                    <Button size="lg" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full">
                      <Play className="w-6 h-6 ml-1" />
                    </Button>
                  </div>
                  <Badge className="absolute top-3 left-3 bg-black bg-opacity-70 text-white">
                    {project.type}
                  </Badge>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <Headphones className="w-4 h-4 mr-1" />
                      {project.plays.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-4 h-4 mr-1" />
                      {project.likes}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* About Tab */}
        <TabsContent value="about" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sobre Mim</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Biografia</h4>
                <p className="text-gray-700">
                  {user.bio} Comecei minha jornada na música há mais de 5 anos e desde então venho 
                  desenvolvendo meu som único no universo do trap e hip-hop. Já colaborei com diversos 
                  artistas e sempre busco novas formas de expressão musical.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Especialidades</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Produção Musical</p>
                    <Progress value={95} className="mt-1" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Mix & Master</p>
                    <Progress value={88} className="mt-1" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Composição</p>
                    <Progress value={82} className="mt-1" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Sound Design</p>
                    <Progress value={90} className="mt-1" />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Links Sociais</h4>
                <div className="space-y-2">
                  {socialLinks.map((link, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <link.icon className="w-5 h-5 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">{link.platform}</p>
                        <p className="text-sm text-gray-600">{link.url}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className={`w-8 h-8 ${achievement.color}`} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Connections Tab */}
        <TabsContent value="connections" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Minhas Conexões ({user.connections})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockUsers.filter(u => u.id !== user.id).map((connection) => (
                  <div key={connection.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <Avatar>
                      <AvatarImage src={connection.avatar} alt={connection.name} />
                      <AvatarFallback>{connection.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{connection.name}</p>
                      <p className="text-sm text-gray-600">{connection.type}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfilePage;