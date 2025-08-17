import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { 
  Search, 
  MessageCircle,
  Send,
  MoreHorizontal,
  Phone,
  Video,
  Paperclip,
  Smile,
  Music,
  Image as ImageIcon
} from 'lucide-react';
import { mockUsers } from '../data/mock';

const MessagesPage = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock conversations
  const conversations = [
    {
      id: 1,
      user: mockUsers[1],
      lastMessage: 'Adorei seu último beat! Podemos conversar sobre uma possível colaboração?',
      timestamp: '2h',
      unread: 2,
      isOnline: true,
      messages: [
        {
          id: 1,
          senderId: mockUsers[1].id,
          content: 'Oi Carlos! Vi seu perfil e fiquei impressionada com seus beats.',
          timestamp: '10:30',
          type: 'text'
        },
        {
          id: 2,
          senderId: 'me',
          content: 'Obrigado Maria! Acabei de ver suas composições, são incríveis!',
          timestamp: '10:35',
          type: 'text'
        },
        {
          id: 3,
          senderId: mockUsers[1].id,
          content: 'Adorei seu último beat! Podemos conversar sobre uma possível colaboração?',
          timestamp: '11:00',
          type: 'text'
        }
      ]
    },
    {
      id: 2,
      user: mockUsers[2],
      lastMessage: 'Enviou um arquivo de áudio',
      timestamp: '1d',
      unread: 0,
      isOnline: false,
      messages: [
        {
          id: 1,
          senderId: mockUsers[2].id,
          content: 'E aí, parceiro! Como está o projeto?',
          timestamp: 'Ontem 15:20',
          type: 'text'
        },
        {
          id: 2,
          senderId: mockUsers[2].id,
          content: 'preview_track.mp3',
          timestamp: 'Ontem 15:25',
          type: 'audio'
        }
      ]
    }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedChat) {
      // Add message to selected chat
      console.log('Sending message:', messageInput);
      setMessageInput('');
    }
  };

  const ChatList = () => (
    <div className="w-80 border-r border-gray-200 bg-white">
      {/* Search */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar conversas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Conversations */}
      <div className="overflow-y-auto h-[calc(100vh-200px)]">
        {filteredConversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => setSelectedChat(conversation)}
            className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
              selectedChat?.id === conversation.id ? 'bg-purple-50 border-r-4 border-r-purple-500' : ''
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="relative">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={conversation.user.avatar} alt={conversation.user.name} />
                  <AvatarFallback>{conversation.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {conversation.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-gray-900 truncate">{conversation.user.name}</h3>
                  <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                </div>
                
                <p className="text-sm text-gray-600 truncate mb-1">{conversation.lastMessage}</p>
                
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {conversation.user.type}
                  </Badge>
                  {conversation.unread > 0 && (
                    <Badge className="bg-purple-600 text-white text-xs">
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ChatWindow = () => {
    if (!selectedChat) {
      return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Selecione uma conversa</h3>
            <p className="text-gray-600">Escolha uma conversa para começar a trocar mensagens.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Avatar>
                <AvatarImage src={selectedChat.user.avatar} alt={selectedChat.user.name} />
                <AvatarFallback>{selectedChat.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {selectedChat.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{selectedChat.user.name}</h3>
              <p className="text-sm text-gray-500">
                {selectedChat.isOnline ? 'Online' : 'Visto por último hoje'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {selectedChat.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                  message.senderId === 'me'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                {message.type === 'text' && (
                  <p className="text-sm">{message.content}</p>
                )}
                
                {message.type === 'audio' && (
                  <div className="flex items-center space-x-2">
                    <Music className="w-4 h-4" />
                    <span className="text-sm">{message.content}</span>
                  </div>
                )}
                
                <p
                  className={`text-xs mt-1 ${
                    message.senderId === 'me' ? 'text-purple-100' : 'text-gray-500'
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Paperclip className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <ImageIcon className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Music className="w-4 h-4" />
            </Button>
            
            <div className="flex-1 relative">
              <Input
                placeholder="Digite sua mensagem..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="pr-10"
              />
              <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            
            <Button onClick={handleSendMessage} disabled={!messageInput.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-120px)]">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100 mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mensagens</h1>
            <p className="text-gray-600">Converse com outros artistas e produtores</p>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <Card className="h-[calc(100%-120px)]">
        <CardContent className="p-0 h-full flex">
          <ChatList />
          <ChatWindow />
        </CardContent>
      </Card>
    </div>
  );
};

export default MessagesPage;