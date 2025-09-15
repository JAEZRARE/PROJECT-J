import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { FAN_CLUB_ARTISTS } from '../data/fanClubData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/ui/tabs';
import {
  Search,
  MapPin,
  Music,
  Users,
  Play,
  Heart,
  MessageCircle,
  Share2,
  Filter,
  Headphones,
  Mic,
  Guitar,
  Piano,
  Drum,
  Star,
  TrendingUp,
  Globe,
  Verified,
  Clock,
  Eye
} from 'lucide-react';

const DiscoverPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedUserType, setSelectedUserType] = useState('');

  const genres = [
    'Trap', 'Hip Hop', 'MPB', 'Sertanejo', 'Funk', 'Pop', 'Rock',
    'Electronic', 'Jazz', 'Reggae', 'Blues', 'Classical', 'R&B'
  ];

  const locations = [
    'São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Salvador', 
    'Brasília', 'Fortaleza', 'Recife', 'Porto Alegre'
  ];

  const userTypes = [
    'Artista', 'Produtor', 'DJ', 'Compositor', 'Instrumentista', 
    'Vocalista', 'Banda', 'Label'
  ];

  const trendingArtists = [
    {
      id: 1,
      name: 'Carlos Rodriguez',
      username: '@carlosbeats',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      type: 'Producer',
      genre: 'Trap',
      location: 'São Paulo',
      followers: 12500,
      tracks: 89,
      isVerified: true,
      isOnline: true,
      compatibility: 94,
      recentTrack: {
        title: 'Beat Trap Pesado',
        plays: '25k',
        likes: 1200
      }
    },
    {
      id: 2,
      name: 'Maria Santos',
      username: '@mariasounds',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=100&h=100&fit=crop',
      type: 'Artista',
      genre: 'MPB',
      location: 'Rio de Janeiro',
      followers: 8900,
      tracks: 45,
      isVerified: false,
      isOnline: false,
      compatibility: 87,
      recentTrack: {
        title: 'Caminhos Sonoros',
        plays: '18k',
        likes: 890
      }
    },
    {
      id: 3,
      name: 'DJ Luna',
      username: '@djluna',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      type: 'DJ',
      genre: 'Electronic',
      location: 'Belo Horizonte',
      followers: 15200,
      tracks: 156,
      isVerified: true,
      isOnline: true,
      compatibility: 91,
      recentTrack: {
        title: 'Progressive Night',
        plays: '42k',
        likes: 2100
      }
    },
    {
      id: 4,
      name: 'João Melodia',
      username: '@joaomelodic',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      type: 'Compositor',
      genre: 'Pop',
      location: 'Salvador',
      followers: 6700,
      tracks: 67,
      isVerified: false,
      isOnline: true,
      compatibility: 78,
      recentTrack: {
        title: 'Melodias do Coração',
        plays: '12k',
        likes: 567
      }
    }
  ];

  const trendingTracks = [
    {
      id: 1,
      title: 'Trap Revolution',
      artist: 'Carlos Rodriguez',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop',
      duration: '3:24',
      plays: '125k',
      likes: 4500,
      genre: 'Trap',
      trending: true
    },
    {
      id: 2,
      title: 'Noites de Verão',
      artist: 'Maria Santos',
      cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=60&h=60&fit=crop',
      duration: '4:12',
      plays: '89k',
      likes: 2800,
      genre: 'MPB',
      trending: false
    },
    {
      id: 3,
      title: 'Bass Drop Master',
      artist: 'DJ Luna',
      cover: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=60&h=60&fit=crop',
      duration: '5:45',
      plays: '234k',
      likes: 8900,
      genre: 'Electronic',
      trending: true
    }
  ];

  const events = [
    {
      id: 1,
      name: 'Festival Trap BR 2024',
      date: '15 Mar 2024',
      location: 'São Paulo',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=300&h=200&fit=crop',
      attendees: 1200,
      price: 'R$ 80',
      genres: ['Trap', 'Hip Hop']
    },
    {
      id: 2,
      name: 'Noite da MPB Contemporânea',
      date: '22 Mar 2024',
      location: 'Rio de Janeiro',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=200&fit=crop',
      attendees: 800,
      price: 'R$ 120',
      genres: ['MPB', 'Jazz']
    }
  ];

  const filteredArtists = trendingArtists.filter(artist => {
    const matchesSearch = artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         artist.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === '' || selectedGenre === 'all' || artist.genre === selectedGenre;
    const matchesLocation = selectedLocation === '' || selectedLocation === 'all' || artist.location === selectedLocation;
    const matchesType = selectedUserType === '' || selectedUserType === 'all' || artist.type === selectedUserType;
    
    return matchesSearch && matchesGenre && matchesLocation && matchesType;
  });

  const getCompatibilityColor = (score) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'Producer': return <Headphones className="w-4 h-4" />;
      case 'DJ': return <Drum className="w-4 h-4" />;
      case 'Artista': return <Mic className="w-4 h-4" />;
      case 'Compositor': return <Piano className="w-4 h-4" />;
      case 'Instrumentista': return <Guitar className="w-4 h-4" />;
      default: return <Music className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Descobrir
          </h1>
          <Badge variant="outline" className="px-3 py-1">
            <Globe className="w-4 h-4 mr-1" />
            {filteredArtists.length} artistas encontrados
          </Badge>
        </div>

        {/* Search and Filters */}
        <Card className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Buscar artistas, produtores..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger>
                <SelectValue placeholder="Gênero" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os gêneros</SelectItem>
                {genres.map(genre => (
                  <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Localização" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as cidades</SelectItem>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>{location}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedUserType} onValueChange={setSelectedUserType}>
              <SelectTrigger>
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tipos</SelectItem>
                {userTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="artists" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="artists">Artistas</TabsTrigger>
          <TabsTrigger value="tracks">Tracks</TabsTrigger>
          <TabsTrigger value="events">Eventos</TabsTrigger>
          <TabsTrigger value="trending">Trending</TabsTrigger>
        </TabsList>

        <TabsContent value="artists">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtists.map(artist => (
              <Card key={artist.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img 
                        src={artist.avatar} 
                        alt={artist.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      {artist.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1">
                        <h3 className="font-semibold truncate">{artist.name}</h3>
                        {artist.isVerified && (
                          <Verified className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{artist.username}</p>
                      
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {getTypeIcon(artist.type)}
                          <span className="ml-1">{artist.type}</span>
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {artist.genre}
                        </Badge>
                      </div>

                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {artist.location}
                        </span>
                        <span className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {artist.followers.toLocaleString()}
                        </span>
                      </div>

                      {/* Compatibility Score */}
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getCompatibilityColor(artist.compatibility)}`}
                            style={{ width: `${artist.compatibility}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium">{artist.compatibility}% compatível</span>
                      </div>

                      {/* Recent Track */}
                      <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium truncate">{artist.recentTrack.title}</p>
                            <div className="flex items-center space-x-2 text-xs text-gray-600">
                              <span className="flex items-center">
                                <Play className="w-3 h-3 mr-1" />
                                {artist.recentTrack.plays}
                              </span>
                              <span className="flex items-center">
                                <Heart className="w-3 h-3 mr-1" />
                                {artist.recentTrack.likes}
                              </span>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <Play className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2 mt-3">
                        <Button size="sm" className="flex-1">
                          <Users className="w-3 h-3 mr-1" />
                          Conectar
                        </Button>
                        {/* Fan Club Button - só mostra se artista tem fan club */}
                        {FAN_CLUB_ARTISTS.find(fanArtist => fanArtist.name === artist.name) && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="border-purple-200 text-purple-600 hover:bg-purple-50"
                            onClick={() => navigate(`/fan-club/${FAN_CLUB_ARTISTS.find(fanArtist => fanArtist.name === artist.name).id}`)}
                          >
                            <Heart className="w-3 h-3 mr-1" />
                            Fan Club
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tracks">
          <div className="space-y-4">
            {trendingTracks.map(track => (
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
                        className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-black/70 hover:bg-black/90"
                      >
                        <Play className="w-4 h-4 text-white" />
                      </Button>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold">{track.title}</h3>
                        {track.trending && (
                          <Badge className="bg-red-500">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-600">{track.artist}</p>
                      
                      <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {track.duration}
                        </span>
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {track.plays}
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-3 h-3 mr-1" />
                          {track.likes}
                        </span>
                        <Badge variant="outline">{track.genre}</Badge>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Heart className="w-4 h-4" />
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

        <TabsContent value="events">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map(event => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-black/70 text-white">
                      {event.price}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{event.name}</h3>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {event.attendees} interessados
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mt-3">
                    {event.genres.map(genre => (
                      <Badge key={genre} variant="outline" className="text-xs">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button className="w-full mt-4">
                    Tenho Interesse
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trending">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Artistas em Alta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {trendingArtists.slice(0, 3).map((artist, index) => (
                  <div key={artist.id} className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm rounded-full">
                      {index + 1}
                    </div>
                    <img 
                      src={artist.avatar} 
                      alt={artist.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="font-medium">{artist.name}</div>
                      <div className="text-sm text-gray-600">{artist.followers.toLocaleString()} seguidores</div>
                    </div>
                    <Badge variant="outline">{artist.genre}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Top Gêneros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {['Trap', 'MPB', 'Electronic', 'Pop', 'Hip Hop'].map((genre, index) => (
                  <div key={genre} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-gray-100 text-gray-600 font-bold text-sm rounded-full">
                        {index + 1}
                      </div>
                      <span className="font-medium">{genre}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {Math.floor(Math.random() * 50 + 10)}k artistas
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DiscoverPage;