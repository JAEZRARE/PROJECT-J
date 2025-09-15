import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import InteractiveButton from './InteractiveButton';
import { Check, Crown, Star, User } from 'lucide-react';
import { FAN_CLUB_TIERS, TIER_BENEFITS } from '../data/fanClubData';

const TierCard = React.memo(({ tier, benefits, onSelect, isSelected, isPopular, currentTier }) => {
  const tierInfo = Object.values(FAN_CLUB_TIERS).find(t => t.id === tier);
  const isCurrentTier = currentTier === tier;
  const isUpgrade = currentTier && tierInfo.level > Object.values(FAN_CLUB_TIERS).find(t => t.id === currentTier)?.level;

  const getTierIcon = () => {
    switch (tier) {
      case FAN_CLUB_TIERS.FAN_BASE.id:
        return <User className="w-8 h-8" />;
      case FAN_CLUB_TIERS.FAZACO.id:
        return <Star className="w-8 h-8" />;
      case FAN_CLUB_TIERS.FANATICO.id:
        return <Crown className="w-8 h-8" />;
      default:
        return <User className="w-8 h-8" />;
    }
  };

  return (
    <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer group ${
      isSelected ? 'ring-2 ring-purple-500 shadow-lg' : ''
    } ${
      isPopular ? 'scale-105 border-2 border-purple-300' : ''
    } ${
      isCurrentTier ? 'bg-green-50 dark:bg-green-900/20 border-green-300' : ''
    }`}>
      {/* Badge Popular ou Atual */}
      {isPopular && !isCurrentTier && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <Badge className="bg-gradient-to-r from-purple-500 to-blue-600 text-white px-4 py-1 shadow-lg">
            ✨ MAIS POPULAR
          </Badge>
        </div>
      )}
      
      {isCurrentTier && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1 shadow-lg">
            ✅ SEU PLANO ATUAL
          </Badge>
        </div>
      )}

      <CardContent className="p-6">
        {/* Cabeçalho do Tier */}
        <div className="text-center mb-6">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${tierInfo.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            {getTierIcon()}
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {tierInfo.name}
          </h3>
          
          <div className="flex items-baseline justify-center space-x-1">
            <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              R$ {tierInfo.price.toFixed(2).replace('.', ',')}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">/mês</span>
          </div>
          
          {isUpgrade && (
            <Badge className="mt-2 bg-orange-100 text-orange-700">
              ⬆️ UPGRADE
            </Badge>
          )}
        </div>

        {/* Lista de Benefícios */}
        <div className="space-y-3 mb-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {benefit}
              </span>
            </div>
          ))}
        </div>

        {/* Botão de Ação */}
        <InteractiveButton
          onClick={() => onSelect(tier)}
          className={`w-full py-3 text-lg font-semibold transition-all duration-300 ${
            isCurrentTier
              ? 'bg-green-600 hover:bg-green-700 text-white cursor-not-allowed'
              : isSelected
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : `bg-gradient-to-r ${tierInfo.color} hover:shadow-lg text-white`
          }`}
          effect={isCurrentTier ? 'none' : 'pulse'}
          disabled={isCurrentTier}
        >
          {isCurrentTier 
            ? '✅ Plano Ativo' 
            : isSelected 
            ? '🎯 SELECIONADO' 
            : isUpgrade 
            ? `🚀 Fazer Upgrade` 
            : `💖 Apoiar como ${tierInfo.name}`
          }
        </InteractiveButton>

        {/* Informação Extra */}
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-3">
          {isCurrentTier 
            ? 'Renovação automática • Cancele a qualquer momento'
            : 'Sem fidelidade • Cancele quando quiser'
          }
        </p>
      </CardContent>

      {/* Efeito de Hover - Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-r ${tierInfo.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
    </Card>
  );
});

TierCard.displayName = 'TierCard';

export default TierCard;