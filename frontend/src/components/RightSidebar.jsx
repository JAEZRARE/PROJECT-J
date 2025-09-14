import React from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  Users, 
  Star,
  MessageCircle,
  UserPlus,
  Zap
} from 'lucide-react';
import { mockSuggestions, MUSICAL_STYLES } from '../data/mock';

const RightSidebar = () => {
  const personalityColors = {
    [MUSICAL_STYLES.ROQUEIRO]: 'bg-red-100 text-red-700',
    [MUSICAL_STYLES.RASTAFARI]: 'bg-green-100 text-green-700',
    [MUSICAL_STYLES.FUNKEIRO]: 'bg-purple-100 text-purple-700',
    [MUSICAL_STYLES.SAMBISTA]: 'bg-yellow-100 text-yellow-700',
    [MUSICAL_STYLES.TRAPEIRO]: 'bg-gray-100 text-gray-700',
    [MUSICAL_STYLES.PAGODEIRO]: 'bg-orange-100 text-orange-700',
    [MUSICAL_STYLES.SERTANEJO]: 'bg-brown-100 text-brown-700',
    [MUSICAL_STYLES.MPBISTA]: 'bg-blue-100 text-blue-700',
    [MUSICAL_STYLES.JAZZISTA]: 'bg-indigo-100 text-indigo-700',
    [MUSICAL_STYLES.ELETRONICO]: 'bg-cyan-100 text-cyan-700'
  };

  const trendingTopics = [
    { tag: '#TrapBeats', posts: '2.3k', growth: '+15%' },
    { tag: '#MPBModerna', posts: '1.8k', growth: '+8%' },
    { tag: '#Synthwave', posts: '1.2k', growth: '+22%' },
    { tag: '#Colaboração', posts: '957', growth: '+12%' },
    { tag: '#LoFiBeats', posts: '834', growth: '+5%' }
  ];

  return (
    <div className="w-80 space-y-6">
      {/* Trending Topics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
            Tendências
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {trendingTopics.map((topic, index) => (
              <div key={topic.tag} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{topic.tag}</p>
                  <p className="text-sm text-gray-500">{topic.posts} posts</p>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  {topic.growth}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Connection Suggestions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Users className="w-5 h-5 mr-2 text-blue-600" />
            Sugestões para Você
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-4">
            {mockSuggestions.map((user) => (
              <div key={user.id} className="p-3 rounded-lg border border-gray-100 hover:border-purple-200 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">{user.name}</h4>
                      <p className="text-xs text-gray-500">{user.username}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs">
                    <UserPlus className="w-3 h-3 mr-1" />
                    Conectar
                  </Button>
                </div>
                
                <p className="text-xs text-gray-600 mb-2">{user.bio}</p>
                
                {/* Personality Types */}
                <div className="flex flex-wrap gap-1 mb-2">
                  {user.personality.map((type, index) => (
                    <Badge key={index} className={`text-xs ${personalityColors[type] || 'bg-gray-100 text-gray-700'}`}>
                      {type}
                    </Badge>
                  ))}
                </div>
                
                {/* Compatibility Score */}
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-xs font-medium text-gray-700">Compatibilidade: {user.compatibility}%</span>
                </div>
                <Progress value={user.compatibility} className="h-1" />
                
                {/* Genres */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {user.genres.slice(0, 2).map((genre, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {genre}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Zap className="w-5 h-5 mr-2 text-orange-500" />
            Sua Atividade
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Conexões esta semana</span>
              <Badge variant="secondary">+12</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Projetos visualizados</span>
              <Badge variant="secondary">89</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Mensagens enviadas</span>
              <Badge variant="secondary">23</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Curtidas recebidas</span>
              <Badge variant="secondary">156</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Action */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-4 text-center">
          <MessageCircle className="w-8 h-8 mx-auto mb-2 text-purple-600" />
          <h3 className="font-semibold text-gray-900 mb-1">Inicie uma Conversa</h3>
          <p className="text-xs text-gray-600 mb-3">
            Conecte-se com novos artistas e produtores
          </p>
          <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            Descobrir Pessoas
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default RightSidebar;