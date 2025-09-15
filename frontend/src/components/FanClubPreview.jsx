import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import InteractiveButton from './InteractiveButton';
import { Heart, Users, Crown, Star, User } from 'lucide-react';
import { FAN_CLUB_TIERS } from '../data/fanClubData';

const FanClubPreview = React.memo(({ artist, className = "" }) => {
  const navigate = useNavigate();

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
    return num.toString();
  };

  const getTierIcon = (tierId) => {
    switch (tierId) {
      case FAN_CLUB_TIERS.FAN_BASE.id:
        return <User className="w-4 h-4" />;
      case FAN_CLUB_TIERS.FAZACO.id:
        return <Star className="w-4 h-4" />;
      case FAN_CLUB_TIERS.FANATICO.id:
        return <Crown className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const totalFans = Object.values(artist.fanClubStats).reduce((sum, count) => sum + count, 0);

  return (
    <Card className={`bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800 ${className}`}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-gray-100">Fan Club</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Apoie {artist.name}</p>
            </div>
          </div>
          <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
            <Users className="w-3 h-3 mr-1" />
            {formatNumber(totalFans)} fãs
          </Badge>
        </div>

        {/* Stats dos Tiers */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {Object.entries(artist.fanClubStats).map(([tierId, count]) => {
            const tierInfo = Object.values(FAN_CLUB_TIERS).find(t => t.id === tierId);
            return (
              <div key={tierId} className="text-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className={`flex items-center justify-center mb-1 text-gray-600 dark:text-gray-400`}>
                  {getTierIcon(tierId)}
                </div>
                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {formatNumber(count)}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {tierInfo.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Planos Preview */}
        <div className="space-y-2 mb-4">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
            Planos disponíveis:
          </div>
          {Object.values(FAN_CLUB_TIERS).map(tier => (
            <div key={tier.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{tier.icon}</span>
                <span className="text-gray-700 dark:text-gray-300">{tier.name}</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-gray-100">
                R$ {tier.price.toFixed(2).replace('.', ',')}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <InteractiveButton
          onClick={() => navigate(`/fan-club/${artist.id}`)}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          effect="pulse"
        >
          <Heart className="w-4 h-4 mr-2" />
          Apoiar Artista
        </InteractiveButton>

        {/* Garantia */}
        <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-3">
          💡 Cancele quando quiser • Sem fidelidade
        </p>
      </CardContent>
    </Card>
  );
});

FanClubPreview.displayName = 'FanClubPreview';

export default FanClubPreview;