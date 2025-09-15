import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import TierCard from '../components/TierCard';
import InteractiveButton from '../components/InteractiveButton';
import AnimatedCard from '../components/AnimatedCard';
import { 
  FAN_CLUB_ARTISTS, 
  FAN_CLUB_TIERS, 
  TIER_BENEFITS,
  PAYMENT_METHODS,
  SUBSCRIPTION_STATUS 
} from '../data/fanClubData';
import { 
  ArrowLeft, 
  Users, 
  Verified, 
  Music, 
  Heart, 
  Calendar,
  Shield,
  CreditCard,
  Smartphone,
  Lock,
  Star,
  Play,
  MessageCircle
} from 'lucide-react';

const FanClubPage = () => {
  const { artistId } = useParams();
  const navigate = useNavigate();
  const [selectedTier, setSelectedTier] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Simular usuário logado e suas assinaturas atuais
  const [userSubscriptions] = useState({
    'artist_1': FAN_CLUB_TIERS.FAN_BASE.id, // Usuário já é FÃ BASE do Carlos
    // 'artist_2': null, // Não tem assinatura da Maria
    // 'artist_3': FAN_CLUB_TIERS.FAZACO.id // É FÃZAÇO do DJ Lucas
  });

  const artist = useMemo(() => 
    FAN_CLUB_ARTISTS.find(a => a.id === artistId), 
    [artistId]
  );

  const currentUserTier = userSubscriptions[artistId];

  if (!artist) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Artista não encontrado
          </h2>
          <InteractiveButton onClick={() => navigate('/discover')} effect="pulse">
            Descobrir Artistas
          </InteractiveButton>
        </div>
      </div>
    );
  }

  const handleTierSelect = (tierId) => {
    if (currentUserTier === tierId) return; // Já tem esse tier
    setSelectedTier(tierId);
    setShowPayment(true);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
    return num.toString();
  };

  const handlePayment = async () => {
    if (!selectedPaymentMethod || !selectedTier) return;
    
    setIsProcessing(true);
    
    // Simular processamento de pagamento
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simular sucesso
    setIsProcessing(false);
    setShowPayment(false);
    
    // Mostrar modal de sucesso (implementar depois)
    alert(`🎉 Parabéns! Você agora é ${Object.values(FAN_CLUB_TIERS).find(t => t.id === selectedTier).name} de ${artist.name}!`);
    
    // Atualizar estado local (em produção seria via API)
    // userSubscriptions[artistId] = selectedTier;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header com volta */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <InteractiveButton
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
              effect="ripple"
            >
              <ArrowLeft className="w-5 h-5" />
            </InteractiveButton>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Fan Club de {artist.name}
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Apoie seu artista favorito e tenha acesso a conteúdo exclusivo
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Seção do Artista */}
        <AnimatedCard className="mb-8 overflow-hidden" hoverEffect="glow">
          <div 
            className="h-64 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${artist.cover})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <div className="flex items-center space-x-4 mb-4">
                <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
                  <AvatarImage src={artist.avatar} alt={artist.name} />
                  <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h2 className="text-3xl font-bold">{artist.name}</h2>
                    {artist.verified && (
                      <Verified className="w-6 h-6 text-blue-400" />
                    )}
                  </div>
                  <p className="text-lg opacity-90">{artist.username}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{formatNumber(artist.followers)} seguidores</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>{formatNumber(artist.totalFans)} fãs apoiando</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Music className="w-4 h-4" />
                  <span>{artist.genre.map(g => g.name).join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
          
          <CardContent className="p-6">
            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
              {artist.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {artist.achievements.map((achievement, index) => (
                <Badge key={index} className="bg-yellow-100 text-yellow-800">
                  🏆 {achievement}
                </Badge>
              ))}
            </div>
            
            {/* Estatísticas do Fan Club */}
            <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              {Object.entries(artist.fanClubStats).map(([tierId, count]) => {
                const tierInfo = Object.values(FAN_CLUB_TIERS).find(t => t.id === tierId);
                return (
                  <div key={tierId} className="text-center">
                    <div className={`text-2xl font-bold bg-gradient-to-r ${tierInfo.color} bg-clip-text text-transparent`}>
                      {formatNumber(count)}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {tierInfo.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </AnimatedCard>

        {/* Seção dos Planos */}
        {!showPayment ? (
          <div className="mb-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Escolha seu nível de apoio
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Cada tier oferece benefícios únicos e exclusivos. Apoie {artist.name} e faça parte da família!
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {Object.values(FAN_CLUB_TIERS).map(tier => (
                <TierCard
                  key={tier.id}
                  tier={tier.id}
                  benefits={TIER_BENEFITS[tier.id]}
                  onSelect={handleTierSelect}
                  isSelected={selectedTier === tier.id}
                  isPopular={tier.popular}
                  currentTier={currentUserTier}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Seção de Pagamento */
          <AnimatedCard className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                  <CreditCard className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Finalizar Apoio
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Você escolheu o plano {Object.values(FAN_CLUB_TIERS).find(t => t.id === selectedTier)?.name}
                </p>
              </div>

              {/* Resumo do Plano */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {Object.values(FAN_CLUB_TIERS).find(t => t.id === selectedTier)?.name} - {artist.name}
                  </span>
                  <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    R$ {Object.values(FAN_CLUB_TIERS).find(t => t.id === selectedTier)?.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Cobrança mensal • Cancele quando quiser
                </p>
              </div>

              {/* Métodos de Pagamento */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Método de Pagamento
                </h4>
                <div className="space-y-3">
                  {PAYMENT_METHODS.map(method => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPaymentMethod(method.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedPaymentMethod === method.id
                          ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {method.name}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex space-x-4">
                <InteractiveButton
                  onClick={() => setShowPayment(false)}
                  variant="outline"
                  className="flex-1"
                  effect="ripple"
                >
                  Voltar
                </InteractiveButton>
                <InteractiveButton
                  onClick={handlePayment}
                  disabled={!selectedPaymentMethod || isProcessing}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  effect="pulse"
                >
                  {isProcessing ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Processando...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Lock className="w-4 h-4" />
                      <span>Confirmar Pagamento</span>
                    </div>
                  )}
                </InteractiveButton>
              </div>

              {/* Segurança */}
              <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center space-x-2 text-green-700 dark:text-green-400">
                  <Shield className="w-5 h-5" />
                  <span className="font-medium">Pagamento 100% Seguro</span>
                </div>
                <p className="text-sm text-green-600 dark:text-green-500 mt-1">
                  Seus dados são protegidos com criptografia SSL
                </p>
              </div>
            </CardContent>
          </AnimatedCard>
        )}

        {/* Posts Recentes do Artista */}
        <div className="mt-12">
          <h4 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Atualizações Recentes
          </h4>
          <div className="space-y-4">
            {artist.recentPosts.map(post => (
              <AnimatedCard key={post.id} hoverEffect="lift">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={artist.avatar} alt={artist.name} />
                      <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h5 className="font-semibold text-gray-900 dark:text-gray-100">
                          {artist.name}
                        </h5>
                        {artist.verified && (
                          <Verified className="w-4 h-4 text-blue-500" />
                        )}
                        {post.tier && (
                          <Badge className={Object.values(FAN_CLUB_TIERS).find(t => t.id === post.tier)?.badgeColor}>
                            {Object.values(FAN_CLUB_TIERS).find(t => t.id === post.tier)?.icon} Exclusivo
                          </Badge>
                        )}
                        <span className="text-sm text-gray-500">
                          {post.timestamp.toLocaleString('pt-BR', { 
                            hour: '2-digit', 
                            minute: '2-digit',
                            day: '2-digit',
                            month: 'short' 
                          })}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mb-3">
                        {post.content}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>Comentar</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanClubPage;