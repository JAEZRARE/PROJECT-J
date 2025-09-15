import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  Brain,
  Music,
  Heart,
  Lightbulb,
  Target,
  Headphones,
  Mic,
  Guitar,
  Piano,
  Drum,
  Volume2,
  Users,
  Clock,
  Star,
  Award,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Share2,
  Download
} from 'lucide-react';

const PersonalityTestPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [testStarted, setTestStarted] = useState(false);

  const questions = [
    {
      id: 1,
      category: 'Criatividade',
      icon: <Lightbulb className="w-5 h-5" />,
      question: 'Como você prefere criar música?',
      options: [
        { value: 'A', text: 'Começo com uma melodia na cabeça', traits: { creative: 3, intuitive: 2 } },
        { value: 'B', text: 'Experimento com loops e samples', traits: { experimental: 3, technical: 2 } },
        { value: 'C', text: 'Sigo estruturas musicais tradicionais', traits: { structured: 3, methodical: 2 } },
        { value: 'D', text: 'Deixo a música fluir naturalmente', traits: { spontaneous: 3, intuitive: 3 } }
      ]
    },
    {
      id: 2,
      category: 'Colaboração',
      icon: <Users className="w-5 h-5" />,
      question: 'Como você trabalha melhor em colaborações?',
      options: [
        { value: 'A', text: 'Lidero e dirijo o processo criativo', traits: { leadership: 3, assertive: 2 } },
        { value: 'B', text: 'Contribuo igualmente com ideias', traits: { collaborative: 3, balanced: 2 } },
        { value: 'C', text: 'Prefiro apoiar e executar ideias', traits: { supportive: 3, adaptive: 2 } },
        { value: 'D', text: 'Trabalho melhor sozinho', traits: { independent: 3, focused: 2 } }
      ]
    },
    {
      id: 3,
      category: 'Inspiração',
      icon: <Heart className="w-5 h-5" />,
      question: 'O que mais te inspira musicalmente?',
      options: [
        { value: 'A', text: 'Experiências pessoais e emoções', traits: { emotional: 3, authentic: 2 } },
        { value: 'B', text: 'Outros artistas e músicas', traits: { analytical: 2, inspired: 3 } },
        { value: 'C', text: 'Sonoridades e texturas únicas', traits: { experimental: 3, innovative: 2 } },
        { value: 'D', text: 'Histórias e narrativas', traits: { storyteller: 3, conceptual: 2 } }
      ]
    },
    {
      id: 4,
      category: 'Processo',
      icon: <Target className="w-5 h-5" />,
      question: 'Qual seu método preferido de composição?',
      options: [
        { value: 'A', text: 'Sessões longas e intensivas', traits: { intensive: 3, focused: 3 } },
        { value: 'B', text: 'Pequenas sessões regulares', traits: { consistent: 3, disciplined: 2 } },
        { value: 'C', text: 'Quando a inspiração bater', traits: { spontaneous: 3, intuitive: 2 } },
        { value: 'D', text: 'Horários e prazos fixos', traits: { structured: 3, professional: 2 } }
      ]
    },
    {
      id: 5,
      category: 'Performance',
      icon: <Mic className="w-5 h-5" />,
      question: 'Como você se sente performando ao vivo?',
      options: [
        { value: 'A', text: 'Energizado e confiante', traits: { confident: 3, energetic: 3 } },
        { value: 'B', text: 'Nervoso mas empolgado', traits: { ambitious: 2, growing: 2 } },
        { value: 'C', text: 'Prefiro o estúdio', traits: { studious: 3, introspective: 2 } },
        { value: 'D', text: 'Depende do público', traits: { adaptive: 3, social: 2 } }
      ]
    },
    {
      id: 6,
      category: 'Tecnologia',
      icon: <Headphones className="w-5 h-5" />,
      question: 'Qual sua relação com tecnologia musical?',
      options: [
        { value: 'A', text: 'Adoro explorar novas ferramentas', traits: { innovative: 3, technical: 3 } },
        { value: 'B', text: 'Uso o básico que funciona', traits: { practical: 3, efficient: 2 } },
        { value: 'C', text: 'Prefiro instrumentos tradicionais', traits: { traditional: 3, authentic: 2 } },
        { value: 'D', text: 'Mesclo antigo e moderno', traits: { balanced: 3, versatile: 2 } }
      ]
    },
    {
      id: 7,
      category: 'Objetivos',
      icon: <Star className="w-5 h-5" />,
      question: 'Qual seu maior objetivo musical?',
      options: [
        { value: 'A', text: 'Sucesso comercial e reconhecimento', traits: { ambitious: 3, commercial: 2 } },
        { value: 'B', text: 'Expressão artística pessoal', traits: { artistic: 3, authentic: 3 } },
        { value: 'C', text: 'Conectar com outras pessoas', traits: { social: 3, empathetic: 2 } },
        { value: 'D', text: 'Inovar e experimentar', traits: { innovative: 3, experimental: 3 } }
      ]
    },
    {
      id: 8,
      category: 'Ambiente',
      icon: <Volume2 className="w-5 h-5" />,
      question: 'Onde você é mais produtivo?',
      options: [
        { value: 'A', text: 'Home studio silencioso', traits: { introspective: 3, focused: 2 } },
        { value: 'B', text: 'Estúdio profissional', traits: { professional: 3, quality: 2 } },
        { value: 'C', text: 'Qualquer lugar com inspiração', traits: { adaptable: 3, spontaneous: 2 } },
        { value: 'D', text: 'Com outros músicos ao redor', traits: { collaborative: 3, energetic: 2 } }
      ]
    }
  ];

  const personalityTypes = {
    'ROCK STAR': {
      description: 'Você tem a essência rebelde e autêntica do rock. Sua música é sua forma de expressão mais pura, sempre com atitude e originalidade.',
      traits: ['Rebelde', 'Autêntico', 'Energético', 'Livre'],
      strengths: ['Expressão genuína', 'Energia contagiante', 'Atitude marcante', 'Criatividade livre'],
      compatibility: ['FUNK MASTER', 'TRAP STAR', 'DIGITAL WAVE'],
      color: 'from-red-600 to-black',
      icon: <Guitar className="w-8 h-8" />,
      recommendations: [
        'Explore diferentes subgêneros do rock',
        'Forme bandas e projetos colaborativos',
        'Mantenha a autenticidade em suas composições'
      ]
    },
    'RASTA VIBE': {
      description: 'Sua música carrega mensagens profundas e espiritualidade. Você acredita no poder da música para transformar consciências e unir pessoas.',
      traits: ['Espiritual', 'Consciente', 'Pacífico', 'Profundo'],
      strengths: ['Mensagens poderosas', 'Conexão espiritual', 'Harmonia musical', 'Consciência social'],
      compatibility: ['SAMBA KING', 'MPB LEGEND', 'JAZZ SOUL'],
      color: 'from-green-600 to-yellow-500',
      icon: <Heart className="w-8 h-8" />,
      recommendations: [
        'Incorpore mensagens conscientes nas letras',
        'Estude ritmos caribenhos e africanos',
        'Conecte-se com movimentos culturais'
      ]
    },
    'FUNK MASTER': {
      description: 'Você tem o groove na veia! Sua energia é contagiante e você sabe como fazer todo mundo se mexer. O funk é sua linguagem universal.',
      traits: ['Ritmado', 'Contagiante', 'Dançante', 'Urbano'],
      strengths: ['Groove natural', 'Conexão com a rua', 'Energia explosiva', 'Criatividade urbana'],
      compatibility: ['TRAP STAR', 'ROCK STAR', 'PAGODE BOSS'],
      color: 'from-purple-600 to-pink-600',
      icon: <Volume2 className="w-8 h-8" />,
      recommendations: [
        'Explore novos beats e batidas',
        'Colabore com MCs e dançarinos',
        'Mantenha conexão com a cultura de rua'
      ]
    },
    'SAMBA KING': {
      description: 'Você carrega a tradição brasileira no coração. Sua música conta histórias e celebra nossa cultura com swing único e malícia carioca.',
      traits: ['Tradicional', 'Malicioso', 'Storyteller', 'Brasileiro'],
      strengths: ['Riqueza cultural', 'Narrativas envolventes', 'Swing natural', 'Tradição viva'],
      compatibility: ['PAGODE BOSS', 'MPB LEGEND', 'RASTA VIBE'],
      color: 'from-yellow-600 to-green-600',
      icon: <Music className="w-8 h-8" />,
      recommendations: [
        'Estude a história do samba brasileiro',
        'Participe de rodas e encontros musicais',
        'Preserve e inove dentro da tradição'
      ]
    },
    'TRAP STAR': {
      description: 'Você representa a nova geração urbana. Sua música reflete a realidade das ruas com batidas pesadas e letras que falam verdades.',
      traits: ['Contemporâneo', 'Urbano', 'Real', 'Inovador'],
      strengths: ['Sonoridade atual', 'Autenticidade urbana', 'Produção moderna', 'Conexão jovem'],
      compatibility: ['FUNK MASTER', 'ROCK STAR', 'DIGITAL WAVE'],
      color: 'from-gray-800 to-purple-600',
      icon: <Headphones className="w-8 h-8" />,
      recommendations: [
        'Mantenha-se atualizado com novos beats',
        'Colabore com rappers e cantores',
        'Invista em produção de qualidade'
      ]
    },
    'PAGODE BOSS': {
      description: 'Você é a alma da festa! Sua música traz alegria, união e celebração. Você sabe como criar momentos inesquecíveis através do pagode.',
      traits: ['Festeiro', 'Alegre', 'Social', 'Carismático'],
      strengths: ['Animação natural', 'Carisma pessoal', 'Conexão social', 'Energia positiva'],
      compatibility: ['SAMBA KING', 'COUNTRY STAR', 'FUNK MASTER'],
      color: 'from-orange-500 to-red-500',
      icon: <Users className="w-8 h-8" />,
      recommendations: [
        'Organize rodas e encontros musicais',
        'Desenvolva seu carisma no palco',
        'Conecte-se com o público através da alegria'
      ]
    },
    'COUNTRY STAR': {
      description: 'Você tem o coração no campo e a alma na música. Suas canções falam de amor, vida e sonhos com uma simplicidade que toca multidões.',
      traits: ['Emotivo', 'Simples', 'Conectivo', 'Popular'],
      strengths: ['Conexão emocional', 'Simplicidade eficaz', 'Apelo popular', 'Narrativas tocantes'],
      compatibility: ['PAGODE BOSS', 'MPB LEGEND', 'ROCK STAR'],
      color: 'from-brown-600 to-yellow-600',
      icon: <Heart className="w-8 h-8" />,
      recommendations: [
        'Desenvolva letras que tocam o coração',
        'Forme duplas ou grupos vocais',
        'Estude a evolução do sertanejo'
      ]
    },
    'MPB LEGEND': {
      description: 'Você é um refinado da música brasileira. Combina tradição com inovação, criando obras que são verdadeiras joias da nossa cultura musical.',
      traits: ['Refinado', 'Culto', 'Brasileiro', 'Sofisticado'],
      strengths: ['Sofisticação musical', 'Cultura ampla', 'Versatilidade', 'Qualidade artística'],
      compatibility: ['JAZZ SOUL', 'SAMBA KING', 'COUNTRY STAR'],
      color: 'from-blue-600 to-green-600',
      icon: <Piano className="w-8 h-8" />,
      recommendations: [
        'Estude os grandes mestres da MPB',
        'Experimente fusões com outros gêneros',
        'Desenvolva sua identidade autoral'
      ]
    },
    'JAZZ SOUL': {
      description: 'Você é um explorador musical nato. Sua improvisação é sua marca registrada e você encontra beleza na complexidade harmônica.',
      traits: ['Improvisador', 'Técnico', 'Explorador', 'Sofisticado'],
      strengths: ['Improvisação magistral', 'Conhecimento harmônico', 'Flexibilidade musical', 'Criatividade espontânea'],
      compatibility: ['MPB LEGEND', 'DIGITAL WAVE', 'RASTA VIBE'],
      color: 'from-indigo-600 to-purple-600',
      icon: <Piano className="w-8 h-8" />,
      recommendations: [
        'Pratique improvisação regularmente',
        'Estude teoria musical avançada',
        'Participe de jam sessions'
      ]
    },
    'DIGITAL WAVE': {
      description: 'Você é um visionário digital. Transforma tecnologia em emoção, criando paisagens sonoras que transportam pessoas para outras dimensões.',
      traits: ['Futurista', 'Tecnológico', 'Inovador', 'Experimental'],
      strengths: ['Domínio tecnológico', 'Visão futurista', 'Criatividade digital', 'Inovação constante'],
      compatibility: ['TRAP STAR', 'JAZZ SOUL', 'ROCK STAR'],
      color: 'from-cyan-500 to-blue-600',
      icon: <Headphones className="w-8 h-8" />,
      recommendations: [
        'Explore novas tecnologias musicais',
        'Experimente com sínteses e samples',
        'Mantenha-se atualizado com tendências'
      ]
    }
  };

  const calculatePersonality = () => {
    const traitScores = {};
    
    // Calculate trait scores based on answers
    Object.values(answers).forEach(answer => {
      const question = questions.find(q => q.id === parseInt(answer.questionId));
      const option = question.options.find(o => o.value === answer.value);
      
      Object.entries(option.traits).forEach(([trait, score]) => {
        traitScores[trait] = (traitScores[trait] || 0) + score;
      });
    });

    // Determine personality type based on dominant traits
    const topTraits = Object.entries(traitScores)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([trait]) => trait);

    // Map traits to musical personality types
    if (topTraits.includes('creative') || topTraits.includes('innovative')) {
      return 'DIGITAL WAVE';
    } else if (topTraits.includes('technical') || topTraits.includes('professional')) {
      return 'JAZZ SOUL';
    } else if (topTraits.includes('collaborative') || topTraits.includes('social')) {
      return 'PAGODE BOSS';
    } else if (topTraits.includes('structured') || topTraits.includes('methodical')) {
      return 'MPB LEGEND';
    } else if (topTraits.includes('leadership') || topTraits.includes('assertive')) {
      return 'ROCK STAR';
    } else if (topTraits.includes('emotional') || topTraits.includes('authentic')) {
      return 'COUNTRY STAR';
    } else if (topTraits.includes('experimental') || topTraits.includes('spontaneous')) {
      return 'FUNK MASTER';
    } else if (topTraits.includes('storyteller') || topTraits.includes('conceptual')) {
      return 'SAMBA KING';
    } else if (topTraits.includes('intensive') || topTraits.includes('focused')) {
      return 'TRAP STAR';
    } else if (topTraits.includes('introspective') || topTraits.includes('studious')) {
      return 'RASTA VIBE';
    } else {
      return 'MPB LEGEND'; // Default para o mais versátil
    }
  };

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: { questionId, value }
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsCompleted(true);
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsCompleted(false);
    setShowResults(false);
    setTestStarted(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const personalityResult = isCompleted ? calculatePersonality() : null;
  const personalityData = personalityResult ? personalityTypes[personalityResult] : null;

  if (!testStarted) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="text-center p-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="space-y-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <Brain className="w-10 h-10 text-white" />
            </div>
            
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                Teste de Estilo Musical
              </h1>
              <p className="text-lg text-gray-600">
                Descubra seu estilo musical e encontre artistas compatíveis para colaborações
              </p>
            </div>

            <div className="max-w-2xl mx-auto text-left space-y-4">
              <div className="bg-white rounded-lg p-4 border border-purple-100">
                <h3 className="font-semibold text-purple-800 mb-2">O que você vai descobrir:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Seu estilo musical autêntico (Roqueiro, Funkeiro, Sambista, etc.)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Características e pontos fortes do seu estilo
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Estilos mais compatíveis para colaborações musicais
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Recomendações específicas para seu desenvolvimento artístico
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">8</div>
                  <div className="text-sm text-gray-600">Perguntas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">~5min</div>
                  <div className="text-sm text-gray-600">Duração</div>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              onClick={() => setTestStarted(true)}
            >
              <Brain className="w-5 h-5 mr-2" />
              Começar Teste
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showResults && personalityData) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="overflow-hidden">
          <div className={`bg-gradient-to-r ${personalityData.color} text-white p-8 text-center`}>
            <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
              {personalityData.icon}
            </div>
            <h1 className="text-3xl font-bold mb-2">Seu Estilo Musical</h1>
            <h2 className="text-2xl font-semibold mb-4">{personalityResult}</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              {personalityData.description}
            </p>
          </div>
          
          <CardContent className="p-8 space-y-8">
            {/* Traits */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2 text-yellow-500" />
                Suas Características
              </h3>
              <div className="flex flex-wrap gap-2">
                {personalityData.traits.map(trait => (
                  <Badge key={trait} className="px-3 py-1">
                    {trait}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Strengths */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-blue-500" />
                Seus Pontos Fortes
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {personalityData.strengths.map(strength => (
                  <div key={strength} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Compatibility */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                Melhor Compatibilidade
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {personalityData.compatibility.map(compatible => (
                  <div key={compatible} className="p-4 border rounded-lg text-center">
                    <div className="font-semibold text-purple-600">{compatible}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-green-500" />
                Recomendações para Você
              </h3>
              <div className="space-y-3">
                {personalityData.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start p-3 bg-blue-50 rounded-lg">
                    <div className="w-6 h-6 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center mr-3 mt-0.5">
                      {index + 1}
                    </div>
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button className="flex-1" onClick={restartTest}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Refazer Teste
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                Compartilhar Resultado
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Salvar PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">Teste de Estilo Musical</h1>
              <p className="text-gray-600">Pergunta {currentQuestion + 1} de {questions.length}</p>
            </div>
            <Badge className="flex items-center">
              {currentQ.icon}
              <span className="ml-1">{currentQ.category}</span>
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Progresso</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup 
            value={answers[currentQ.id]?.value || ''} 
            onValueChange={(value) => handleAnswer(currentQ.id, value)}
          >
            {currentQ.options.map(option => (
              <div key={option.value} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <RadioGroupItem value={option.value} id={`${currentQ.id}-${option.value}`} />
                <Label 
                  htmlFor={`${currentQ.id}-${option.value}`} 
                  className="flex-1 cursor-pointer text-sm"
                >
                  {option.text}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={prevQuestion}
          disabled={currentQuestion === 0}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Anterior
        </Button>
        
        <div className="flex space-x-2">
          <Button variant="outline" onClick={restartTest}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reiniciar
          </Button>
          
          <Button 
            onClick={nextQuestion}
            disabled={!answers[currentQ.id]}
          >
            {currentQuestion === questions.length - 1 ? 'Ver Resultado' : 'Próxima'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Question Overview */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-8 gap-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full ${
                  index < currentQuestion ? 'bg-green-500' :
                  index === currentQuestion ? 'bg-blue-500' :
                  answers[questions[index].id] ? 'bg-yellow-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Completas: {Object.keys(answers).length}</span>
            <span>Restantes: {questions.length - currentQuestion - 1}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PersonalityTestPage;