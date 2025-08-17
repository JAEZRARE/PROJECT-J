import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Trophy, 
  Target, 
  Flame, 
  Star,
  Zap,
  Gift,
  CheckCircle
} from 'lucide-react';
import { dailyChallenges, ACHIEVEMENTS } from '../data/mock';

const GamificationPanel = ({ user }) => {
  const currentUser = user || {
    level: 15,
    xp: 2340,
    nextLevelXp: 2500,
    streak: 12,
    achievements: ['MUSIC_LOVER', 'COLLABORATOR', 'PRODUCER_PRO']
  };

  const xpToNextLevel = currentUser.nextLevelXp - currentUser.xp;
  const xpProgress = (currentUser.xp / currentUser.nextLevelXp) * 100;

  return (
    <div className="space-y-4">
      {/* Level & XP */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Nível {currentUser.level}</h3>
                <p className="text-sm text-gray-600">{currentUser.xp} XP</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 text-orange-600">
              <Flame className="w-4 h-4" />
              <span className="font-semibold">{currentUser.streak}</span>
              <span className="text-xs">dias</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Próximo nível</span>
              <span>{xpToNextLevel} XP restantes</span>
            </div>
            <Progress value={xpProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Daily Challenges */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center">
            <Target className="w-4 h-4 mr-2 text-green-600" />
            Desafios Diários
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {dailyChallenges.slice(0, 3).map((challenge) => {
              const progress = (challenge.progress / challenge.target) * 100;
              const isCompleted = challenge.progress >= challenge.target;
              
              return (
                <div key={challenge.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 flex-1">
                      <span className="text-lg">{challenge.icon}</span>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${isCompleted ? 'text-green-700' : 'text-gray-900'}`}>
                          {challenge.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {challenge.progress}/{challenge.target} - {challenge.reward} XP
                        </p>
                      </div>
                    </div>
                    
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <Button size="sm" variant="outline" className="text-xs">
                        Fazer
                      </Button>
                    )}
                  </div>
                  
                  <Progress 
                    value={progress} 
                    className={`h-1 ${isCompleted ? 'bg-green-100' : ''}`}
                  />
                </div>
              );
            })}
          </div>
          
          <Button variant="outline" size="sm" className="w-full mt-3">
            <Gift className="w-4 h-4 mr-2" />
            Ver Todos os Desafios
          </Button>
        </CardContent>
      </Card>

      {/* Recent Achievements */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center">
            <Trophy className="w-4 h-4 mr-2 text-yellow-600" />
            Conquistas Recentes
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {currentUser.achievements.slice(0, 3).map((achievementKey, index) => {
              const achievement = ACHIEVEMENTS[achievementKey];
              if (!achievement) return null;
              
              return (
                <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{achievement.title}</p>
                    <p className="text-xs text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          
          <Button variant="outline" size="sm" className="w-full mt-3">
            Ver Todas ({currentUser.achievements.length})
          </Button>
        </CardContent>
      </Card>

      {/* Quick Action */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-4 text-center">
          <Zap className="w-8 h-8 mx-auto mb-2 text-green-600" />
          <h3 className="font-semibold text-gray-900 mb-1">Boost Diário</h3>
          <p className="text-xs text-gray-600 mb-3">
            Complete 3 desafios para ganhar XP bônus
          </p>
          <Button size="sm" className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
            Ativar Boost
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default GamificationPanel;