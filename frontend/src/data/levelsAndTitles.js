// Sistema completo de níveis, títulos e XP para TUNE LINK

export const LEVEL_SYSTEM = {
  // XP necessário para cada nível (progressão exponencial suavizada)
  XP_REQUIREMENTS: Array.from({ length: 100 }, (_, i) => {
    const level = i + 1;
    if (level === 1) return 0;
    // Fórmula: base * level^1.8 + bonus por marcos
    const baseXP = Math.floor(100 * Math.pow(level, 1.8));
    const milestoneBonus = level % 10 === 0 ? baseXP * 0.5 : 0; // Bônus a cada 10 níveis
    return Math.floor(baseXP + milestoneBonus);
  }),

  // Títulos especiais por faixas de nível
  TITLES: {
    // Níveis 1-10: Iniciante
    1: { title: "Novato Musical", icon: "🎵", color: "#8B5CF6", description: "Dando os primeiros passos na música" },
    5: { title: "Aspirante", icon: "🌟", color: "#8B5CF6", description: "Mostrando interesse genuíno" },
    10: { title: "Aprendiz", icon: "📚", color: "#8B5CF6", description: "Absorvendo conhecimento musical" },

    // Níveis 11-25: Desenvolvendo
    15: { title: "Músico em Ascensão", icon: "📈", color: "#10B981", description: "Crescimento notável" },
    20: { title: "Artista Dedicado", icon: "🎯", color: "#10B981", description: "Comprometimento com a arte" },
    25: { title: "Talento Emergente", icon: "✨", color: "#10B981", description: "Potencial sendo reconhecido" },

    // Níveis 26-40: Competente
    30: { title: "Músico Experiente", icon: "🎸", color: "#F59E0B", description: "Experiência sólida adquirida" },
    35: { title: "Artista Respeitado", icon: "🏆", color: "#F59E0B", description: "Reconhecimento da comunidade" },
    40: { title: "Profissional Musical", icon: "💼", color: "#F59E0B", description: "Nível profissional alcançado" },

    // Níveis 41-60: Avançado
    45: { title: "Virtuose", icon: "🎭", color: "#EF4444", description: "Habilidade excepcional" },
    50: { title: "Mestre Musical", icon: "🎩", color: "#EF4444", description: "Domínio da arte musical" },
    55: { title: "Influenciador Sonoro", icon: "📻", color: "#EF4444", description: "Influência na cena musical" },
    60: { title: "Ícone da Música", icon: "👑", color: "#EF4444", description: "Status icônico alcançado" },

    // Níveis 61-80: Elite
    65: { title: "Lenda Viva", icon: "⚡", color: "#8B5CF6", description: "Lenda entre os vivos" },
    70: { title: "Magnata Musical", icon: "💎", color: "#8B5CF6", description: "Império musical construído" },
    75: { title: "Revolucionário Sonoro", icon: "🚀", color: "#8B5CF6", description: "Mudando o jogo musical" },
    80: { title: "Imperador das Ondas", icon: "🌊", color: "#8B5CF6", description: "Dominando as ondas sonoras" },

    // Níveis 81-95: Transcendente
    85: { title: "Divindade Musical", icon: "🔮", color: "#F97316", description: "Transcendeu a música mortal" },
    90: { title: "Arquiteto do Som", icon: "🏛️", color: "#F97316", description: "Construindo realidades sonoras" },
    95: { title: "Guardião das Frequências", icon: "🛡️", color: "#F97316", description: "Protetor das frequências sagradas" },

    // Nível 100: Supremo
    100: { title: "Deus do TUNE LINK", icon: "👑", color: "#FFD700", description: "O ápice absoluto da plataforma" }
  },

  // Benefícios desbloqueados por nível
  LEVEL_BENEFITS: {
    5: ["Acesso ao modo escuro", "Badge personalizada"],
    10: ["Upload de arquivos maiores (50MB)", "Stories básicas"],
    15: ["Filtros avançados de busca", "Salas de chat privadas"],
    20: ["Analytics detalhados", "Stories com música"],
    25: ["Badge verificada automática", "Destaque no feed"],
    30: ["Upload de vídeos HD", "Stories com efeitos"],
    35: ["Acesso beta a novos recursos", "Colaborações patrocinadas"],
    40: ["API de desenvolvedor", "Stories com duração estendida"],
    45: ["Mentoria de novos usuários", "Canal exclusivo no Discord"],
    50: ["Produtos personalizados", "Stories com links externos"],
    60: ["Acesso VIP a eventos", "Recurso de transmissão ao vivo"],
    70: ["Consultoria musical gratuita", "Stories com call-to-action"],
    80: ["Parceria oficial TUNE LINK", "Recursos experimentais"],
    90: ["Hall da Fama permanente", "Influência nas decisões da plataforma"],
    100: ["Status de Deus TUNE LINK", "Todos os recursos premium vitalícios"]
  },

  // Conquistas especiais
  MILESTONE_ACHIEVEMENTS: {
    10: { name: "Primeira Década", reward: "Badge dourada + 1000 XP bônus" },
    25: { name: "Quarto de Século", reward: "Tema exclusivo + 2500 XP bônus" },
    50: { name: "Meio Século de Música", reward: "Avatar personalizado + 5000 XP bônus" },
    75: { name: "Três Quartos de Poder", reward: "Efeitos especiais + 7500 XP bônus" },
    100: { name: "Centenário Supremo", reward: "Status Divino + 10000 XP bônus" }
  }
};

