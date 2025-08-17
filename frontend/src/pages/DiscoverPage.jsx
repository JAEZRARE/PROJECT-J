import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Progress } from '../components/ui/progress';
import { 
  Search, 
  Filter, 
  Users, 
  Music, 
  Star,
  MapPin,
  Play,
  Heart,
  UserPlus,
  Zap
} from 'lucide-react';
import { mockUsers, mockSuggestions, PERSONALITY_TYPES } from '../data/mock';

const DiscoverPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedPersonality, setSelectedPersonality] = useState('');

  const allUsers = [...mockUsers, ...mockSuggestions];
  
  const genres = ['Trap', 'Hip-Hop', 'R&B', 'MPB', 'Bossa Nova', 'Jazz', 'Synthwave', 'Eletrônica', 'Rock', 'Metal'];
  
  const personalityColors = {
    [PERSONALITY_TYPES.COLERICO]: 'bg-red-100 text-red-700 border-red-200',
    [PERSONALITY_TYPES.FLEUMATICO]: 'bg-blue-100 text-blue-700 border-blue-200',
    [PERSONALITY_TYPES.MELANCOLICO]: 'bg-purple-100 text-purple-700 border-purple-200',
    [PERSONALITY_TYPES.SANGUINEO]: 'bg-yellow-100 text-yellow-700 border-yellow-200'
  };

  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = !selectedGenre || user.genres.includes(selectedGenre);
    const matchesPersonality = !selectedPersonality || user.personality.includes(selectedPersonality);
    
    return matchesSearch && matchesGenre && matchesPersonality;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Descobrir Talentos</h1>
            <p className="text-gray-600">Encontre artistas e produtores compatíveis com sua personalidade musical</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar por nome ou username..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Genre Filter */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Gêneros Musicais</p>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant={selectedGenre === '' ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGenre('')}
              >
                Todos
              </Button>
              {genres.map((genre) => (
                <Button
                  key={genre}
                  variant={selectedGenre === genre ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </Button>
              ))}
            </div>
          </div>

          {/* Personality Filter */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Tipos de Personalidade</p>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant={selectedPersonality === '' ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPersonality('')}
              >
                Todos
              </Button>
              {Object.values(PERSONALITY_TYPES).map((personality) => (
                <Button
                  key={personality}
                  variant={selectedPersonality === personality ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedPersonality(personality)}
                  className={selectedPersonality === personality ? personalityColors[personality] : ''}
                >
                  {personality}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-0">
              {/* Cover Image */}
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={user.coverImage} 
                  alt={user.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-white/20 text-white backdrop-blur-sm">
                      {user.type}
                    </Badge>
                    {user.compatibility && (
                      <Badge className="bg-green-500 text-white">
                        {user.compatibility}% match
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="p-4">
                <div className="flex items-start space-x-3 mb-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {user.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-500">{user.username}</p>
                    {user.location && (
                      <p className="text-xs text-gray-400 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {user.location}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{user.bio}</p>

                {/* Personality Types */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {user.personality.map((type, index) => (
                    <Badge key={index} variant="outline" className={personalityColors[type] || 'border-gray-200'}>
                      {type}
                    </Badge>
                  ))}
                </div>

                {/* Genres */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {user.genres.slice(0, 3).map((genre, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      #{genre}
                    </Badge>
                  ))}
                  {user.genres.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{user.genres.length - 3} mais
                    </Badge>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {user.connections} conexões
                  </span>
                  {user.portfolio && (
                    <span className="flex items-center">
                      <Music className="w-4 h-4 mr-1" />
                      {user.portfolio.length} projetos
                    </span>
                  )}
                </div>

                {/* Compatibility Bar */}
                {user.compatibility && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-700">Compatibilidade</span>
                      <span className="text-xs font-medium text-gray-900">{user.compatibility}%</span>
                    </div>
                    <Progress value={user.compatibility} className="h-2" />
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button className="flex-1" size="sm">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Conectar
                  </Button>
                  <Button variant="outline" size="sm">
                    <Heart className="w-4 h-4" />
                  </Button>
                  {user.portfolio && user.portfolio.length > 0 && (
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredUsers.length === 0 && (
        <Card className="p-8 text-center">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum resultado encontrado</h3>
          <p className="text-gray-600 mb-4">
            Tente ajustar os filtros ou usar termos de busca diferentes.
          </p>
          <Button onClick={() => {
            setSearchQuery('');
            setSelectedGenre('');
            setSelectedPersonality('');
          }}>
            Limpar Filtros
          </Button>
        </Card>
      )}
    </div>
  );
};

export default DiscoverPage;