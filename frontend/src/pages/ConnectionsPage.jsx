import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/ui/tabs';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '../components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import {
  Search,
  Users,
  UserPlus,
  UserMinus,
  MessageCircle,
  Music,
  MapPin,
  Clock,
  Check,
  X,
  Filter,
  Heart,
  Star,
  Eye,
  Headphones,
  Mic,
  Guitar,
  Piano,
  Verified,
  Send,
  UserCheck
} from 'lucide-react';

const ConnectionsPage = () => {
  const [activeTab, setActiveTab] = useState('connections');
  const [searchQuery, setSearchQuery] = useState('');

  const connections = [
    {
      id: 1,
      name: 'Maria Santos',
      username: '@mariasounds',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=100&h=100&fit=crop',
      type: 'Artista',
      genre: 'MPB',
      location: 'Rio de Janeiro',
      isVerified: false,
      isOnline: true,
      connectedSince: '2024-01-15',
      mutualConnections: 12,
      lastInteraction: '2 dias atrás',
      collaborations: 3,
      compatibility: 87
    },
    {
      id: 2,
      name: 'DJ Luna',
      username: '@djluna',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      type: 'DJ',
      genre: 'Electronic',
      location: 'Belo Horizonte',
      isVerified: true,
      isOnline: false,
      connectedSince: '2024-02-02',
      mutualConnections: 8,
      lastInteraction: '1 semana atrás',
      collaborations: 1,
      compatibility: 91
    },
    {
      id: 3,
      name: 'João Melodia',
      username: '@joaomelodic',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      type: 'Compositor',
      genre: 'Pop',
      location: 'Salvador',
      isVerified: false,
      isOnline: true,
      connectedSince: '2024-01-28',
      mutualConnections: 5,
      lastInteraction: 'Hoje',
      collaborations: 0,
      compatibility: 78
    }
  ];

  const requests = [
    {
      id: 1,
      name: 'Ana Beatriz',
      username: '@anabeats',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop',
      type: 'Producer',
      genre: 'Trap',
      location: 'São Paulo',
      message: 'Oi Carlos! Adorei seus beats de trap. Gostaria de colaborar em alguns projetos. Trabalho principalmente com artistas da cena underground paulista.',
      sentDate: '1 dia atrás',
      mutualConnections: 15,
      compatibility: 92
    },
    {
      id: 2,
      name: 'Rafael Drums',
      username: '@rafadrums',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      type: 'Instrumentista',
      genre: 'Rock',
      location: 'Curitiba',
      message: 'E aí! Sou baterista e quero expandir para trap e hip hop. Que tal trocarmos uma ideia?',
      sentDate: '3 dias atrás',
      mutualConnections: 3,
      compatibility: 65
    }
  ];

  const suggestions = [
    {
      id: 1,
      name: 'Sophia Melodic',
      username: '@sophiamelodic',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      type: 'Vocalista',
      genre: 'Pop',
      location: 'São Paulo',
      isVerified: true,
      followers: 25000,
      mutualConnections: 18,
      compatibility: 94,
      reason: 'Mesmo gênero musical e localização'
    },
    {
      id: 2,
      name: 'Bruno Bass',
      username: '@brunobass',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      type: 'Instrumentista',
      genre: 'Trap',
      location: 'Rio de Janeiro',
      isVerified: false,
      followers: 8900,
      mutualConnections: 7,
      compatibility: 89,
      reason: 'Alta compatibilidade musical'
    },
    {
      id: 3,
      name: 'Lara Synth',
      username: '@larasynth',
      avatar: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=100&h=100&fit=crop',
      type: 'Producer',
      genre: 'Electronic',
      location: 'São Paulo',
      isVerified: false,
      followers: 12300,
      mutualConnections: 11,
      compatibility: 86,
      reason: 'Conexões em comum'
    }
  ];

  const getTypeIcon = (type) => {
    switch(type) {
      case 'Producer': return <Headphones className="w-4 h-4" />;
      case 'DJ': return <Music className="w-4 h-4" />;
      case 'Artista': return <Mic className="w-4 h-4" />;
      case 'Compositor': return <Piano className="w-4 h-4" />;
      case 'Instrumentista': return <Guitar className="w-4 h-4" />;
      case 'Vocalista': return <Mic className="w-4 h-4" />;
      default: return <Music className="w-4 h-4" />;
    }
  };

  const getCompatibilityColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const filteredConnections = connections.filter(connection =>
    connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    connection.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    connection.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Conexões
          </h1>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Users className="w-4 h-4 mr-1" />
              {connections.length} conexões
            </Badge>
            <Badge variant="outline" className="px-3 py-1 bg-red-50 text-red-600">
              <UserPlus className="w-4 h-4 mr-1" />
              {requests.length} pedidos
            </Badge>
          </div>
        </div>

        {/* Search */}
        <Card className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Buscar conexões..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="connections">Minhas Conexões</TabsTrigger>
          <TabsTrigger value="requests" className="relative">
            Pedidos
            {requests.length > 0 && (
              <Badge className="ml-2 px-1.5 py-0.5 text-xs bg-red-500">
                {requests.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="suggestions">Sugestões</TabsTrigger>
          <TabsTrigger value="sent">Enviados</TabsTrigger>
        </TabsList>

        <TabsContent value="connections">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConnections.map(connection => (
              <Card key={connection.id} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={connection.avatar} alt={connection.name} />
                        <AvatarFallback>{connection.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      {connection.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1">
                        <h3 className="font-semibold truncate">{connection.name}</h3>
                        {connection.isVerified && (
                          <Verified className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{connection.username}</p>
                      
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {getTypeIcon(connection.type)}
                          <span className="ml-1">{connection.type}</span>
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {connection.genre}
                        </Badge>
                      </div>

                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {connection.location}
                        </span>
                      </div>

                      {/* Connection Stats */}
                      <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-gray-600">
                        <div>
                          <span className="font-medium">{connection.mutualConnections}</span> conexões mútuas
                        </div>
                        <div>
                          <span className="font-medium">{connection.collaborations}</span> colaborações
                        </div>
                        <div className="col-span-2">
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            Última interação: {connection.lastInteraction}
                          </span>
                        </div>
                      </div>

                      {/* Compatibility */}
                      <div className={`flex items-center justify-center mt-3 px-2 py-1 rounded-full text-xs font-medium ${getCompatibilityColor(connection.compatibility)}`}>
                        <Star className="w-3 h-3 mr-1" />
                        {connection.compatibility}% compatível
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2 mt-3">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="flex-1">
                              <MessageCircle className="w-3 h-3 mr-1" />
                              Conversar
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Enviar Mensagem para {connection.name}</DialogTitle>
                            </DialogHeader>
                            <Textarea placeholder="Digite sua mensagem..." className="min-h-[100px]" />
                            <DialogFooter>
                              <Button>
                                <Send className="w-4 h-4 mr-1" />
                                Enviar
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        
                        <Button size="sm" variant="outline">
                          <Eye className="w-3 h-3" />
                        </Button>
                        
                        <Button size="sm" variant="outline">
                          <UserMinus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="requests">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Pedidos de Conexão</h2>
              <Badge variant="outline">{requests.length} pendentes</Badge>
            </div>
            
            {requests.map(request => (
              <Card key={request.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={request.avatar} alt={request.name} />
                      <AvatarFallback>{request.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{request.name}</h3>
                          <p className="text-gray-600">{request.username}</p>
                        </div>
                        <Badge className={`${getCompatibilityColor(request.compatibility)}`}>
                          {request.compatibility}% compatível
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                        <span className="flex items-center">
                          {getTypeIcon(request.type)}
                          <span className="ml-1">{request.type}</span>
                        </span>
                        <span className="flex items-center">
                          <Music className="w-3 h-3 mr-1" />
                          {request.genre}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {request.location}
                        </span>
                        <span className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {request.mutualConnections} conexões mútuas
                        </span>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-3 mb-4">
                        <p className="text-sm text-gray-700">{request.message}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {request.sentDate}
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button size="sm">
                            <Check className="w-4 h-4 mr-1" />
                            Aceitar
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Responder
                          </Button>
                          <Button size="sm" variant="outline">
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="suggestions">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Sugestões para Você</h2>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-1" />
                Filtros
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {suggestions.map(suggestion => (
                <Card key={suggestion.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="text-center mb-4">
                      <Avatar className="w-20 h-20 mx-auto mb-3">
                        <AvatarImage src={suggestion.avatar} alt={suggestion.name} />
                        <AvatarFallback>{suggestion.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <h3 className="font-semibold">{suggestion.name}</h3>
                        {suggestion.isVerified && (
                          <Verified className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{suggestion.username}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center text-gray-600">
                          {getTypeIcon(suggestion.type)}
                          <span className="ml-1">{suggestion.type}</span>
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {suggestion.genre}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center text-gray-600">
                          <MapPin className="w-3 h-3 mr-1" />
                          {suggestion.location}
                        </span>
                        <span className="text-gray-600">
                          {suggestion.followers.toLocaleString()} seguidores
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center text-gray-600">
                          <Users className="w-3 h-3 mr-1" />
                          {suggestion.mutualConnections} conexões mútuas
                        </span>
                        <Badge className={`text-xs ${getCompatibilityColor(suggestion.compatibility)}`}>
                          {suggestion.compatibility}%
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-2 mb-4">
                      <p className="text-xs text-blue-700 text-center">{suggestion.reason}</p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="flex-1">
                            <UserPlus className="w-3 h-3 mr-1" />
                            Conectar
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Enviar Pedido de Conexão</DialogTitle>
                            <DialogDescription>
                              Envie uma mensagem personalizada para {suggestion.name}
                            </DialogDescription>
                          </DialogHeader>
                          <Textarea 
                            placeholder="Olá! Gostaria de conectar com você porque..." 
                            className="min-h-[100px]" 
                          />
                          <DialogFooter>
                            <Button>
                              <Send className="w-4 h-4 mr-1" />
                              Enviar Pedido
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      
                      <Button size="sm" variant="outline">
                        <Eye className="w-3 h-3" />
                      </Button>
                      
                      <Button size="sm" variant="outline">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="sent">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Pedidos Enviados</h2>
            
            <Card className="p-8 text-center">
              <UserCheck className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Nenhum pedido pendente
              </h3>
              <p className="text-gray-500 mb-4">
                Você não possui pedidos de conexão enviados aguardando resposta.
              </p>
              <Button onClick={() => setActiveTab('suggestions')}>
                <UserPlus className="w-4 h-4 mr-1" />
                Descobrir Pessoas
              </Button>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ConnectionsPage;