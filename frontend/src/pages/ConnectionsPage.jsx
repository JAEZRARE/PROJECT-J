import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Search, 
  Users, 
  MessageCircle,
  UserPlus,
  UserCheck,
  Clock,
  Star,
  Filter,
  Heart,
  Music
} from 'lucide-react';
import { mockUsers, mockSuggestions, PERSONALITY_TYPES } from '../data/mock';

const ConnectionsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('connections');

  // Mock data for different connection states
  const connections = mockUsers;
  const suggestions = mockSuggestions;
  const pendingRequests = [
    {
      id: 6,
      name: 'Lucas Mendes',
      username: '@lucasbeats',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      type: 'producer',
      personality: [PERSONALITY_TYPES.COLERICO],
      bio: 'Produtor de funk e trap. Buscando novas parcerias.',
      mutualConnections: 12,
      requestDate: '2 dias'
    }
  ];

  const personalityColors = {
    [PERSONALITY_TYPES.COLERICO]: 'bg-red-100 text-red-700',
    [PERSONALITY_TYPES.FLEUMATICO]: 'bg-blue-100 text-blue-700',
    [PERSONALITY_TYPES.MELANCOLICO]: 'bg-purple-100 text-purple-700',
    [PERSONALITY_TYPES.SANGUINEO]: 'bg-yellow-100 text-yellow-700'
  };

  const filteredConnections = connections.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ConnectionCard = ({ user, type = 'connected', onAction }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {user.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.username}</p>
                <Badge variant="outline" className="mt-1 text-xs">
                  {user.type}
                </Badge>
              </div>
              
              {type === 'connected' && (
                <Button variant="outline" size="sm">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Chat
                </Button>
              )}
              
              {type === 'suggestion' && (
                <Button size="sm" onClick={() => onAction && onAction(user.id, 'connect')}>
                  <UserPlus className="w-4 h-4 mr-1" />
                  Conectar
                </Button>
              )}
              
              {type === 'pending' && (
                <div className="flex space-x-2">
                  <Button size="sm" onClick={() => onAction && onAction(user.id, 'accept')}>
                    <UserCheck className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => onAction && onAction(user.id, 'reject')}>
                    ✕
                  </Button>
                </div>
              )}
            </div>

            <p className="text-sm text-gray-700 mb-3 line-clamp-2">{user.bio}</p>

            {/* Personality badges */}
            <div className="flex flex-wrap gap-1 mb-3">
              {user.personality.map((trait, index) => (
                <Badge key={index} className={`text-xs ${personalityColors[trait]}`}>
                  {trait}
                </Badge>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <Users className="w-4 h-4 mr-1" />
                {user.connections || 0} conexões
              </span>
              {user.portfolio && (
                <span className="flex items-center">
                  <Music className="w-4 h-4 mr-1" />
                  {user.portfolio.length} projetos
                </span>
              )}
              {user.compatibility && (
                <span className="flex items-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-500" />
                  {user.compatibility}% match
                </span>
              )}
              {user.mutualConnections && (
                <span className="text-blue-600">
                  {user.mutualConnections} amigos em comum
                </span>
              )}
              {user.requestDate && (
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  há {user.requestDate}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const handleAction = (userId, action) => {
    console.log(`Action ${action} for user ${userId}`);
    // Here you would handle the action (accept, reject, connect, etc.)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Minhas Conexões</h1>
              <p className="text-gray-600">Gerencie suas conexões e descubra novos talentos</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-gray-900">234</p>
            <p className="text-sm text-gray-600">Total de conexões</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar conexões..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="connections" className="flex items-center">
            <UserCheck className="w-4 h-4 mr-2" />
            Conexões ({connections.length})
          </TabsTrigger>
          <TabsTrigger value="suggestions" className="flex items-center">
            <Heart className="w-4 h-4 mr-2" />
            Sugestões ({suggestions.length})
          </TabsTrigger>
          <TabsTrigger value="pending" className="flex items-center">
            <Clock className="w-4 h-4 mr-2" />
            Pendentes ({pendingRequests.length})
          </TabsTrigger>
        </TabsList>

        {/* Connected Users */}
        <TabsContent value="connections" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Suas Conexões ({filteredConnections.length})
            </h2>
            <Button variant="outline" size="sm">
              Ordenar por: Recentes
            </Button>
          </div>
          
          <div className="grid gap-4">
            {filteredConnections.map((user) => (
              <ConnectionCard
                key={user.id}
                user={user}
                type="connected"
                onAction={handleAction}
              />
            ))}
          </div>

          {filteredConnections.length === 0 && searchQuery && (
            <Card className="p-8 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhuma conexão encontrada
              </h3>
              <p className="text-gray-600">
                Tente buscar com outros termos ou limpe o filtro.
              </p>
            </Card>
          )}
        </TabsContent>

        {/* Suggestions */}
        <TabsContent value="suggestions" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Sugestões para Você
            </h2>
            <p className="text-sm text-gray-600">
              Baseado em compatibilidade de personalidade
            </p>
          </div>
          
          <div className="grid gap-4">
            {suggestions.map((user) => (
              <ConnectionCard
                key={user.id}
                user={user}
                type="suggestion"
                onAction={handleAction}
              />
            ))}
          </div>
        </TabsContent>

        {/* Pending Requests */}
        <TabsContent value="pending" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Solicitações Pendentes
            </h2>
            <Button variant="outline" size="sm">
              Aceitar Todas
            </Button>
          </div>
          
          <div className="grid gap-4">
            {pendingRequests.map((user) => (
              <ConnectionCard
                key={user.id}
                user={user}
                type="pending"
                onAction={handleAction}
              />
            ))}
          </div>

          {pendingRequests.length === 0 && (
            <Card className="p-8 text-center">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhuma solicitação pendente
              </h3>
              <p className="text-gray-600">
                Todas as suas solicitações foram respondidas.
              </p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ConnectionsPage;