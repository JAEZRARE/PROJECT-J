import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import AnimatedCard from './AnimatedCard';
import InteractiveButton from './InteractiveButton';
import { 
  Users, 
  Star,
  MapPin,
  UserPlus,
  Heart,
  Music,
  Sparkles,
  Zap,
  Clock,
  Target,
  Flame,
  Award,
  TrendingUp
} from 'lucide-react';
import { mockSuggestions, trendingTopics, MUSICAL_STYLES } from '../data/mock';

const SmartSuggestions = () => {
  const [suggestions] = useState(mockSuggestions);
  const [connectedUsers, setConnectedUsers] = useState(new Set());

  const personalityColors = {
    [MUSICAL_STYLES.ROQUEIRO]: 'bg-red-100 text-red-700 border-red-200',
    [MUSICAL_STYLES.RASTAFARI]: 'bg-green-100 text-green-700 border-green-200',
    [MUSICAL_STYLES.FUNKEIRO]: 'bg-purple-100 text-purple-700 border-purple-200',
    [MUSICAL_STYLES.SAMBISTA]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    [MUSICAL_STYLES.TRAPEIRO]: 'bg-gray-100 text-gray-700 border-gray-200',
    [MUSICAL_STYLES.PAGODEIRO]: 'bg-orange-100 text-orange-700 border-orange-200',
    [MUSICAL_STYLES.SERTANEJO]: 'bg-brown-100 text-brown-700 border-brown-200',
    [MUSICAL_STYLES.MPBISTA]: 'bg-blue-100 text-blue-700 border-blue-200',
    [MUSICAL_STYLES.JAZZISTA]: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    [MUSICAL_STYLES.ELETRONICO]: 'bg-cyan-100 text-cyan-700 border-cyan-200'
  };

  const handleConnect = (userId) => {
    const newConnected = new Set(connectedUsers);
    newConnected.add(userId);
    setConnectedUsers(newConnected);
    
    // Simulate connection success with toast
    console.log('Conectado com sucesso!');
  };

  const getCompatibilityColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="space-y-6">
      {/* Smart Connection Suggestions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
            Conexões Inteligentes
            <Badge className="ml-2 bg-green-100 text-green-700">
              <Zap className="w-3 h-3 mr-1" />
              IA
            </Badge>
          </CardTitle>
          <p className="text-sm text-gray-600">
            Baseado em compatibilidade de personalidade e interesses musicais
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-4">
            {suggestions.map((user) => (
              <AnimatedCard key={user.id} className="p-4" hoverEffect="lift">
                <div className="flex items-start space-x-4">
                  {/* Avatar with online status */}
                  <div className="relative">
                    <Avatar className="w-16 h-16 border-2 border-white shadow-lg">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    {/* User Info */}
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{user.name}</h4>
                        <span className="text-sm text-gray-500">{user.username}</span>
                        <Badge variant="outline" className="text-xs capitalize">
                          {user.type}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-2">{user.bio}</p>
                      
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        <span>{user.location}</span>
                        <span>•</span>
                        <span>Nível {user.level}</span>
                      </div>
                    </div>

                    {/* Compatibility Score */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-700">
                          Compatibilidade Musical
                        </span>
                        <Badge className={`text-xs ${getCompatibilityColor(user.compatibility)}`}>
                          {user.compatibility}% match
                        </Badge>
                      </div>
                      <Progress value={user.compatibility} className="h-2" />
                    </div>

                    {/* Personality & Common Interests */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {user.personality.map((trait, index) => (
                          <Badge key={index} variant="outline" className={`text-xs ${personalityColors[trait] || 'border-gray-200'}`}>
                            {trait}
                          </Badge>
                        ))}
                      </div>
                      
                      {user.commonInterests && (
                        <div>
                          <p className="text-xs text-gray-600 mb-1">Interesses em comum:</p>
                          <div className="flex flex-wrap gap-1">
                            {user.commonInterests.slice(0, 3).map((interest, index) => (
                              <Badge key={index} className="text-xs bg-green-100 text-green-700">
                                <Heart className="w-3 h-3 mr-1" />
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Genres & Stats */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {user.genres.slice(0, 3).map((genre, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            #{genre}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center space-x-3 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {user.connections}
                        </span>
                        {user.mutualConnections > 0 && (
                          <span className="text-blue-600 font-medium">
                            {user.mutualConnections} em comum
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-2">
                      <InteractiveButton
                        size="sm"
                        onClick={() => handleConnect(user.id)}
                        disabled={connectedUsers.has(user.id)}
                        effect="ripple"
                        className="w-full"
                      >
                        {connectedUsers.has(user.id) ? (
                          <>
                            <Heart className="w-4 h-4 mr-2 text-green-600" />
                            Conectado
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-4 h-4 mr-2" />
                            Conectar
                          </>
                        )}
                      </InteractiveButton>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Trending Topics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-orange-600" />
            Tendências Globais
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {trendingTopics.slice(0, 6).map((topic, index) => (
              <div key={topic.tag} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index < 3 ? 'bg-gradient-to-r from-orange-400 to-red-500' : 'bg-gray-200'}`}>
                    <span className="text-sm font-bold text-white">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 group-hover:text-purple-600 transition-colors">
                      {topic.tag}
                    </p>
                    <p className="text-sm text-gray-500">{topic.posts} posts</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge className={`text-xs ${parseFloat(topic.growth.replace('%', '').replace('+', '')) > 15 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {topic.growth}
                  </Badge>
                  {index < 3 && (
                    <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-6 text-center space-y-4">
          <Target className="w-12 h-12 mx-auto text-purple-600" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Acelere suas Conexões</h3>
            <p className="text-sm text-gray-600 mb-4">
              Complete seu perfil para receber sugestões ainda mais precisas
            </p>
          </div>
          
          <div className="space-y-2">
            <InteractiveButton className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" effect="pulse">
              <Award className="w-4 h-4 mr-2" />
              Completar Perfil
            </InteractiveButton>
            
            <InteractiveButton variant="outline" className="w-full" effect="ripple">
              <Clock className="w-4 h-4 mr-2" />
              Agendar Sessão
            </InteractiveButton>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SmartSuggestions;