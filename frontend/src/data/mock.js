// Mock data for TUNE LINK - Music Artist & Producer Networking Platform

// Personality types
export const PERSONALITY_TYPES = {
  COLERICO: 'COLÉRICO',
  FLEUMATICO: 'FLEUMÁTICO', 
  MELANCOLICO: 'MELANCÓLICO',
  SANGUINEO: 'SANGUÍNEO'
};

// User types
export const USER_TYPES = {
  ARTIST: 'artist',
  PRODUCER: 'producer',
  LABEL: 'label',
  COMPOSER: 'composer'
};

// Mock users
export const mockUsers = [
  {
    id: 1,
    name: 'Carlos Rodriguez',
    username: '@carlosbeats',
    type: USER_TYPES.PRODUCER,
    personality: [PERSONALITY_TYPES.COLERICO, PERSONALITY_TYPES.SANGUINEO],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=400&fit=crop',
    bio: 'Produtor musical especializado em trap e hip-hop. 5+ anos de experiência.',
    location: 'São Paulo, Brasil',
    connections: 234,
    isOnline: true,
    badges: ['Verificado', 'Top Producer'],
    genres: ['Trap', 'Hip-Hop', 'R&B'],
    portfolio: [
      {
        id: 1,
        title: 'Beat Pack Vol. 3',
        type: 'album',
        image: 'https://images.unsplash.com/photo-1535406208535-1429839cfd13?w=300&h=300&fit=crop',
        plays: 12500,
        likes: 890
      },
      {
        id: 2,
        title: 'Trap Essentials',
        type: 'track',
        image: 'https://images.unsplash.com/photo-1601856254555-a9c0ebef8af3?w=300&h=300&fit=crop',
        plays: 8900,
        likes: 567
      }
    ]
  },
  {
    id: 2,
    name: 'Maria Santos',
    username: '@mariasounds',
    type: USER_TYPES.ARTIST,
    personality: [PERSONALITY_TYPES.MELANCOLICO, PERSONALITY_TYPES.FLEUMATICO],
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1548502632-6b93092aad0b?w=800&h=400&fit=crop',
    bio: 'Cantora e compositora de MPB contemporânea. Formada em música pela UFRJ.',
    location: 'Rio de Janeiro, Brasil',
    connections: 156,
    isOnline: false,
    badges: ['Artista Emergente'],
    genres: ['MPB', 'Bossa Nova', 'Jazz'],
    portfolio: [
      {
        id: 3,
        title: 'Caminhos',
        type: 'single',
        image: 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?w=300&h=300&fit=crop',
        plays: 15600,
        likes: 1200
      }
    ]
  },
  {
    id: 3,
    name: 'João Silva',
    username: '@joaosynth',
    type: USER_TYPES.PRODUCER,
    personality: [PERSONALITY_TYPES.SANGUINEO],
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&h=400&fit=crop',
    bio: 'Especialista em música eletrônica e synthwave. Colaborações internacionais.',
    location: 'Belo Horizonte, Brasil',
    connections: 89,
    isOnline: true,
    badges: ['Inovador'],
    genres: ['Synthwave', 'Eletrônica', 'Ambient'],
    portfolio: [
      {
        id: 4,
        title: 'Neon Dreams',
        type: 'album',
        image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=300&h=300&fit=crop',
        plays: 22100,
        likes: 1890
      }
    ]
  }
];

// Mock feed posts
export const mockPosts = [
  {
    id: 1,
    userId: 1,
    user: mockUsers[0],
    type: 'track',
    title: 'Nova faixa no estúdio! 🔥',
    description: 'Acabei de terminar este beat trap. O que acham da vibe?',
    media: {
      type: 'audio',
      url: 'https://images.unsplash.com/photo-1535406208535-1429839cfd13?w=600&h=400&fit=crop',
      duration: '2:34'
    },
    likes: 89,
    comments: 23,
    shares: 12,
    timestamp: '2h',
    genres: ['Trap', 'Hip-Hop']
  },
  {
    id: 2,
    userId: 2,
    user: mockUsers[1],
    type: 'collaboration',
    title: 'Procurando produtor para parceria',
    description: 'Tenho algumas composições prontas e estou procurando um produtor para dar vida a elas. Interessados, me chamem!',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1548502632-6b93092aad0b?w=600&h=400&fit=crop'
    },
    likes: 156,
    comments: 45,
    shares: 28,
    timestamp: '5h',
    genres: ['MPB', 'Bossa Nova']
  },
  {
    id: 3,
    userId: 3,
    user: mockUsers[2],
    type: 'achievement',
    title: 'Milhão de plays alcançado! 🎉',
    description: 'Meu álbum "Neon Dreams" acaba de atingir 1 milhão de reproduções. Obrigado a todos!',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1496115965489-21be7e6e59a0?w=600&h=400&fit=crop'
    },
    likes: 234,
    comments: 67,
    shares: 45,
    timestamp: '1d',
    genres: ['Synthwave', 'Eletrônica']
  }
];

// Mock personality questions (first 10 of 22)
export const personalityQuestions = [
  {
    id: 1,
    question: 'Quais são seus hobbies?',
    type: 'text',
    category: 'interests'
  },
  {
    id: 2,
    question: 'Qual é a sua maior paixão?',
    type: 'text',
    category: 'passion'
  },
  {
    id: 3,
    question: 'Qual é o seu maior sonho?',
    type: 'text', 
    category: 'dreams'
  },
  {
    id: 4,
    question: 'Qual é o seu maior medo?',
    type: 'text',
    category: 'fears'
  },
  {
    id: 5,
    question: 'Qual é o seu livro ou filme preferido?',
    type: 'text',
    category: 'entertainment'
  },
  {
    id: 6,
    question: 'Que tipo de conteúdo você consome nas redes sociais?',
    type: 'multiple',
    options: ['Música', 'Comédia', 'Educacional', 'Notícias', 'Arte', 'Tecnologia'],
    category: 'social_media'
  },
  {
    id: 7,
    question: 'O que você queria ser quando era pequeno?',
    type: 'text',
    category: 'childhood'
  },
  {
    id: 8,
    question: 'Como você acha que seus pais descreveriam você?',
    type: 'text',
    category: 'family_perception'
  },
  {
    id: 9,
    question: 'Você se considera uma pessoa feliz?',
    type: 'scale',
    scale: { min: 1, max: 10 },
    category: 'happiness'
  },
  {
    id: 10,
    question: 'Como você lida com o estresse no trabalho?',
    type: 'multiple',
    options: ['Pausas regulares', 'Exercício', 'Converso com alguém', 'Trabalho mais devagar', 'Música', 'Meditação'],
    category: 'stress_management'
  }
];

// Mock connection suggestions
export const mockSuggestions = [
  {
    id: 4,
    name: 'Ana Beatriz',
    username: '@anabeats',
    type: USER_TYPES.ARTIST,
    personality: [PERSONALITY_TYPES.SANGUINEO, PERSONALITY_TYPES.COLERICO],
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Rapper e letrista. Procurando produtores para novos projetos.',
    location: 'Salvador, Brasil',
    connections: 67,
    genres: ['Rap', 'Hip-Hop'],
    compatibility: 85
  },
  {
    id: 5,
    name: 'Pedro Costa',
    username: '@pedrodrums',
    type: USER_TYPES.PRODUCER,
    personality: [PERSONALITY_TYPES.FLEUMATICO, PERSONALITY_TYPES.MELANCOLICO],
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: 'Baterista e produtor musical. Especialista em rock e metal.',
    location: 'Porto Alegre, Brasil',
    connections: 123,
    genres: ['Rock', 'Metal', 'Alternative'],
    compatibility: 78
  }
];

// Mock services/marketplace
export const mockServices = [
  {
    id: 1,
    providerId: 1,
    provider: mockUsers[0],
    title: 'Produção Musical Completa',
    description: 'Produção completa do seu track, incluindo mix e master.',
    price: 500,
    category: 'production',
    rating: 4.9,
    reviews: 67,
    deliveryTime: '7 dias'
  },
  {
    id: 2,
    providerId: 2,
    provider: mockUsers[1],
    title: 'Composição de Letras',
    description: 'Criação de letras personalizadas para seus projetos musicais.',
    price: 200,
    category: 'lyrics',
    rating: 4.7,
    reviews: 34,
    deliveryTime: '3 dias'
  }
];

// Personality compatibility matrix
export const personalityCompatibility = {
  [PERSONALITY_TYPES.COLERICO]: {
    [PERSONALITY_TYPES.FLEUMATICO]: 0.9,
    [PERSONALITY_TYPES.SANGUINEO]: 0.8,
    [PERSONALITY_TYPES.MELANCOLICO]: 0.6,
    [PERSONALITY_TYPES.COLERICO]: 0.4
  },
  [PERSONALITY_TYPES.FLEUMATICO]: {
    [PERSONALITY_TYPES.COLERICO]: 0.9,
    [PERSONALITY_TYPES.MELANCOLICO]: 0.8,
    [PERSONALITY_TYPES.SANGUINEO]: 0.7,
    [PERSONALITY_TYPES.FLEUMATICO]: 0.6
  },
  [PERSONALITY_TYPES.MELANCOLICO]: {
    [PERSONALITY_TYPES.SANGUINEO]: 0.9,
    [PERSONALITY_TYPES.FLEUMATICO]: 0.8,
    [PERSONALITY_TYPES.COLERICO]: 0.6,
    [PERSONALITY_TYPES.MELANCOLICO]: 0.5
  },
  [PERSONALITY_TYPES.SANGUINEO]: {
    [PERSONALITY_TYPES.MELANCOLICO]: 0.9,
    [PERSONALITY_TYPES.COLERICO]: 0.8,
    [PERSONALITY_TYPES.FLEUMATICO]: 0.7,
    [PERSONALITY_TYPES.SANGUINEO]: 0.6
  }
};

export default {
  mockUsers,
  mockPosts,
  personalityQuestions,
  mockSuggestions,
  mockServices,
  PERSONALITY_TYPES,
  USER_TYPES,
  personalityCompatibility
};