import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import {
  Crown,
  Star,
  Heart,
  Users,
  Music,
  MessageCircle,
  Video,
  Gift,
  Zap,
  Shield,
  Sparkles,
  Trophy,
  Camera,
  Headphones,
  Mic,
  Check,
  X
} from 'lucide-react';

const FanClubSystem = ({ artist, isArtist = false }) => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [fanClubEnabled, setFanClubEnabled] = useState(isArtist ? false : true);

  const fanClubTiers = [
    {
      id: 'supporter',
      name: 'SUPPORTER',
      price: 9.99,
      color: 'from-blue-500 to-blue-600',
      icon: <Heart className="w-6 h-6" />,
      badge: '🎵',
      benefits: [
        'Acesso a conteúdo exclusivo',
        'Badge especial no perfil',
        'Prioridade no chat das lives',
        'Acesso antecipado a novos drops',
        'Desconto de 10% em merch'
      ],
      limits: {
        messages: '5/mês',
        exclusiveContent: 'Básico',
        liveChat: 'Prioridade baixa'
      }
    },
    {
      id: 'superfan',
      name: 'SUPER FAN',
      price: 19.99,
      color: 'from-purple-500 to-pink-500',
      icon: <Star className="w-6 h-6" />,
      badge: '⭐',
      benefits: [
        'Tudo do SUPPORTER +',
        'Mensagens diretas mensais',
        'Participação em lives privadas',
        'Acesso a demos e versões beta',
        'Meet & greet virtual mensal',
        'Desconto de 20% em merch',
        'Nome nos créditos de músicas'
      ],
      limits: {
        messages: '15/mês',
        exclusiveContent: 'Avançado',
        liveChat: 'Prioridade alta'
      }
    },
    {
      id: 'ultimate',
      name: 'ULTIMATE',
      price: 29.99,
      color: 'from-yellow-500 to-orange-500',
      icon: <Crown className="w-6 h-6" />,
      badge: '👑',
      benefits: [
        'Tudo do SUPER FAN +',
        'Chamada de vídeo mensal (15min)',
        'Participação na criação de músicas',
        'Acesso total ao processo criativo',
        'Merchandise exclusivo grátis',
        'Ingressos prioritários para shows',
        'Colaboração em projetos especiais',
        'Mentoria musical personalizada'
      ],
      limits: {
        messages: 'Ilimitadas',
        exclusiveContent: 'Completo',
        liveChat: 'VIP Access'
      }
    }
  ];

  const artistSettings = {
    fanClubEnabled,
    tiers: {
      supporter: { enabled: true, customBenefits: [] },
      superfan: { enabled: true, customBenefits: ['Sessão de feedback personalizado'] },
      ultimate: { enabled: true, customBenefits: ['Acesso ao estúdio virtual', 'Co-produção de tracks'] }
    },
    totalFans: 2847,
    monthlyRevenue: 8940.50,
    topTier: 'superfan'
  };

  const handleSubscribe = (tier) => {
    setSelectedTier(tier);
    // Aqui seria a integração com pagamento
  };

  const toggleFanClub = () => {
    setFanClubEnabled(!fanClubEnabled);
  };

  if (isArtist) {
    return (
      <div className="space-y-6">
        {/* Artist Fan Club Dashboard */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Fan Club Dashboard
              </CardTitle>
              <Button 
                variant={fanClubEnabled ? "default" : "outline"}
                onClick={toggleFanClub}
              >
                {fanClubEnabled ? 'Ativo' : 'Inativo'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {fanClubEnabled ? (
              <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{artistSettings.totalFans}</div>
                    <div className="text-sm text-gray-600">Total de Fãs</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">R$ {artistSettings.monthlyRevenue.toFixed(2)}</div>
                    <div className="text-sm text-gray-600">Receita Mensal</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{artistSettings.topTier.toUpperCase()}</div>
                    <div className="text-sm text-gray-600">Tier Mais Popular</div>
                  </div>
                </div>

                {/* Tier Management */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Configuração de Tiers</h3>
                  {fanClubTiers.map(tier => (
                    <Card key={tier.id} className="border-l-4 border-l-blue-500">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 bg-gradient-to-r ${tier.color} rounded-full flex items-center justify-center text-white`}>
                              {tier.icon}
                            </div>
                            <div>
                              <div className="font-semibold">{tier.name}</div>
                              <div className="text-sm text-gray-600">R$ {tier.price}/mês</div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              Editar
                            </Button>
                            <Button 
                              variant={artistSettings.tiers[tier.id]?.enabled ? "default" : "outline"} 
                              size="sm"
                            >
                              {artistSettings.tiers[tier.id]?.enabled ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">Fan Club Inativo</h3>
                <p className="text-gray-500 mb-4">Ative seu fan club para monetizar sua base de fãs</p>
                <Button onClick={toggleFanClub}>
                  Ativar Fan Club
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Fan Club Subscription Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Crown className="w-5 h-5 mr-2 text-yellow-500" />
            Fan Club de {artist?.name || 'Artista'}
          </CardTitle>
          <p className="text-gray-600">Apoie seu artista favorito e tenha acesso exclusivo</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fanClubTiers.map((tier, index) => (
              <Card 
                key={tier.id} 
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer border-2 ${
                  selectedTier === tier.id ? 'border-purple-500 ring-2 ring-purple-200' : 'border-gray-200 hover:border-purple-300'
                } ${index === 1 ? 'scale-105 border-purple-500 ring-2 ring-purple-100' : ''}`}
                onClick={() => setSelectedTier(tier.id)}
              >
                {index === 1 && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-bl-lg font-semibold">
                    POPULAR
                  </div>
                )}
                
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${tier.color} rounded-full flex items-center justify-center text-white`}>
                    {tier.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold mb-1">R$ {tier.price}</div>
                  <div className="text-sm text-gray-600 mb-6">/mês</div>
                  
                  <div className="space-y-3 mb-6">
                    {tier.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start text-sm">
                        <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-left">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        className={`w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white border-0`}
                        onClick={() => handleSubscribe(tier)}
                      >
                        Assinar {tier.badge}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Confirmar Assinatura - {tier.name}</DialogTitle>
                        <DialogDescription>
                          Você está prestes a assinar o plano {tier.name} por R$ {tier.price}/mês
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-4 py-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-semibold mb-2">Benefícios inclusos:</h4>
                          <ul className="space-y-1">
                            {tier.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start text-sm">
                                <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="bg-blue-50 rounded-lg p-4">
                          <h4 className="font-semibold mb-2">Limites do plano:</h4>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                              <span className="text-gray-600">Mensagens:</span>
                              <div className="font-semibold">{tier.limits.messages}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Conteúdo:</span>
                              <div className="font-semibold">{tier.limits.exclusiveContent}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <DialogFooter>
                        <Button variant="outline">Cancelar</Button>
                        <Button className={`bg-gradient-to-r ${tier.color} text-white`}>
                          Confirmar Assinatura
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <Shield className="w-8 h-8 text-purple-600" />
                <div>
                  <h3 className="font-semibold text-purple-800">Garantia de 7 dias</h3>
                  <p className="text-sm text-purple-600">Cancele a qualquer momento nos primeiros 7 dias</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <Heart className="w-6 h-6 mx-auto text-red-500 mb-1" />
                  <div className="font-semibold">Apoie seu artista</div>
                </div>
                <div className="text-center">
                  <Sparkles className="w-6 h-6 mx-auto text-yellow-500 mb-1" />
                  <div className="font-semibold">Conteúdo exclusivo</div>
                </div>
                <div className="text-center">
                  <Users className="w-6 h-6 mx-auto text-blue-500 mb-1" />
                  <div className="font-semibold">Comunidade VIP</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FanClubSystem;