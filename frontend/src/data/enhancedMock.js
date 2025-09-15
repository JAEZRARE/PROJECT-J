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
      logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop'
    },
    title: '🎹 Novo Roland FANTOM chegou! Som que transforma',
    description: 'Descubra o poder criativo do novo FANTOM. Tecnologia de ponta para produtores que não aceitam limites.',
    media: {
      type: 'video',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    },
    cta: {
      text: 'Ver Ofertas',
      color: '#FF6B35'
    },
    sponsored_metrics: {
      impressions: 12500,
      engagement_rate: 7.2
    },
    likes: 456,
    comments: 67,
    shares: 89,
    timestamp: '3h',
    isSponsored: true
  },

  // Event Post - Concert
  {
    id: 1002,
    userId: 2,
    type: POST_TYPES.EVENT,
    event: {
      id: 'e001',
      name: 'Noite da MPB Contemporânea',
      type: EVENT_TYPES.CONCERT,
      date: '2024-02-15',
      time: '20:00',
      venue: 'Teatro Municipal do Rio',
      address: 'Cinelândia, Centro, Rio de Janeiro',
      capacity: 800,
      ticket_price: { min: 50, max: 150 },
      lineup: ['Maria Santos', 'João Melodia']
    },
    title: '🎤 Grande noite da MPB no Teatro Municipal!',
    description: 'Uma celebração única da MPB contemporânea com grandes nomes da música brasileira.',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&h=400&fit=crop'
    },
    likes: 234,
    comments: 45,
    shares: 78,
    timestamp: '1d',
    location: {
      name: 'Teatro Municipal do Rio',
      city: 'Rio de Janeiro'
    },
    rsvp: {
      going: 156,
      interested: 423
    }
  },

  // Playlist Post
  {
    id: 1003,
    userId: 1,
    type: POST_TYPES.PLAYLIST,
    playlist: {
      id: 'pl001',
      name: 'Trap Brasileiro 2024 🔥',
      description: 'Os melhores beats de trap nacional que estão bombando',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      tracks_count: 47,
      duration: '2h 34min',
      followers: 1240,
      created_by: 'Carlos Rodriguez'
    },
    title: '🎵 Nova playlist saindo do forno!',
    description: 'Curei os melhores beats de trap nacional de 2024. 47 faixas de pura energia!',
    media: {
      type: 'playlist_preview',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      preview_tracks: [
        { title: 'Trap do Momento', artist: 'MC Poze', duration: '2:45' },
        { title: 'Vida Real', artist: 'L7NNON', duration: '3:12' }
      ]
    },
    likes: 189,
    comments: 34,
    shares: 67,
    timestamp: '4h',
    playlist_actions: {
      followers: 1240,
      saves: 456,
      plays: 8900
    }
  },

  // Challenge Post
  {
    id: 1004,
    userId: 3,
    type: POST_TYPES.CHALLENGE,
    challenge: {
      id: 'ch001',
      name: '#15SecBeatChallenge',
      description: 'Crie o beat mais insano em 15 segundos',
      prize: 'Colaboração + R$ 1000',
      deadline: '2024-02-01',
      participants: 89,
      submissions: 34
    },
    title: '🔥 CHALLENGE: Qual o beat mais insano em 15 segundos?',
    description: 'Lançando o #15SecBeatChallenge! Quero ver a criatividade de vocês.',
    media: {
      type: 'video',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    },
    likes: 445,
    comments: 167,
    shares: 234,
    timestamp: '1d',
    challenge_metrics: {
      participants: 89,
      submissions: 34
    }
  }
];

// Playlist system data
export const PLAYLIST_TYPES = {
  PERSONAL: 'personal',
  COLLABORATIVE: 'collaborative',  
  GENERATED: 'generated',
  BRANDED: 'branded'
};

export const PLAYLIST_MOODS = {
  ENERGETIC: 'energetic',
  CHILL: 'chill',
  FOCUS: 'focus',
  WORKOUT: 'workout',
  PARTY: 'party',
  ROMANTIC: 'romantic',
  MELANCHOLY: 'melancholy',
  MOTIVATIONAL: 'motivational'
};

