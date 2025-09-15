import React, { useState, useRef } from 'react';
import { Button } from '../components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { 
  Play, 
  Heart, 
  MessageCircle, 
  Share2, 
  Plus,
  Music,
  Users,
  TrendingUp,
  Star,
  Eye,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Globe,
  Award
} from 'lucide-react';

const ModernHomePage = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const storiesRef = useRef(null);

  // Inline styles para garantir que funcionem
  const heroStyle = {
    background: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #4f46e5 100%)',
    borderRadius: '24px',
    padding: '48px',
    color: 'white',
    marginBottom: '48px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    position: 'relative',
    overflow: 'hidden'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    paddingTop: '80px'
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
    marginBottom: '24px',
    border: '1px solid #e5e7eb',
    transition: 'all 0.3s ease'
  };

  const gradientTextStyle = {
    background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontSize: '48px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '24px'
  };

  const stories = [
    { id: 1, user: 'Carlos Rodriguez', avatar: 'https://i.pravatar.cc/80?img=1', hasNew: true },
    { id: 2, user: 'Maria Santos', avatar: 'https://i.pravatar.cc/80?img=2', hasNew: true },
    { id: 3, user: 'DJ Lucas', avatar: 'https://i.pravatar.cc/80?img=3', hasNew: false },
    { id: 4, user: 'Ana Vocal', avatar: 'https://i.pravatar.cc/80?img=4', hasNew: true }
  ];

  const globalStats = [
    { label: 'Artistas Ativos', value: '2.3M', icon: Users, color: '#3b82f6' },
    { label: 'Gêneros Musicais', value: '50+', icon: Music, color: '#8b5cf6' },
    { label: 'Colaborações/Mês', value: '15k', icon: Award, color: '#10b981' },
    { label: 'Países', value: '120+', icon: Globe, color: '#f59e0b' }
  ];

  const trendingTracks = [
    {
      id: 1,
      title: 'Beat Trap Pesado',
      artist: 'Carlos Rodriguez',
      cover: 'https://picsum.photos/300/300?random=1',
      duration: '2:34',
      plays: '125k'
    },
    {
      id: 2,
      title: 'Vibes Noturnas',
      artist: 'Maria Santos',
      cover: 'https://picsum.photos/300/300?random=2',
      duration: '3:45',
      plays: '89k'
    },
    {
      id: 3,
      title: 'Electronic Dreams',
      artist: 'DJ Lucas',
      cover: 'https://picsum.photos/300/300?random=3',
      duration: '4:12',
      plays: '201k'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f9fafb 0%, #ffffff 50%, #f3f4f6 100%)'
    }}>
      <div style={containerStyle}>
        
        {/* Hero Section com design visual forte */}
        <section style={heroStyle}>
          {/* Pattern de fundo */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            opacity: 0.5
          }} />
          
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
              <Sparkles style={{ width: '32px', height: '32px', marginRight: '16px', animation: 'pulse 2s infinite' }} />
              <h1 style={{ fontSize: '56px', fontWeight: 'bold', margin: 0 }}>
                Bem-vindo ao TUNE LINK
              </h1>
              <Sparkles style={{ width: '32px', height: '32px', marginLeft: '16px', animation: 'pulse 2s infinite' }} />
            </div>
            
            <p style={{ 
              fontSize: '20px', 
              opacity: 0.9, 
              marginBottom: '32px', 
              maxWidth: '600px', 
              margin: '0 auto 32px auto',
              lineHeight: '1.6'
            }}>
              A plataforma que conecta artistas, produtores e músicos de todo o mundo. 
              Descubra talentos, colabore em projetos e faça sua música ser ouvida.
            </p>

            {/* Estatísticas Globais com visual impactante */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '24px', 
              marginBottom: '32px' 
            }}>
              {globalStats.map((stat, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 12px auto',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <stat.icon style={{ width: '32px', height: '32px' }} />
                  </div>
                  <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '4px' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '14px', opacity: 0.8 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button style={{
                background: 'white',
                color: '#7c3aed',
                padding: '12px 32px',
                borderRadius: '50px',
                border: 'none',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0px)'}
              >
                <Plus style={{ width: '20px', height: '20px', marginRight: '8px' }} />
                Criar Projeto
              </button>
              <button style={{
                background: 'transparent',
                color: 'white',
                padding: '12px 32px',
                borderRadius: '50px',
                border: '2px solid white',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'white';
                e.target.style.color = '#7c3aed';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = 'white';
              }}
              >
                <Users style={{ width: '20px', height: '20px', marginRight: '8px' }} />
                Descobrir Artistas
              </button>
            </div>
          </div>
        </section>

        {/* Stories Section com visual Instagram */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h2 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold', 
              color: '#111827',
              display: 'flex',
              alignItems: 'center',
              margin: 0
            }}>
              <Music style={{ width: '24px', height: '24px', marginRight: '8px', color: '#8b5cf6' }} />
              Stories Musicais
            </h2>
          </div>
          
          <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px' }}>
            {stories.map((story) => (
              <div key={story.id} style={{ 
                flexShrink: 0, 
                textAlign: 'center', 
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  padding: '3px',
                  background: story.hasNew 
                    ? 'linear-gradient(135deg, #8b5cf6, #ec4899, #f97316)' 
                    : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '8px'
                }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    border: '3px solid white',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={story.avatar} 
                      alt={story.user}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                </div>
                <p style={{ 
                  fontSize: '12px', 
                  color: '#6b7280',
                  margin: 0,
                  maxWidth: '80px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {story.user}
                </p>
                {story.hasNew && (
                  <div style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: '#10b981',
                    borderRadius: '50%',
                    margin: '4px auto 0'
                  }} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Faixas em Alta com visual Spotify */}
        <section style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingUp style={{ width: '20px', height: '20px', color: 'white' }} />
              </div>
              <div>
                <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#111827', margin: 0 }}>
                  Faixas em Alta
                </h2>
                <p style={{ color: '#6b7280', margin: 0, fontSize: '14px' }}>
                  Os maiores sucessos da comunidade
                </p>
              </div>
            </div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '24px' 
          }}>
            {trendingTracks.map((track, index) => (
              <div key={track.id} style={{
                ...cardStyle,
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0, 0, 0, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              >
                <div style={{ position: 'relative', marginBottom: '16px' }}>
                  <img 
                    src={track.cover} 
                    alt={track.title}
                    style={{ 
                      width: '100%', 
                      aspectRatio: '1/1', 
                      objectFit: 'cover', 
                      borderRadius: '12px' 
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    #{index + 1}
                  </div>
                </div>
                
                <h3 style={{ 
                  fontSize: '20px', 
                  fontWeight: 'bold', 
                  color: '#111827',
                  margin: '0 0 8px 0'
                }}>
                  {track.title}
                </h3>
                <p style={{ color: '#6b7280', margin: '0 0 16px 0', fontWeight: '500' }}>
                  {track.artist}
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between' 
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      backgroundColor: '#f3f4f6',
                      padding: '4px 8px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      color: '#6b7280'
                    }}>
                      <Eye style={{ width: '14px', height: '14px' }} />
                      {track.plays}
                    </span>
                    <span style={{
                      backgroundColor: '#ede9fe',
                      color: '#7c3aed',
                      padding: '4px 8px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '500'
                    }}>
                      {track.duration}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '8px',
                      borderRadius: '50%',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.backgroundColor = '#fef2f2';
                      e.target.style.color = '#ef4444';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#6b7280';
                    }}
                    >
                      <Heart style={{ width: '16px', height: '16px' }} />
                    </button>
                    <button style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '8px',
                      borderRadius: '50%',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.backgroundColor = '#eff6ff';
                      e.target.style.color = '#3b82f6';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#6b7280';
                    }}
                    >
                      <Share2 style={{ width: '16px', height: '16px' }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ModernHomePage;