import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { 
  ArrowLeft,
  ArrowRight,
  Brain,
  Sparkles,
  CheckCircle,
  Heart,
  Star,
  Zap,
  Users
} from 'lucide-react';
import { personalityQuestions, PERSONALITY_TYPES } from '../data/mock';

const PersonalityTestPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState(null);

  const progress = ((currentQuestion + 1) / personalityQuestions.length) * 100;

  const personalityDescriptions = {
    [PERSONALITY_TYPES.COLERICO]: {
      title: 'Colérico',
      description: 'Você é um líder nato, enérgico e determinado. Na música, você tende a ser inovador e tomar iniciativas.',
      traits: ['Liderança', 'Energia', 'Determinação', 'Inovação'],
      color: 'red',
      icon: Zap,
      compatibility: [PERSONALITY_TYPES.FLEUMATICO, PERSONALITY_TYPES.SANGUINEO]
    },
    [PERSONALITY_TYPES.FLEUMATICO]: {
      title: 'Fleumático',
      description: 'Você é calmo, confiável e busca harmonia. Sua música reflete equilíbrio e estabilidade.',
      traits: ['Calma', 'Confiabilidade', 'Harmonia', 'Estabilidade'],
      color: 'blue',
      icon: Heart,
      compatibility: [PERSONALITY_TYPES.COLERICO, PERSONALITY_TYPES.MELANCOLICO]
    },
    [PERSONALITY_TYPES.MELANCOLICO]: {
      title: 'Melancólico',
      description: 'Você é detalhista, analítico e perfeccionista. Sua música tem profundidade e complexidade.',
      traits: ['Atenção aos detalhes', 'Análise', 'Perfeccionismo', 'Profundidade'],
      color: 'purple',
      icon: Star,
      compatibility: [PERSONALITY_TYPES.SANGUINEO, PERSONALITY_TYPES.FLEUMATICO]
    },
    [PERSONALITY_TYPES.SANGUINEO]: {
      title: 'Sanguíneo',
      description: 'Você é alegre, social e espontâneo. Sua música é envolvente e cheia de energia positiva.',
      traits: ['Alegria', 'Sociabilidade', 'Espontaneidade', 'Positividade'],
      color: 'yellow',
      icon: Users,
      compatibility: [PERSONALITY_TYPES.MELANCOLICO, PERSONALITY_TYPES.COLERICO]
    }
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < personalityQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      completeTest();
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const completeTest = () => {
    // Simple mock personality calculation
    const personalityScores = {
      [PERSONALITY_TYPES.COLERICO]: Math.random() * 100,
      [PERSONALITY_TYPES.FLEUMATICO]: Math.random() * 100,
      [PERSONALITY_TYPES.MELANCOLICO]: Math.random() * 100,
      [PERSONALITY_TYPES.SANGUINEO]: Math.random() * 100
    };

    // Get top 2 personalities
    const sorted = Object.entries(personalityScores)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 2);

    const primaryPersonality = sorted[0][0];
    const secondaryPersonality = sorted[1][0];

    setResults({
      primary: {
        type: primaryPersonality,
        score: Math.round(sorted[0][1])
      },
      secondary: {
        type: secondaryPersonality,
        score: Math.round(sorted[1][1])
      },
      allScores: personalityScores
    });
    
    setIsCompleted(true);
  };

  const currentQ = personalityQuestions[currentQuestion];
  const hasAnswer = answers[currentQ?.id] !== undefined;

  if (isCompleted && results) {
    const primaryInfo = personalityDescriptions[results.primary.type];
    const secondaryInfo = personalityDescriptions[results.secondary.type];

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Results Header */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Parabéns! Teste Concluído
            </h1>
            <p className="text-gray-600">
              Descobrimos seu perfil musical único baseado na sua personalidade
            </p>
          </CardContent>
        </Card>

        {/* Primary Result */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <primaryInfo.icon className={`w-6 h-6 mr-2 text-${primaryInfo.color}-600`} />
              Seu Tipo Principal: {primaryInfo.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Descrição</h3>
                <p className="text-gray-700 mb-4">{primaryInfo.description}</p>
                
                <h4 className="font-semibold text-gray-900 mb-2">Características Principais</h4>
                <div className="flex flex-wrap gap-2">
                  {primaryInfo.traits.map((trait, index) => (
                    <Badge key={index} className={`bg-${primaryInfo.color}-100 text-${primaryInfo.color}-700`}>
                      {trait}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Pontuação</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{primaryInfo.title}</span>
                      <span className="text-sm text-gray-600">{results.primary.score}%</span>
                    </div>
                    <Progress value={results.primary.score} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{secondaryInfo.title}</span>
                      <span className="text-sm text-gray-600">{results.secondary.score}%</span>
                    </div>
                    <Progress value={results.secondary.score} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compatibility */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-6 h-6 mr-2 text-green-600" />
              Compatibilidade Musical
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Você tem maior compatibilidade com pessoas dos seguintes perfis:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {primaryInfo.compatibility.map((compType) => {
                const compInfo = personalityDescriptions[compType];
                return (
                  <div key={compType} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <compInfo.icon className={`w-6 h-6 text-${compInfo.color}-600`} />
                    <div>
                      <h4 className="font-medium text-gray-900">{compInfo.title}</h4>
                      <p className="text-sm text-gray-600">Grande sinergia criativa</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <Button size="lg">
            <Sparkles className="w-5 h-5 mr-2" />
            Encontrar Conexões
          </Button>
          <Button variant="outline" size="lg">
            Refazer Teste
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Descubra Seu Perfil Musical
          </h1>
          <p className="text-gray-600">
            Responda às perguntas para descobrir sua personalidade musical e encontrar conexões compatíveis
          </p>
        </CardContent>
      </Card>

      {/* Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Pergunta {currentQuestion + 1} de {personalityQuestions.length}
            </span>
            <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {currentQ?.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentQ?.type === 'text' && (
            <Textarea
              placeholder="Sua resposta..."
              value={answers[currentQ.id] || ''}
              onChange={(e) => handleAnswer(currentQ.id, e.target.value)}
              className="min-h-[100px]"
            />
          )}

          {currentQ?.type === 'multiple' && (
            <div className="space-y-2">
              {currentQ.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Checkbox
                    id={`option-${index}`}
                    checked={(answers[currentQ.id] || []).includes(option)}
                    onCheckedChange={(checked) => {
                      const currentAnswers = answers[currentQ.id] || [];
                      if (checked) {
                        handleAnswer(currentQ.id, [...currentAnswers, option]);
                      } else {
                        handleAnswer(currentQ.id, currentAnswers.filter(a => a !== option));
                      }
                    }}
                  />
                  <Label htmlFor={`option-${index}`}>{option}</Label>
                </div>
              ))}
            </div>
          )}

          {currentQ?.type === 'scale' && (
            <div className="space-y-4">
              <RadioGroup
                value={answers[currentQ.id]?.toString() || ''}
                onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
              >
                <div className="flex justify-between items-center">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                    <div key={num} className="flex flex-col items-center space-y-2">
                      <RadioGroupItem value={num.toString()} id={`scale-${num}`} />
                      <Label htmlFor={`scale-${num}`} className="text-sm">
                        {num}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Muito pouco</span>
                <span>Muito</span>
              </div>
            </div>
          )}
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
        
        <Button
          onClick={nextQuestion}
          disabled={!hasAnswer}
        >
          {currentQuestion === personalityQuestions.length - 1 ? 'Finalizar' : 'Próxima'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default PersonalityTestPage;