// Enhanced mock data with advanced features for TUNE LINK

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

// Enhanced posts with new types
export const enhancedPosts = [
  // Sponsored Post - Music Gear
  {
    id: 1001,
    userId: 1,
    type: POST_TYPES.SPONSORED,
    sponsor: {
      name: 'Roland Music',
      logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop',
      campaign_id: 'roland_2024_winter',
      budget: 5000,
      target_audience: ['producer', 'artist']
    },
    title: '🎹 Novo Roland FANTOM chegou! Som que transforma',
    description: 'Descubra o poder criativo do novo FANTOM. Tecnologia de ponta para produtores que não aceitam limites. #RolandFANTOM #MusicGear',
    media: {
      type: 'video',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      duration: '0:45'
    },
    cta: {
      text: 'Ver Ofertas',
      url: 'https://roland.com/fantom',
      color: '#FF6B35'
    },
    sponsored_metrics: {
      impressions: 12500,
      clicks: 890,
      engagement_rate: 7.2
    },
    likes: 456,
    comments: 67,
    shares: 89,
    timestamp: '3h',
    isSponsored: true,
    location: null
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
      coordinates: { lat: -22.9068, lng: -43.1729 },
      ticket_price: { min: 50, max: 150 },
      capacity: 800,
      genres: [MUSIC_GENRES.MPB, MUSIC_GENRES.BOSSA_NOVA],
      lineup: ['Maria Santos', 'João Melodia', 'Banda Carioca'],
      organizer: 'Produtora Cultural RJ'
    },
    title: '🎤 Grande noite da MPB no Teatro Municipal!',
    description: 'Uma celebração única da MPB contemporânea com grandes nomes da música brasileira. Ingressos disponíveis na bio!',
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
      city: 'Rio de Janeiro',
      coordinates: { lat: -22.9068, lng: -43.1729 }
    },
    rsvp: {
      going: 156,
      interested: 423
    }
  },

  // Brand Campaign - Headphones
  {
    id: 1003,
    userId: 3,
    type: POST_TYPES.BRAND_CAMPAIGN,
    campaign: {
      brand: 'Sony Music Tech',
      campaign_name: 'True Sound Experience',
      type: CAMPAIGN_TYPES.HEADPHONES,
      collaboration_fee: 2500,
      deliverables: ['post', 'story', 'review'],
      hashtags: ['#SonyTrueSound', '#MusicTech', '#ProAudio']
    },
    title: '🎧 Parceria incrível com @Sony! Som que define qualidade',
    description: 'Testando os novos Sony WH-1000XM5 há 2 semanas e a qualidade é insana! Cancelamento de ruído perfeito para produção. Link na bio para 20% OFF! #SonyTrueSound #ProAudio',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=400&fit=crop'
    },
    campaign_metrics: {
      engagement_goal: 1000,
      current_engagement: 1247,
      conversion_rate: 4.2
    },
    likes: 567,
    comments: 89,
    shares: 145,
    timestamp: '2h',
    isBrandCampaign: true,
    discount_code: 'DJLUNA20'
  },

  // Playlist Post
  {
    id: 1004,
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
      is_public: true,
      genres: [MUSIC_GENRES.TRAP, MUSIC_GENRES.HIP_HOP],
      mood: 'energetic',
      created_by: 'Carlos Rodriguez',
      collaborative: false,
      featured_artists: ['MC Poze', 'L7NNON', 'Filipe Ret']
    },
    title: '🎵 Nova playlist saindo do forno!',
    description: 'Curei os melhores beats de trap nacional de 2024. 47 faixas de pura energia! Sigam a playlist e me digam qual track preferem 🔥',
    media: {
      type: 'playlist_preview',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      preview_tracks: [
        { title: 'Trap do Momento', artist: 'MC Poze', duration: '2:45' },
        { title: 'Vida Real', artist: 'L7NNON', duration: '3:12' },
        { title: 'Sucesso', artist: 'Filipe Ret', duration: '2:58' }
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

  // Live Stream Announcement
  {
    id: 1005,
    userId: 2,
    type: POST_TYPES.LIVE_STREAM,
    live_stream: {
      id: 'live001',
      title: 'Composição ao Vivo - Nova Música MPB',
      scheduled_for: '2024-01-25T20:00:00Z',
      platform: 'TUNE LINK Live',
      expected_duration: 90,
      genre: MUSIC_GENRES.MPB,
      instruments: ['Violão', 'Piano', 'Vocal'],
      interactive: true,
      max_viewers: 500
    },
    title: '🔴 LIVE amanhã às 20h! Vamos criar uma música juntos',
    description: 'Live especial de composição colaborativa! Vou criar uma nova música MPB ao vivo com a ajuda de vocês. Tragam suas ideias de letra e melodia!',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    },
    likes: 123,
    comments: 56,
    shares: 23,
    timestamp: '6h',
    live_metrics: {
      registered: 267,
      reminded: 189
    }
  },

  // Challenge Post
  {
    id: 1006,
    userId: 3,
    type: POST_TYPES.CHALLENGE,
    challenge: {
      id: 'ch001',
      name: '#15SecBeatChallenge',
      description: 'Crie o beat mais insano em 15 segundos',
      rules: [
        'Máximo 15 segundos',
        'Qualquer gênero aceito',
        'Use #15SecBeatChallenge',
        'Mencione @djluna'
      ],
      prize: 'Colaboração no próximo álbum + R$ 1000',
      deadline: '2024-02-01',
      participants: 89,
      submissions: 34,
      judges: ['DJ Luna', 'MC Flash', 'Producer X']
    },
    title: '🔥 CHALLENGE: Qual o beat mais insano em 15 segundos?',
    description: 'Lançando o #15SecBeatChallenge! Quero ver a criatividade de vocês. O melhor beat ganha colaboração comigo + prêmio em dinheiro! Regras nos comentários 👇',
    media: {
      type: 'video',
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      duration: '0:15'
    },
    likes: 445,
    comments: 167,
    shares: 234,
    timestamp: '1d',
    challenge_metrics: {
      participants: 89,
      submissions: 34,
      prize_pool: 1000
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
    duration: 9240, // seconds
    followers: 1240,
    plays: 45670,
    likes: 890,
    saves: 456,
    created_at: '2024-01-15',
    updated_at: '2024-01-22',
    tags: ['trap', 'nacional', '2024', 'energia', 'beats'],
    featured_artists: ['MC Poze', 'L7NNON', 'Filipe Ret'],
    tracks: [
      {
        id: 't001',
        title: 'Trap do Momento',
        artist: 'MC Poze',
        duration: 165,
        plays: 12500,
        likes: 890,
        added_at: '2024-01-15',
        added_by: 1
      },
      {
        id: 't002', 
        title: 'Vida Real',
        artist: 'L7NNON',
        duration: 192,
        plays: 8900,
        likes: 567,
        added_at: '2024-01-16',
        added_by: 1
      }
      // ... more tracks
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
    updated_at: '2024-01-20',
    tags: ['mpb', 'relaxar', 'brasil', 'acústico'],
    collaborative_users: [
      { id: 1, name: 'Carlos Rodriguez', contributions: 3 },
      { id: 3, name: 'João Silva', contributions: 2 }
    ]
  },

  {
    id: 'pl003',
    name: 'Electronic Vibes 🎛️',
    description: 'Curated selection of the best electronic music for work and focus',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    created_by: {
      id: 3,
      name: 'DJ Luna',
      username: '@djluna',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop'
    },
    type: PLAYLIST_TYPES.PERSONAL,
    is_public: false,
    is_collaborative: false,
    genres: [MUSIC_GENRES.HOUSE, MUSIC_GENRES.TECHNO, MUSIC_GENRES.ELECTRONIC],
    mood: PLAYLIST_MOODS.FOCUS,
    tracks_count: 28,
    duration: 6480,
    followers: 0, // private
    plays: 1200,
    likes: 0,
    saves: 0,
    created_at: '2024-01-18',
    updated_at: '2024-01-21',
    tags: ['electronic', 'house', 'focus', 'work'],
    is_premium: true
  }
];

// Enhanced stories with creative features
export const enhancedStories = [
  {
    id: 'story001',
    user: {
      id: 1,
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
            waveform: true,
            preview_url: '/audio/preview.mp3'
          },
          text: 'Criando o próximo hit no estúdio',
          stickers: [
            { type: 'music_note', position: { x: 50, y: 30 } },
            { type: 'fire', position: { x: 80, y: 70 } }
          ]
        },
        duration: 8000,
        timestamp: '2h',
        views: 234,
        likes: 45,
        reactions: {
          fire: 12,
          love: 8,
          wow: 5,
          clap: 20
        }
      },
      
      {
        id: 's002',
        type: 'brand_campaign',
        content: {
          background: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=600&fit=crop',
          brand: {
            name: 'Roland Music',
            logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop'
          },
          text: 'Parceria incrível com @Roland! Novo FANTOM chegou 🎹',
          cta: {
            text: 'Ver Ofertas',
            url: 'https://roland.com'
          },
          discount_code: 'CARLOS20'
        },
        duration: 6000,
        timestamp: '1h',
        views: 456,
        likes: 67,
        is_sponsored: true
      }
    ]
  },

  {
    id: 'story002',
    user: {
      id: 2,
      name: 'Maria Santos',
      username: '@mariasounds',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=60&h=60&fit=crop'
    },
    stories: [
      {
        id: 's003',
        type: 'event_promotion',
        content: {
          background: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&h=600&fit=crop',
          event: {
            name: 'Noite da MPB',
            date: '15 FEV',
            venue: 'Teatro Municipal',
            city: 'Rio de Janeiro'
          },
          text: 'Nos vemos amanhã! Ingressos ainda disponíveis 🎤',
          location: {
            name: 'Teatro Municipal do Rio',
            coordinates: { lat: -22.9068, lng: -43.1729 }
          }
        },
        duration: 7000,
        timestamp: '4h',
        views: 189,
        likes: 34,
        swipe_ups: 23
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
  },
  {
    id: 'loc003',
    name: 'Circo Voador',
    address: 'Rua dos Arcos, s/n - Lapa, Rio de Janeiro - RJ', 
    coordinates: { lat: -22.9133, lng: -43.1816 },
    type: 'venue',
    capacity: 5000,
    genres: [MUSIC_GENRES.ROCK, MUSIC_GENRES.MPB, MUSIC_GENRES.REGGAE]
  }
];

// Campaign templates for brands
export const brandCampaigns = [
  {
    id: 'camp001',
    brand: 'Roland Music',
    campaign_name: 'Producer Spotlight 2024',
    type: CAMPAIGN_TYPES.MUSIC_GEAR,
    budget: 50000,
    target_demographic: {
      user_types: ['producer', 'artist'],
      age_range: [18, 35],
      genres: [MUSIC_GENRES.ELECTRONIC, MUSIC_GENRES.HIP_HOP, MUSIC_GENRES.TRAP],
      levels: [10, 100]
    },
    deliverables: {
      posts: 2,
      stories: 5,
      video_review: 1,
      usage_rights: '12 months'
    },
    compensation: {
      base_fee: 2500,
      performance_bonus: 500,
      product_value: 3000
    },
    hashtags: ['#RolandProducer', '#MusicGear', '#StudioLife'],
    content_guidelines: [
      'Show product in use',
      'Mention key features',
      'Include discount code',
      'Tag @RolandMusic'
    ]
  }
];

export default {
  enhancedPosts,
  enhancedPlaylists,
  enhancedStories,
  locations,
  brandCampaigns,
  POST_TYPES,
  EVENT_TYPES,
  CAMPAIGN_TYPES,
  PLAYLIST_TYPES,
  PLAYLIST_MOODS
};