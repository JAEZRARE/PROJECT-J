import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import AnimatedCard from './AnimatedCard';
import InteractiveButton from './InteractiveButton';
import { 
  Plus, 
  Music, 
  Play, 
  Pause,
  Heart, 
  Share2, 
  MoreHorizontal,
  Lock,
  Globe,
  Users,
  Clock,
  Shuffle,
  Repeat,
  Volume2,
  Download,
  Edit,
  Trash2,
  Eye,
  UserPlus,
  Search
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { enhancedPlaylists, PLAYLIST_TYPES, PLAYLIST_MOODS } from '../data/enhancedMock';

const PlaylistManager = ({ userPlaylists = enhancedPlaylists, currentUser }) => {
  const [playlists, setPlaylists] = useState(userPlaylists);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const [createPlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [newPlaylist, setNewPlaylist] = useState({
    name: '',
    description: '',
    is_public: true,
    is_collaborative: false,
    mood: PLAYLIST_MOODS.ENERGETIC,
    cover: null
  });

  const filteredPlaylists = playlists.filter(playlist => {
    const matchesSearch = playlist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         playlist.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || 
                       (filterType === 'public' && playlist.is_public) ||
                       (filterType === 'private' && !playlist.is_public) ||
                       (filterType === 'collaborative' && playlist.is_collaborative);
    
    return matchesSearch && matchesType;
  });

  const handleCreatePlaylist = () => {
    const playlist = {
      id: `pl${Date.now()}`,
      ...newPlaylist,
      created_by: currentUser || { id: 1, name: 'Você', username: '@you' },
      tracks_count: 0,
      duration: 0,
      followers: 0,
      plays: 0,
      likes: 0,
      saves: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      tracks: []
    };

    setPlaylists([playlist, ...playlists]);
    setNewPlaylist({
      name: '',
      description: '',
      is_public: true,
      is_collaborative: false,
      mood: PLAYLIST_MOODS.ENERGETIC,
      cover: null
    });
    setCreatePlaylistOpen(false);
  };

  const handlePlayPause = (playlist, track = null) => {
    if (selectedPlaylist?.id === playlist.id && currentTrack === track) {
      setIsPlaying(!isPlaying);
    } else {
      setSelectedPlaylist(playlist);
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}min`;
    }
    return `${minutes}min`;
  };

  const getMoodColor = (mood) => {
    const colors = {
      [PLAYLIST_MOODS.ENERGETIC]: 'bg-red-100 text-red-700',
      [PLAYLIST_MOODS.CHILL]: 'bg-blue-100 text-blue-700',
      [PLAYLIST_MOODS.FOCUS]: 'bg-purple-100 text-purple-700',
      [PLAYLIST_MOODS.WORKOUT]: 'bg-orange-100 text-orange-700',
      [PLAYLIST_MOODS.PARTY]: 'bg-pink-100 text-pink-700',
      [PLAYLIST_MOODS.ROMANTIC]: 'bg-rose-100 text-rose-700',
      [PLAYLIST_MOODS.MELANCHOLY]: 'bg-gray-100 text-gray-700',
      [PLAYLIST_MOODS.MOTIVATIONAL]: 'bg-yellow-100 text-yellow-700'
    };
    return colors[mood] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Minhas Playlists</h2>
          <p className="text-gray-600 dark:text-gray-400">Organize sua música favorita em coleções</p>
        </div>

        <Dialog open={createPlaylistOpen} onOpenChange={setCreatePlaylistOpen}>
          <DialogTrigger asChild>
            <InteractiveButton className="bg-gradient-to-r from-purple-600 to-blue-600" effect="pulse">
              <Plus className="w-4 h-4 mr-2" />
              Nova Playlist
            </InteractiveButton>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Nova Playlist</DialogTitle>
            </DialogHeader>
            <CreatePlaylistForm 
              newPlaylist={newPlaylist}
              setNewPlaylist={setNewPlaylist}
              onSubmit={handleCreatePlaylist}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar playlists..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filtrar por tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="public">Públicas</SelectItem>
                <SelectItem value="private">Privadas</SelectItem>
                <SelectItem value="collaborative">Colaborativas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Music className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{playlists.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Globe className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {playlists.filter(p => p.is_public).length}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Públicas</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {playlists.reduce((sum, p) => sum + p.followers, 0)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Seguidores</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <Play className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {playlists.reduce((sum, p) => sum + p.plays, 0).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Reproduções</p>
          </CardContent>
        </Card>
      </div>

      {/* Playlists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaylists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            isPlaying={isPlaying && selectedPlaylist?.id === playlist.id}
            onPlayPause={() => handlePlayPause(playlist)}
            onView={() => setSelectedPlaylist(playlist)}
            getMoodColor={getMoodColor}
            formatDuration={formatDuration}
          />
        ))}
      </div>

      {/* No Results */}
      {filteredPlaylists.length === 0 && (
        <Card className="p-12 text-center">
          <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Nenhuma playlist encontrada
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchQuery ? 'Tente ajustar sua busca' : 'Crie sua primeira playlist para começar'}
          </p>
          {!searchQuery && (
            <InteractiveButton 
              onClick={() => setCreatePlaylistOpen(true)}
              className="bg-gradient-to-r from-purple-600 to-blue-600"
              effect="pulse"
            >
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeira Playlist
            </InteractiveButton>
          )}
        </Card>
      )}

      {/* Detailed Playlist View */}
      {selectedPlaylist && (
        <Dialog open={!!selectedPlaylist} onOpenChange={() => setSelectedPlaylist(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
            <PlaylistDetailView 
              playlist={selectedPlaylist}
              isPlaying={isPlaying}
              currentTrack={currentTrack}
              onPlayPause={handlePlayPause}
              formatDuration={formatDuration}
              getMoodColor={getMoodColor}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

// Playlist Card Component
const PlaylistCard = ({ playlist, isPlaying, onPlayPause, onView, getMoodColor, formatDuration }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <AnimatedCard hoverEffect="lift" className="overflow-hidden">
      <div className="relative">
        <img 
          src={playlist.cover} 
          alt={playlist.name}
          className="w-full h-48 object-cover"
        />
        
        {/* Overlay Controls */}
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center group">
          <InteractiveButton
            onClick={onPlayPause}
            className="opacity-0 group-hover:opacity-100 bg-white text-black hover:bg-gray-100 rounded-full p-4 transform scale-90 group-hover:scale-100 transition-all"
            effect="pulse"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </InteractiveButton>
        </div>

        {/* Privacy Badge */}
        <div className="absolute top-3 left-3">
          {playlist.is_public ? (
            <Badge className="bg-green-100 text-green-700 border-green-200">
              <Globe className="w-3 h-3 mr-1" />
              Pública
            </Badge>
          ) : (
            <Badge className="bg-gray-100 text-gray-700 border-gray-200">
              <Lock className="w-3 h-3 mr-1" />
              Privada
            </Badge>
          )}
        </div>

        {/* Collaborative Badge */}
        {playlist.is_collaborative && (
          <Badge className="absolute top-3 right-3 bg-blue-100 text-blue-700 border-blue-200">
            <Users className="w-3 h-3 mr-1" />
            Collab
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1 line-clamp-1">
              {playlist.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {playlist.description}
            </p>
          </div>
          
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Creator Info */}
        <div className="flex items-center space-x-2 mb-3">
          <Avatar className="w-6 h-6">
            <AvatarImage src={playlist.created_by.avatar} alt={playlist.created_by.name} />
            <AvatarFallback className="text-xs">{playlist.created_by.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {playlist.created_by.name}
          </span>
        </div>

        {/* Mood & Genres */}
        <div className="flex flex-wrap gap-1 mb-3">
          <Badge className={`text-xs ${getMoodColor(playlist.mood)}`}>
            {playlist.mood}
          </Badge>
          {playlist.genres?.slice(0, 2).map((genre, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {genre}
            </Badge>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center space-x-3">
            <span>{playlist.tracks_count} faixas</span>
            <span>•</span>
            <span>{formatDuration(playlist.duration)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Heart className="w-4 h-4" />
            <span>{playlist.followers}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <InteractiveButton 
            onClick={onView}
            className="flex-1" 
            variant="outline"
            effect="ripple"
          >
            <Eye className="w-4 h-4 mr-2" />
            Ver
          </InteractiveButton>
          
          <InteractiveButton
            onClick={() => setIsLiked(!isLiked)}
            variant="ghost"
            className={isLiked ? 'text-red-600' : 'text-gray-600'}
            effect="pulse"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </InteractiveButton>
          
          <InteractiveButton variant="ghost" effect="ripple">
            <Share2 className="w-4 h-4" />
          </InteractiveButton>
        </div>
      </CardContent>
    </AnimatedCard>
  );
};

// Create Playlist Form Component
const CreatePlaylistForm = ({ newPlaylist, setNewPlaylist, onSubmit }) => {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">Nome da Playlist</Label>
        <Input
          id="name"
          placeholder="Minha playlist incrível"
          value={newPlaylist.name}
          onChange={(e) => setNewPlaylist({ ...newPlaylist, name: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          placeholder="Descreva sua playlist..."
          value={newPlaylist.description}
          onChange={(e) => setNewPlaylist({ ...newPlaylist, description: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="mood">Mood</Label>
        <Select value={newPlaylist.mood} onValueChange={(value) => setNewPlaylist({ ...newPlaylist, mood: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.values(PLAYLIST_MOODS).map((mood) => (
              <SelectItem key={mood} value={mood}>
                {mood.charAt(0).toUpperCase() + mood.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="public"
          checked={newPlaylist.is_public}
          onCheckedChange={(checked) => setNewPlaylist({ ...newPlaylist, is_public: checked })}
        />
        <Label htmlFor="public">Playlist pública</Label>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="collaborative"
          checked={newPlaylist.is_collaborative}
          onCheckedChange={(checked) => setNewPlaylist({ ...newPlaylist, is_collaborative: checked })}
        />
        <Label htmlFor="collaborative">Permitir colaboração</Label>
      </div>

      <div className="flex space-x-3 pt-4">
        <InteractiveButton 
          onClick={onSubmit}
          disabled={!newPlaylist.name.trim()}
          className="flex-1"
          effect="pulse"
        >
          Criar Playlist
        </InteractiveButton>
      </div>
    </div>
  );
};

// Playlist Detail View Component
const PlaylistDetailView = ({ playlist, isPlaying, currentTrack, onPlayPause, formatDuration, getMoodColor }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start space-x-6">
        <img 
          src={playlist.cover} 
          alt={playlist.name}
          className="w-48 h-48 rounded-lg shadow-lg"
        />
        
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {playlist.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{playlist.description}</p>
          
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="w-8 h-8">
              <AvatarImage src={playlist.created_by.avatar} alt={playlist.created_by.name} />
              <AvatarFallback>{playlist.created_by.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              {playlist.created_by.name}
            </span>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600 dark:text-gray-400">
              {playlist.tracks_count} músicas, {formatDuration(playlist.duration)}
            </span>
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <InteractiveButton 
              onClick={() => onPlayPause(playlist)}
              className="bg-green-600 hover:bg-green-700 rounded-full px-8"
              effect="pulse"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 mr-2" />
              ) : (
                <Play className="w-5 h-5 mr-2 ml-1" />
              )}
              {isPlaying ? 'Pausar' : 'Reproduzir'}
            </InteractiveButton>
            
            <InteractiveButton variant="outline" effect="ripple">
              <Heart className="w-4 h-4 mr-2" />
              Curtir
            </InteractiveButton>
            
            <InteractiveButton variant="outline" effect="ripple">
              <Download className="w-4 h-4 mr-2" />
              Download
            </InteractiveButton>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <span>{playlist.followers.toLocaleString()} seguidores</span>
            <span>{playlist.plays.toLocaleString()} reproduções</span>
            <span>{playlist.likes.toLocaleString()} curtidas</span>
          </div>
        </div>
      </div>

      {/* Track List */}
      {playlist.tracks && playlist.tracks.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Faixas</h3>
          <div className="space-y-2">
            {playlist.tracks.map((track, index) => (
              <div 
                key={track.id}
                className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
              >
                <span className="text-gray-500 w-6 text-sm">{index + 1}</span>
                
                <InteractiveButton
                  onClick={() => onPlayPause(playlist, track)}
                  variant="ghost"
                  size="sm"
                  className="opacity-0 group-hover:opacity-100"
                  effect="pulse"
                >
                  {currentTrack?.id === track.id && isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </InteractiveButton>
                
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-gray-100">{track.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{track.artist}</p>
                </div>
                
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                </div>
                
                <InteractiveButton variant="ghost" size="sm" effect="pulse">
                  <Heart className="w-4 h-4" />
                </InteractiveButton>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlaylistManager;