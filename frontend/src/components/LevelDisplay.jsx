import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Trophy, 
  Star, 
  Zap, 
  Gift, 
  Crown,
  ChevronRight,
  Info,
  Award,
  Target
} from 'lucide-react';
import { 
  calculateLevel, 
  getXPToNextLevel, 
  getLevelProgress, 
  getCurrentTitle,
  getUnlockedBenefits,
  getNextBenefits,
  LEVEL_SYSTEM 
} from '../data/levelsAndTitles';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const LevelDisplay = ({ userXP = 2340, className = "" }) => {
  const [showDetails, setShowDetails] = useState(false);
  
  const currentLevel = calculateLevel(userXP);
  const xpToNext = getXPToNextLevel(userXP);
  const progress = getLevelProgress(userXP);
  const currentTitle = getCurrentTitle(currentLevel);
  const unlockedBenefits = getUnlockedBenefits(currentLevel);
  const nextBenefits = getNextBenefits(currentLevel);

  // Próximos marcos importantes
  const nextMilestones = Object.keys(LEVEL_SYSTEM.MILESTONE_ACHIEVEMENTS)
    .map(Number)
    .filter(level => level > currentLevel)
    .slice(0, 3);

  return (
    <>
      {/* Compact Level Display */}
      <Card className={`hover:shadow-lg transition-all duration-300 ${className}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            {/* Level Info */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
                  style={{ 
                    background: `linear-gradient(135deg, ${currentTitle.color}20, ${currentTitle.color})` 
                  }}
                >
                  {currentLevel}
                </div>
                <div className="absolute -top-1 -right-1 text-lg">
                  {currentTitle.icon}
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100">
                    Nível {currentLevel}
                  </h3>
                  <Crown className="w-4 h-4 text-yellow-500" />
                </div>
                
                <Badge 
                  className="text-xs px-2 py-1"
                  style={{ 
                    backgroundColor: `${currentTitle.color}20`,
                    color: currentTitle.color,
                    border: `1px solid ${currentTitle.color}40`
                  }}
                >
                  {currentTitle.title}
                </Badge>
              </div>
            </div>

            {/* Progress & Actions */}
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                {userXP.toLocaleString()} XP
              </p>
              {currentLevel < 100 && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {xpToNext.toLocaleString()} para nível {currentLevel + 1}
                </p>
              )}
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="mt-2 p-1 h-6">
                    <Info className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                  <LevelDetailsModal 
                    userXP={userXP}
                    currentLevel={currentLevel}
                    currentTitle={currentTitle}
                    unlockedBenefits={unlockedBenefits}
                    nextBenefits={nextBenefits}
                    nextMilestones={nextMilestones}
                  />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Progress Bar */}
          {currentLevel < 100 && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                <span>Progresso</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress 
                value={progress} 
                className="h-2"
                style={{
                  background: `linear-gradient(90deg, ${currentTitle.color}20, ${currentTitle.color}10)`
                }}
              />
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
};

const LevelDetailsModal = ({ 
  userXP, 
  currentLevel, 
  currentTitle, 
  unlockedBenefits, 
  nextBenefits, 
  nextMilestones 
}) => {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2 text-2xl">
          <span>{currentTitle.icon}</span>
          <span>{currentTitle.title}</span>
          <Badge className="ml-2">Nível {currentLevel}</Badge>
        </DialogTitle>
      </DialogHeader>

      <Tabs defaultValue="progress" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="progress">Progresso</TabsTrigger>
          <TabsTrigger value="benefits">Benefícios</TabsTrigger>
          <TabsTrigger value="milestones">Marcos</TabsTrigger>
          <TabsTrigger value="leaderboard">Ranking</TabsTrigger>
        </TabsList>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Progresso Atual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center">
                  <div 
                    className="w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-xl"
                    style={{ 
                      background: `linear-gradient(135deg, ${currentTitle.color}, ${currentTitle.color}80)` 
                    }}
                  >
                    {currentLevel}
                  </div>
                  <h3 className="text-xl font-bold">{currentTitle.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {currentTitle.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">XP Total</label>
                    <p className="text-2xl font-bold">{userXP.toLocaleString()}</p>
                  </div>
                  
                  {currentLevel < 100 && (
                    <>
                      <div>
                        <label className="text-sm font-medium">Para Próximo Nível</label>
                        <p className="text-xl font-semibold text-blue-600">
                          {getXPToNextLevel(userXP).toLocaleString()} XP
                        </p>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progresso para Nível {currentLevel + 1}</span>
                          <span>{Math.round(getLevelProgress(userXP))}%</span>
                        </div>
                        <Progress value={getLevelProgress(userXP)} className="h-3" />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Benefits Tab */}
        <TabsContent value="benefits" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Unlocked Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <Zap className="w-5 h-5 mr-2" />
                  Benefícios Desbloqueados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {unlockedBenefits.length > 0 ? (
                    unlockedBenefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <Star className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{benefit}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">Nenhum benefício desbloqueado ainda.</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Next Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-blue-700">
                  <Gift className="w-5 h-5 mr-2" />
                  Próximos Benefícios
                </CardTitle>
              </CardHeader>
              <CardContent>
                {nextBenefits ? (
                  <div>
                    <Badge className="mb-3">Nível {nextBenefits.level}</Badge>
                    <div className="space-y-2">
                      {nextBenefits.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center space-x-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <ChevronRight className="w-4 h-4 text-blue-600" />
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                    <p className="text-gray-500">Você desbloqueou todos os benefícios!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Milestones Tab */}
        <TabsContent value="milestones" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Próximos Marcos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nextMilestones.map((milestoneLevel) => {
                  const milestone = LEVEL_SYSTEM.MILESTONE_ACHIEVEMENTS[milestoneLevel];
                  const xpNeeded = LEVEL_SYSTEM.XP_REQUIREMENTS[milestoneLevel - 1] - userXP;
                  
                  return (
                    <div key={milestoneLevel} className="border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 bg-yellow-50 dark:bg-yellow-900/20">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold flex items-center">
                          <Trophy className="w-5 h-5 text-yellow-600 mr-2" />
                          Nível {milestoneLevel} - {milestone.name}
                        </h4>
                        <Badge variant="outline">
                          {xpNeeded.toLocaleString()} XP restantes
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Recompensa: {milestone.reward}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Leaderboard Tab */}
        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                Ranking de Níveis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <p className="text-lg font-semibold mb-2">Em Breve!</p>
                <p className="text-gray-600 dark:text-gray-300">
                  O ranking global de níveis estará disponível em breve.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
};

export default LevelDisplay;