// Função para calcular nível baseado no XP
export const calculateLevel = (xp) => {
  for (let level = 100; level >= 1; level--) {
    if (xp >= LEVEL_SYSTEM.XP_REQUIREMENTS[level - 1]) {
      return level;
    }
  }
  return 1;
};

// Função para obter XP necessário para próximo nível
export const getXPToNextLevel = (currentXP) => {
  const currentLevel = calculateLevel(currentXP);
  if (currentLevel >= 100) return 0;
  
  const nextLevelXP = LEVEL_SYSTEM.XP_REQUIREMENTS[currentLevel];
  return nextLevelXP - currentXP;
};

// Função para obter progresso percentual do nível atual
export const getLevelProgress = (currentXP) => {
  const currentLevel = calculateLevel(currentXP);
  if (currentLevel >= 100) return 100;
  
  const currentLevelXP = LEVEL_SYSTEM.XP_REQUIREMENTS[currentLevel - 1];
  const nextLevelXP = LEVEL_SYSTEM.XP_REQUIREMENTS[currentLevel];
  
  return ((currentXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
};

// Função para obter título atual
export const getCurrentTitle = (level) => {
  // Encontra o maior nível com título que é menor ou igual ao nível atual
  const availableTitles = Object.keys(LEVEL_SYSTEM.TITLES)
    .map(Number)
    .filter(titleLevel => titleLevel <= level)
    .sort((a, b) => b - a);
  
  const titleLevel = availableTitles[0] || 1;
  return LEVEL_SYSTEM.TITLES[titleLevel];
};

// Função para obter benefícios desbloqueados
export const getUnlockedBenefits = (level) => {
  const unlockedBenefits = [];
  
  Object.keys(LEVEL_SYSTEM.LEVEL_BENEFITS).forEach(benefitLevel => {
    if (level >= parseInt(benefitLevel)) {
      unlockedBenefits.push(...LEVEL_SYSTEM.LEVEL_BENEFITS[benefitLevel]);
    }
  });
  
  return unlockedBenefits;
};

// Função para obter próximos benefícios
export const getNextBenefits = (level) => {
  const nextBenefitLevels = Object.keys(LEVEL_SYSTEM.LEVEL_BENEFITS)
    .map(Number)
    .filter(benefitLevel => benefitLevel > level)
    .sort((a, b) => a - b);
  
  if (nextBenefitLevels.length === 0) return null;
  
  const nextLevel = nextBenefitLevels[0];
  return {
    level: nextLevel,
    benefits: LEVEL_SYSTEM.LEVEL_BENEFITS[nextLevel]
  };
};

// Ações que geram XP
export const XP_ACTIONS = {
  POST_LIKE: 5,
  POST_COMMENT: 10,
  POST_SHARE: 15,
  POST_CREATE: 25,
  CONNECTION_MADE: 20,
  PROFILE_COMPLETE: 50,
  FIRST_UPLOAD: 100,
  DAILY_LOGIN: 10,
  WEEK_STREAK: 50,
  MONTH_STREAK: 200,
  COLLABORATION: 150,
  FEATURED_POST: 300,
  CONTEST_WIN: 500,
  MENTOR_HELP: 75,
  STORY_POST: 15,
  STORY_VIEW: 2,
  LIVE_STREAM: 100,
  VERIFIED_BADGE: 1000
};

export default LEVEL_SYSTEM;