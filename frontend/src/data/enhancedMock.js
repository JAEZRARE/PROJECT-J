// Enhanced mock data with advanced features for TUNE LINK - OPTIMIZED VERSION

import { MUSIC_GENRES } from './mock';

// Post types expanded
export const POST_TYPES = {
  TRACK: 'track',
  COLLABORATION: 'collaboration', 
  ACHIEVEMENT: 'achievement',
  EVENT: 'event',
  SPONSORED: 'sponsored',
  BRAND_CAMPAIGN: 'brand_campaign',
  PLAYLIST: 'playlist',
  LIVE_STREAM: 'live_stream',
  CHALLENGE: 'challenge',
  ANNOUNCEMENT: 'announcement'
};

// Event types
export const EVENT_TYPES = {
  CONCERT: 'concert',
  FESTIVAL: 'festival',
  WORKSHOP: 'workshop',
  BATTLE: 'battle',
  LISTENING_PARTY: 'listening_party',
  STUDIO_SESSION: 'studio_session',
  NETWORKING: 'networking',
  MASTERCLASS: 'masterclass'
};

// Brand campaign types
export const CAMPAIGN_TYPES = {
  MUSIC_GEAR: 'music_gear',
  STREAMING: 'streaming',
  FASHION: 'fashion',
  TECH: 'tech',
  ENERGY_DRINK: 'energy_drink',
  HEADPHONES: 'headphones',
  SOFTWARE: 'software'
};

// OPTIMIZED: Reduced mock data for better performance
export const enhancedPosts = [
  // Sponsored Post - Music Gear
  {
    id: 1001,
    userId: 1,
    type: POST_TYPES.SPONSORED,
    sponsor: {
      name: 'Roland Music',
      logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=40&h=40&fit=crop',
      verified: true
    },
    title: '🎹 Descubra o novo Roland FANTOM-08!',
    content: 'O sintetizador que está revolucionando a música eletrônica. Som profissional, design compacto e conectividade total.',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    },
    cta: {
      text: 'Ver Preços',
      link: 'https://roland.com/fantom-08',
      color: 'bg-blue-600'
    },
    engagement: {
      likes: 234,
      comments: 45,
      shares: 23,
      saves: 89
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isPromoted: true
  },

  // Collaboration Post
  {
    id: 1002,
    userId: 2,
    type: POST_TYPES.COLLABORATION,
    title: '🤝 Procurando produtor para feat!',
    content: 'Estou finalizando meu novo single de Trap e preciso de um produtor experiente. Orçamento: R$ 2.000. Interessados, me chamem no DM!',
    genres: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
    collaboration: {
      looking_for: 'Produtor',
      budget: 'R$ 2.000',
      deadline: '15 dias',
      experience_level: 'Intermediário/Avançado'
    },
    engagement: {
      likes: 89,
      comments: 34,
      shares: 12,
      saves: 45
    },
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
  },

  // Event Post
  {
    id: 1003,
    userId: 3,
    type: POST_TYPES.EVENT,
    title: '🎤 Festival de Música Independente - São Paulo',
    content: 'O maior evento de música independente do Brasil! 3 dias de shows, workshops e networking.',
    event: {
      name: 'Indie Music Fest 2024',
      type: EVENT_TYPES.FESTIVAL,
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      location: 'Parque Villa-Lobos, São Paulo',
      ticket_price: 'R$ 120',
      capacity: 5000,
      artists: ['Banda X', 'Artista Y', 'DJ Z']
    },
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop'
    },
    engagement: {
      likes: 456,
      comments: 78,
      shares: 89,
      saves: 234
    },
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
  },

  // Playlist Post
  {
    id: 1004,
    userId: 4,
    type: POST_TYPES.PLAYLIST,
    title: 'Playlist: Vibes Noturnas 🌙',
    content: 'As melhores faixas para suas noites. Hip-hop, trap e R&B em uma vibe única.',
    playlist: {
      name: 'Vibes Noturnas',
      description: 'Hip-hop, trap e R&B para suas noites',
      track_count: 32,
      duration: '2h 15min',
      genres: [MUSIC_GENRES.HIP_HOP, MUSIC_GENRES.TRAP, MUSIC_GENRES.RNB],
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      visibility: 'public'
    },
    engagement: {
      likes: 123,
      comments: 23,
      shares: 45,
      saves: 89
    },
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
  },

  // Achievement Post
  {
    id: 1005,
    userId: 5,
    type: POST_TYPES.ACHIEVEMENT,
    title: '🏆 Alcancei 10k seguidores!',
    content: 'Obrigado a todos que acompanham minha jornada musical! Próxima meta: 50k! 🚀',
    achievement: {
      type: 'followers_milestone',
      milestone: 10000,
      next_goal: 50000,
      badge: 'Influenciador Musical',
      unlocked_benefits: ['Badge Verificado', 'Analytics Avançados', 'Prioridade no Feed']
    },
    engagement: {
      likes: 567,
      comments: 89,
      shares: 34,
      saves: 23
    },
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000) // 8 hours ago
  }
];

// OPTIMIZED: Reduced stories data
export const enhancedStories = [
  {
    id: 's1',
    userId: 1,
    username: 'carlos_beats',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop',
    media: [
      {
        id: 'sm1',
        type: 'video',
        url: 'https://example.com/video1.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop',
        duration: 15,
        content: 'Trabalhando no novo beat 🔥'
      }
    ],
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    viewed: false
  },
  {
    id: 's2',
    userId: 2,
    username: 'maria_vocals',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c50e?w=60&h=60&fit=crop',
    media: [
      {
        id: 'sm2',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop',
        content: 'Sessão de gravação hoje! 🎤'
      }
    ],
    timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
    viewed: true
  }
];

// OPTIMIZED: Reduced playlist data
export const publicPlaylists = [
  {
    id: 'pl1',
    name: 'Brasil Trap 2024',
    creator: 'DJ Phantom',
    tracks: 24,
    duration: '1h 32min',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    genres: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
    plays: '125k',
    likes: 2400
  },
  {
    id: 'pl2',
    name: 'Sertanejo Universitário Hits',
    creator: 'Ana Country',
    tracks: 18,
    duration: '58min',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    genres: [MUSIC_GENRES.SERTANEJO],
    plays: '89k',
    likes: 1800
  }
];