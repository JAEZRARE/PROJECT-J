// Fan Club Data - Sistema de 3 tiers para artistas do TUNE LINK

import { MUSIC_GENRES } from './mock';

// Tiers do Fan Club
export const FAN_CLUB_TIERS = {
  FAN_BASE: {
    id: 'fan_base',
    name: 'FÃ BASE',
    color: 'from-gray-400 to-gray-600',
    textColor: 'text-gray-700',
    badgeColor: 'bg-gray-100 text-gray-700',
    price: 9.90,
    icon: '👤',
    level: 1
  },
  FAZACO: {
    id: 'fazaco', 
    name: 'FÃZAÇO',
    color: 'from-purple-500 to-blue-600',
    textColor: 'text-purple-700',
    badgeColor: 'bg-purple-100 text-purple-700',
    price: 19.90,
    icon: '⭐',
    level: 2,
    popular: true
  },
  FANATICO: {
    id: 'fanatico',
    name: 'FANÁTICO',
    color: 'from-yellow-400 to-orange-600',
    textColor: 'text-yellow-700',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    price: 39.90,
    icon: '👑',
    level: 3
  }
};

// Benefícios por tier
export const TIER_BENEFITS = {
  [FAN_CLUB_TIERS.FAN_BASE.id]: [
    'Acesso antecipado a novas músicas',
    'Badge exclusivo no perfil',
    'Chat direto com o artista',
    'Wallpapers exclusivos',
    'Newsletter mensal'
  ],
  [FAN_CLUB_TIERS.FAZACO.id]: [
    'Todos os benefícios FÃ BASE',
    'Lives exclusivas mensais',
    'Making of dos bastidores',
    'Desconto em merchandising',
    'Acesso a faixas inéditas',
    'Participação em votações',
    'Meet & Greet virtual'
  ],
  [FAN_CLUB_TIERS.FANATICO.id]: [
    'Todos os benefícios FÃZAÇO',
    'Sessão de composição 1:1',
    'Autógrafo digital personalizado',
    'Ligação de aniversário',
    'Acesso VIP aos shows',
    'Cópia física autografada',
    'Jantar virtual exclusivo',
    'Participação na criação de música'
  ]
};

// Artistas com fan clubs ativos
export const FAN_CLUB_ARTISTS = [
  {
    id: 'artist_1',
    name: 'Carlos Rodriguez',
    username: '@carlosbeats',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop',
    verified: true,
    genre: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
    followers: 125000,
    totalFans: 3420,
    description: 'Produtor de Trap e Hip-Hop. Mais de 50M de streams. Colaborações com grandes nomes da cena nacional.',
    achievements: ['Grammy Latino 2023', 'Disco de Ouro', '100M+ Streams'],
    fanClubStats: {
      [FAN_CLUB_TIERS.FAN_BASE.id]: 2100,
      [FAN_CLUB_TIERS.FAZACO.id]: 980,
      [FAN_CLUB_TIERS.FANATICO.id]: 340
    },
    recentPosts: [
      {
        id: 1,
        type: 'update',
        content: 'Trabalhando em uma collab insana! Em breve vocês vão ouvir 🔥',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        likes: 1250
      },
      {
        id: 2, 
        type: 'exclusive',
        content: 'Preview exclusivo da nova faixa só para meus fãs!',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        likes: 890,
        tier: FAN_CLUB_TIERS.FAZACO.id
      }
    ]
  },
  {
    id: 'artist_2',
    name: 'Maria Santos',
    username: '@mariavocals',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c50e?w=150&h=150&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=400&fit=crop',
    verified: true,
    genre: [MUSIC_GENRES.MPB, MUSIC_GENRES.BOSSA_NOVA],
    followers: 87000,
    totalFans: 2150,
    description: 'Cantora e compositora de MPB. Voz que emociona e letras que tocam a alma.',
    achievements: ['Prêmio Multishow 2022', 'Indicação Grammy', 'Tour Nacional'],
    fanClubStats: {
      [FAN_CLUB_TIERS.FAN_BASE.id]: 1200,
      [FAN_CLUB_TIERS.FAZACO.id]: 650,
      [FAN_CLUB_TIERS.FANATICO.id]: 300
    },
    recentPosts: [
      {
        id: 3,
        type: 'live',
        content: 'Live acoustic hoje às 20h! Vou tocar músicas inéditas ✨',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 756
      }
    ]
  },
  {
    id: 'artist_3',
    name: 'DJ Lucas',
    username: '@djlucasofficial',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop',
    verified: true,
    genre: [MUSIC_GENRES.ELECTRONIC, MUSIC_GENRES.HOUSE],
    followers: 210000,
    totalFans: 5680,
    description: 'DJ e produtor de música eletrônica. Sets que fazem a pista ferver!',
    achievements: ['Ultra Music Festival', 'Tomorrowland', 'Rock in Rio'],
    fanClubStats: {
      [FAN_CLUB_TIERS.FAN_BASE.id]: 3200,
      [FAN_CLUB_TIERS.FAZACO.id]: 1580,
      [FAN_CLUB_TIERS.FANATICO.id]: 900
    },
    recentPosts: [
      {
        id: 4,
        type: 'event',
        content: 'Próxima apresentação no Warung Beach Club! Ingressos VIP para fãs FANÁTICO',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        likes: 2100
      }
    ]
  }
];

// Métodos de pagamento disponíveis
export const PAYMENT_METHODS = [
  {
    id: 'credit_card',
    name: 'Cartão de Crédito',
    icon: '💳',
    description: 'Visa, Mastercard, Elo'
  },
  {
    id: 'pix',
    name: 'PIX',
    icon: '🏦', 
    description: 'Pagamento instantâneo'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: '🅿️',
    description: 'Conta PayPal'
  }
];

// Status de assinatura do usuário
export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled',
  PENDING: 'pending'
};