// Enhanced playlists
export const enhancedPlaylists = [
  {
    id: 'pl001',
    name: 'Trap Brasileiro 2024 🔥',
    description: 'Os melhores beats de trap nacional que estão bombando',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    created_by: {
      id: 1,
      name: 'Carlos Rodriguez',
      username: '@carlosbeats',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop'
    },
    type: PLAYLIST_TYPES.PERSONAL,
    is_public: true,
    is_collaborative: false,
    genres: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
    mood: PLAYLIST_MOODS.ENERGETIC,
    tracks_count: 47,
    duration: 9240,
    followers: 1240,
    plays: 45670,
    likes: 890,
    saves: 456,
    created_at: '2024-01-15',
    updated_at: '2024-01-22',
    tracks: [
      {
        id: 't001',
        title: 'Trap do Momento',
        artist: 'MC Poze',
        duration: 165,
        plays: 12500,
        likes: 890
      },
      {
        id: 't002', 
        title: 'Vida Real',
        artist: 'L7NNON',
        duration: 192,
        plays: 8900,
        likes: 567
      }
    ]
  },
  
  {
    id: 'pl002',
    name: 'MPB para Relaxar 🌅',
    description: 'Músicas brasileiras para momentos de paz e reflexão',
    cover: 'https://images.unsplash.com/photo-1548502632-6b93092aad0b?w=400&h=400&fit=crop',
    created_by: {
      id: 2,
      name: 'Maria Santos',
      username: '@mariasounds',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=60&h=60&fit=crop'
    },
    type: PLAYLIST_TYPES.PERSONAL,
    is_public: true,
    is_collaborative: true,
    genres: [MUSIC_GENRES.MPB, MUSIC_GENRES.BOSSA_NOVA],
    mood: PLAYLIST_MOODS.CHILL,
    tracks_count: 32,
    duration: 7200,
    followers: 567,
    plays: 23400,
    likes: 445,
    saves: 234,
    created_at: '2024-01-10',
    updated_at: '2024-01-20'
  }
];

// Enhanced stories with creative features
export const enhancedStories = [
  {
    id: 'story001',
    user: {
      id: '1',
      name: 'Carlos Rodriguez',
      username: '@carlosbeats',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop'
    },
    stories: [
      {
        id: 's001',
        type: 'music_creation',
        content: {
          background: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=600&fit=crop',
          music: {
            title: 'Beat em Construção 🔥',
            artist: 'Carlos Rodriguez'
          },
          text: 'Criando o próximo hit no estúdio'
        },
        duration: 8000,
        timestamp: '2h',
        views: 234,
        likes: 45
      }
    ]
  },

  {
    id: 'story002',
    user: {
      id: '2',
      name: 'Maria Santos',
      username: '@mariasounds',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=60&h=60&fit=crop'
    },
    stories: [
      {
        id: 's002',
        type: 'event_promotion',
        content: {
          background: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=600&fit=crop',
          text: 'Nos vemos amanhã! Ingressos ainda disponíveis 🎤',
          event: {
            name: 'Noite da MPB',
            date: '15 FEV',
            venue: 'Teatro Municipal'
          }
        },
        duration: 7000,
        timestamp: '4h',
        views: 189,
        likes: 34
      }
    ]
  }
];

// Location data for events and posts  
export const locations = [
  {
    id: 'loc001',
    name: 'Teatro Municipal do Rio de Janeiro',
    address: 'Praça Floriano, s/n - Centro, Rio de Janeiro - RJ',
    coordinates: { lat: -22.9068, lng: -43.1729 },
    type: 'venue',
    capacity: 2357,
    genres: [MUSIC_GENRES.CLASSICAL, MUSIC_GENRES.MPB, MUSIC_GENRES.JAZZ]
  },
  {
    id: 'loc002', 
    name: 'Audio Club',
    address: 'Rua Augusta, 591 - Consolação, São Paulo - SP',
    coordinates: { lat: -23.5505, lng: -46.6333 },
    type: 'club',
    capacity: 800,
    genres: [MUSIC_GENRES.ELECTRONIC, MUSIC_GENRES.HOUSE, MUSIC_GENRES.TECHNO]
  }
];

export default {
  enhancedPosts,
  enhancedPlaylists,
  enhancedStories,
  locations,
  POST_TYPES,
  EVENT_TYPES,
  CAMPAIGN_TYPES,
  PLAYLIST_TYPES,
  PLAYLIST_MOODS
};