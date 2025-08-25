import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '../components/ui/avatar';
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
  Search,
  MessageCircle,
  Send,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Music,
  Play,
  Pause,
  Volume2,
  Download,
  Heart,
  Reply,
  Forward,
  Trash2,
  Edit,
  Check,
  CheckCheck,
  Clock,
  Users,
  Plus,
  Archive,
  Star,
  Mic
} from 'lucide-react';

const MessagesPage = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  const conversations = [
    {
      id: 1,
      participant: {
        name: 'Maria Santos',
        username: '@mariasounds',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=100&h=100&fit=crop',
        isOnline: true,
        lastSeen: 'Agora'
      },
      lastMessage: {
        text: 'Adorei o beat que você mandou! Quando podemos marcar uma sessão?',
        timestamp: '2024-02-22T14:30:00Z',
        sender: 'other',
        isRead: false
      },
      unreadCount: 2,
      isTyping: false,
      isPinned: true
    },
    {
      id: 2,
      participant: {
        name: 'DJ Luna',
        username: '@djluna',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        isOnline: false,
        lastSeen: '2h atrás'
      },
      lastMessage: {
        text: 'Perfeito! Vou preparar os samples e te envio ainda hoje.',
        timestamp: '2024-02-22T12:15:00Z',
        sender: 'me',
        isRead: true
      },
      unreadCount: 0,
      isTyping: false,
      isPinned: false
    },
    {
      id: 3,
      participant: {
        name: 'João Melodia',
        username: '@joaomelodic',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        isOnline: true,
        lastSeen: 'Agora'
      },
      lastMessage: {
        text: 'Que tal colaborarmos na próxima track?',
        timestamp: '2024-02-21T18:45:00Z',
        sender: 'other',
        isRead: true
      },
      unreadCount: 0,
      isTyping: true,
      isPinned: false
    }
  ];

  const messages = [
    {
      id: 1,
      text: 'Oi Carlos! Como está? Vi seus novos beats e são incríveis!',
      timestamp: '2024-02-22T10:00:00Z',
      sender: 'other',
      type: 'text',
      isRead: true
    },
    {
      id: 2,
      text: 'Oi Maria! Obrigado! Estou sempre trabalhando em coisas novas. Como andam seus projetos?',
      timestamp: '2024-02-22T10:05:00Z',
      sender: 'me',
      type: 'text',
      isRead: true
    },
    {
      id: 3,
      text: 'Estou trabalhando em um novo álbum de MPB com toques contemporâneos. Será que você teria interesse em produzir algumas faixas?',
      timestamp: '2024-02-22T10:10:00Z',
      sender: 'other',
      type: 'text',
      isRead: true
    },
    {
      id: 4,
      text: 'Claro! Adoro MPB. Vou te mandar um beat que fiz pensando nesse estilo.',
      timestamp: '2024-02-22T10:12:00Z',
      sender: 'me',
      type: 'text',
      isRead: true
    },
    {
      id: 5,
      audioUrl: '/audio/sample-beat.mp3',
      title: 'MPB Fusion Beat.mp3',
      duration: '2:34',
      timestamp: '2024-02-22T10:15:00Z',
      sender: 'me',
      type: 'audio',
      isRead: true
    },
    {
      id: 6,
      text: 'Nossa! Esse beat é perfeito! Exatamente o que eu estava procurando. Como podemos trabalhar juntos nisso?',
      timestamp: '2024-02-22T14:25:00Z',
      sender: 'other',
      type: 'text',
      isRead: false
    },
    {
      id: 7,
      text: 'Adorei o beat que você mandou! Quando podemos marcar uma sessão?',
      timestamp: '2024-02-22T14:30:00Z',
      sender: 'other',
      type: 'text',
      isRead: false
    }
  ];

  const selectedConversation = conversations.find(conv => conv.id === selectedChat);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hoje';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Ontem';
    } else {
      return date.toLocaleDateString('pt-BR');
    }
  };

  const sendMessage = () => {
    if (messageText.trim()) {
      // Here you would normally send the message to the backend
      setMessageText('');
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.participant.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden">
      {/* Conversations Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Mensagens</h2>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-1" />
                  Nova
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Nova Conversa</DialogTitle>
                  <DialogDescription>
                    Escolha com quem você quer conversar
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <Input placeholder="Buscar contatos..." />
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {conversations.map(conv => (
                      <div key={conv.id} className="flex items-center p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                        <Avatar className="w-10 h-10 mr-3">
                          <AvatarImage src={conv.participant.avatar} />
                          <AvatarFallback>{conv.participant.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{conv.participant.name}</div>
                          <div className="text-sm text-gray-600">{conv.participant.username}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <DialogFooter>
                  <Button>Iniciar Conversa</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Buscar conversas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map(conversation => (
            <div
              key={conversation.id}
              onClick={() => setSelectedChat(conversation.id)}
              className={`flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-100 dark:border-gray-600 ${
                selectedChat === conversation.id ? 'bg-blue-50 dark:bg-blue-900/20 border-r-4 border-r-blue-500' : ''
              }`}
            >
              <div className="relative">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={conversation.participant.avatar} />
                  <AvatarFallback>{conversation.participant.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                {conversation.participant.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              
              <div className="ml-3 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium truncate">{conversation.participant.name}</span>
                    {conversation.isPinned && <Star className="w-3 h-3 text-yellow-500" />}
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className="text-xs text-gray-500">
                      {formatTime(conversation.lastMessage.timestamp)}
                    </span>
                    {conversation.unreadCount > 0 && (
                      <Badge className="bg-blue-500 text-xs px-1.5 py-0.5">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 mt-1">
                  {conversation.isTyping ? (
                    <div className="flex items-center space-x-1 text-blue-500">
                      <div className="flex space-x-1">
                        <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-xs">digitando...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1 text-sm text-gray-600 truncate">
                      {conversation.lastMessage.sender === 'me' && (
                        <div className="flex-shrink-0">
                          {conversation.lastMessage.isRead ? (
                            <CheckCheck className="w-3 h-3 text-blue-500" />
                          ) : (
                            <Check className="w-3 h-3 text-gray-400" />
                          )}
                        </div>
                      )}
                      <span className="truncate">{conversation.lastMessage.text}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col bg-white dark:bg-gray-800">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedConversation.participant.avatar} />
                  <AvatarFallback>{selectedConversation.participant.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{selectedConversation.participant.name}</h3>
                  <p className="text-sm text-gray-600">
                    {selectedConversation.participant.isOnline ? (
                      <span className="text-green-600">Online agora</span>
                    ) : (
                      `Visto por último: ${selectedConversation.participant.lastSeen}`
                    )}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Video className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => {
              const showDate = index === 0 || formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp);
              
              return (
                <div key={message.id}>
                  {showDate && (
                    <div className="flex justify-center mb-4">
                      <Badge variant="outline" className="text-xs">
                        {formatDate(message.timestamp)}
                      </Badge>
                    </div>
                  )}
                  
                  <div className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md ${message.sender === 'me' ? 'order-2' : 'order-1'}`}>
                      {message.type === 'text' && (
                        <div className={`p-3 rounded-2xl ${
                          message.sender === 'me' 
                            ? 'bg-blue-500 text-white ml-12' 
                            : 'bg-gray-100 dark:bg-gray-700 mr-12'
                        }`}>
                          <p className="text-sm">{message.text}</p>
                        </div>
                      )}
                      
                      {message.type === 'audio' && (
                        <div className={`p-3 rounded-2xl border ${
                          message.sender === 'me' 
                            ? 'bg-blue-500 text-white ml-12' 
                            : 'bg-gray-100 dark:bg-gray-700 mr-12'
                        }`}>
                          <div className="flex items-center space-x-3">
                            <Button size="sm" className="w-8 h-8 rounded-full p-0">
                              <Play className="w-4 h-4" />
                            </Button>
                            <div className="flex-1">
                              <div className="text-sm font-medium">{message.title}</div>
                              <div className="text-xs opacity-70">{message.duration}</div>
                            </div>
                            <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                      
                      <div className={`flex items-center space-x-1 mt-1 text-xs text-gray-500 ${
                        message.sender === 'me' ? 'justify-end' : 'justify-start'
                      }`}>
                        <span>{formatTime(message.timestamp)}</span>
                        {message.sender === 'me' && (
                          message.isRead ? (
                            <CheckCheck className="w-3 h-3 text-blue-500" />
                          ) : (
                            <Check className="w-3 h-3" />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-end space-x-2">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <Button size="sm" variant="outline">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Music className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Mic className="w-4 h-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="Digite sua mensagem..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  className="resize-none"
                  rows={2}
                />
              </div>
              <Button onClick={sendMessage} disabled={!messageText.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        // No Chat Selected
        <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <MessageCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              Selecione uma conversa
            </h3>
            <p className="text-gray-500">
              Escolha uma conversa da lista para começar a enviar mensagens.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagesPage;