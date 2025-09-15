import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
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
  Radio,
  Users,
  Heart,
  Gift,
  Share2,
  MessageCircle,
  Eye,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  Camera,
  Mic,
  MicOff,
  VideoOff,
  Phone,
  Crown,
  Star,
  Fire,
  Zap,
  Music,
  Send,
  Copy,
  ExternalLink,
  Twitter,
  Instagram,
  Youtube,
  Globe,
  Sparkles
} from 'lucide-react';

const LiveStreamPage = () => {
  const [isLive, setIsLive] = useState(true);
  const [viewers, setViewers] = useState(1247);
  const [likes, setLikes] = useState(2847);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedGift, setSelectedGift] = useState(null);
  const chatEndRef = useRef(null);

  const streamer = {
    name: 'TRAP STAR Carlos',
    username: '@carlosbeats',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    isVerified: true,
    level: 15,
    followers: 125000,
    badge: 'TRAP STAR'
  };

  const liveStream = {
    title: '🔴 CRIANDO BEATS AO VIVO - Sessão Trap/Hip Hop',
    category: 'Music Production',
    duration: '2h 34min',
    startTime: '19:30',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=450&fit=crop'
  };

  const gifts = [
    { id: 1, name: 'Fire', emoji: '🔥', price: 1, color: 'text-red-500' },
    { id: 2, name: 'Heart', emoji: '❤️', price: 2, color: 'text-pink-500' },
    { id: 3, name: 'Star', emoji: '⭐', price: 5, color: 'text-yellow-500' },
    { id: 4, name: 'Crown', emoji: '👑', price: 10, color: 'text-purple-500' },
    { id: 5, name: 'Diamond', emoji: '💎', price: 25, color: 'text-blue-500' },
    { id: 6, name: 'Rocket', emoji: '🚀', price: 50, color: 'text-green-500' }
  ];

  const initialMessages = [
    {
      id: 1,
      user: { name: 'Maria Santos', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=40&h=40&fit=crop', isFan: true, tier: 'SUPER FAN' },
      message: 'Esse beat tá insano! 🔥🔥',
      timestamp: '19:32',
      gifts: [{ emoji: '🔥', count: 3 }]
    },
    {
      id: 2,
      user: { name: 'DJ Luna', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop', isFan: true, tier: 'ULTIMATE' },
      message: 'Quando sai essa track completa?',
      timestamp: '19:33',
      gifts: [{ emoji: '⭐', count: 2 }]
    },
    {
      id: 3,
      user: { name: 'João Melodia', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop', isFan: false },
      message: 'Primeira vez aqui, que energia!',
      timestamp: '19:34',
      gifts: []
    }
  ];

  useEffect(() => {
    setMessages(initialMessages);

    // Simulate live messages
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        addRandomMessage();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addRandomMessage = () => {
    const randomMessages = [
      'Que beat incrível! 🎵',
      'Fazer um collab?',
      'Live top! 🔥',
      'Primeira vez aqui, adorei!',
      'Quando sai no Spotify?'
    ];
    
    const randomUsers = [
      { name: 'Novo Fã', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop', isFan: false },
      { name: 'Producer X', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop', isFan: true, tier: 'SUPPORTER' }
    ];

    const newMsg = {
      id: Date.now(),
      user: randomUsers[Math.floor(Math.random() * randomUsers.length)],
      message: randomMessages[Math.floor(Math.random() * randomMessages.length)],
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      gifts: []
    };

    setMessages(prev => [...prev, newMsg]);
    setViewers(prev => prev + Math.floor(Math.random() * 3 - 1));
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        user: { name: 'Você', avatar: '/default-avatar.png', isFan: true, tier: 'SUPER FAN' },
        message: newMessage,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        gifts: []
      };
      
      setMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  const sendGift = (gift) => {
    const giftMessage = {
      id: Date.now(),
      user: { name: 'Você', avatar: '/default-avatar.png', isFan: true, tier: 'SUPER FAN' },
      message: `Enviou ${gift.name}!`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      gifts: [{ emoji: gift.emoji, count: 1 }]
    };
    
    setMessages(prev => [...prev, giftMessage]);
    setSelectedGift(null);
  };

  const shareStream = (platform) => {
    const shareUrl = `https://tunelink.com/live/${streamer.username}`;
    const shareText = `Assistindo ${streamer.name} ao vivo no TUNE LINK! 🔴 ${liveStream.title}`;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      instagram: shareUrl, // Copy to clipboard for Instagram
      youtube: shareUrl,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
      copy: shareUrl
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(shareUrl);
      // Show toast notification
    } else {
      window.open(shareUrls[platform], '_blank');
    }
  };

  const getTierBadge = (tier) => {
    const badges = {
      'SUPPORTER': { color: 'bg-blue-500', emoji: '🎵' },
      'SUPER FAN': { color: 'bg-purple-500', emoji: '⭐' },
      'ULTIMATE': { color: 'bg-yellow-500', emoji: '👑' }
    };
    return badges[tier] || null;
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-8rem)]">
        
        {/* Main Stream Area */}
        <div className="lg:col-span-3 space-y-4">
          {/* Video Player */}
          <Card className="overflow-hidden bg-black">
            <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
              <img 
                src={liveStream.thumbnail}
                alt="Live Stream"
                className="w-full h-full object-cover opacity-80"
              />
              
              {/* Live Overlay */}
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <Badge className="bg-red-500 text-white animate-pulse">
                  <Radio className="w-3 h-3 mr-1" />
                  LIVE
                </Badge>
                <Badge variant="outline" className="bg-black/50 text-white border-white/20">
                  <Eye className="w-3 h-3 mr-1" />
                  {viewers.toLocaleString()}
                </Badge>
              </div>

              {/* Stream Controls */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-black/50 border-white/20 text-white hover:bg-black/70"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-black/50 border-white/20 text-white hover:bg-black/70"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                >
                  <Maximize className="w-4 h-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-black/50 border-white/20 text-white hover:bg-black/70"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>

              {/* Floating Hearts Animation */}
              <div className="absolute bottom-20 right-4 pointer-events-none">
                {/* Hearts would animate here */}
              </div>
            </div>
          </Card>

          {/* Stream Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={streamer.avatar} alt={streamer.name} />
                    <AvatarFallback>{streamer.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h2 className="text-xl font-bold">{liveStream.title}</h2>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-semibold">{streamer.name}</span>
                      {streamer.isVerified && <Star className="w-4 h-4 text-blue-500" />}
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        {streamer.badge}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{streamer.followers.toLocaleString()} seguidores</span>
                      <span>Categoria: {liveStream.category}</span>
                      <span>Duração: {liveStream.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white">
                    <Heart className="w-4 h-4 mr-1" />
                    Seguir
                  </Button>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Share2 className="w-4 h-4 mr-1" />
                        Compartilhar
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Compartilhar Live</DialogTitle>
                        <DialogDescription>
                          Compartilhe esta live incrível com seus amigos
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="grid grid-cols-2 gap-4 py-4">
                        <Button 
                          variant="outline" 
                          className="flex items-center space-x-2"
                          onClick={() => shareStream('twitter')}
                        >
                          <Twitter className="w-4 h-4" />
                          <span>Twitter</span>
                        </Button>
                        
                        <Button 
                          variant="outline"
                          className="flex items-center space-x-2"
                          onClick={() => shareStream('whatsapp')}
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </Button>
                        
                        <Button 
                          variant="outline"
                          className="flex items-center space-x-2"
                          onClick={() => shareStream('instagram')}
                        >
                          <Instagram className="w-4 h-4" />
                          <span>Instagram</span>
                        </Button>
                        
                        <Button 
                          variant="outline"
                          className="flex items-center space-x-2"
                          onClick={() => shareStream('copy')}
                        >
                          <Copy className="w-4 h-4" />
                          <span>Copiar Link</span>
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Live Stats */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">{viewers.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Visualizações</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-500">{likes.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Curtidas</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-500">{messages.length}</div>
                  <div className="text-sm text-gray-600">Mensagens</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Sidebar */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center text-sm">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat da Live ({messages.length})
              </CardTitle>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-96">
                {messages.map(msg => (
                  <div key={msg.id} className="flex items-start space-x-2">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={msg.user.avatar} />
                      <AvatarFallback>{msg.user.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1 mb-1">
                        <span className="text-xs font-semibold truncate">{msg.user.name}</span>
                        
                        {msg.user.isFan && msg.user.tier && (
                          <Badge className={`text-xs px-1 py-0 ${getTierBadge(msg.user.tier)?.color} text-white`}>
                            {getTierBadge(msg.user.tier)?.emoji}
                          </Badge>
                        )}
                        
                        <span className="text-xs text-gray-500">{msg.timestamp}</span>
                      </div>
                      
                      <p className="text-xs text-gray-800 break-words">{msg.message}</p>
                      
                      {msg.gifts.length > 0 && (
                        <div className="flex items-center space-x-1 mt-1">
                          {msg.gifts.map((gift, idx) => (
                            <div key={idx} className="flex items-center space-x-1">
                              <span className="text-sm">{gift.emoji}</span>
                              <span className="text-xs text-gray-600">x{gift.count}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Gift Panel */}
              <div className="border-t p-3">
                <div className="grid grid-cols-6 gap-1 mb-3">
                  {gifts.map(gift => (
                    <Button
                      key={gift.id}
                      variant="outline"
                      size="sm"
                      className="h-8 w-8 p-0 text-lg hover:scale-110 transition-transform"
                      onClick={() => sendGift(gift)}
                    >
                      {gift.emoji}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="border-t p-3">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Digite uma mensagem..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1 text-sm"
                  />
                  <Button size="sm" onClick={sendMessage} disabled={!newMessage.trim()}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LiveStreamPage;