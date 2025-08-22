import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Plus, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Heart, 
  MessageCircle, 
  Send, 
  X,
  ChevronLeft,
  ChevronRight,
  Music,
  Image as ImageIcon,
  Video
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from './ui/dialog';

const StoriesCarousel = ({ stories = [], currentUser }) => {
  const [selectedStory, setSelectedStory] = useState(null);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  // Mock stories data
  const mockStories = [
    // Current user's story slot
    {
      id: 'add-story',
      user: currentUser || {
        id: 'current',
        name: 'Você',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      isAddStory: true,
      hasStory: false
    },
    // Other users' stories
    {
      id: '1',
      user: {
        id: '1',
        name: 'Carlos Rodriguez',
        username: '@carlosbeats',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      hasStory: true,
      viewed: false,
      stories: [
        {
          id: 's1',
          type: 'image',
          url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=600&fit=crop',
          duration: 5000,
          music: {
            title: 'Beat Novo 🔥',
            artist: 'Carlos Rodriguez'
          },
          timestamp: '2h',
          likes: 23,
          views: 156
        },
        {
          id: 's2',
          type: 'video',
          url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop',
          duration: 8000,
          text: 'Sessão de estúdio hoje! 🎵',
          timestamp: '1h',
          likes: 45,
          views: 234
        }
      ]
    },
    {
      id: '2',
      user: {
        id: '2',
        name: 'Maria Santos',
        username: '@mariasounds',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b632?w=150&h=150&fit=crop&crop=face'
      },
      hasStory: true,
      viewed: true,
      stories: [
        {
          id: 's3',
          type: 'image',
          url: 'https://images.unsplash.com/photo-1548502632-6b93092aad0b?w=400&h=600&fit=crop',
          duration: 5000,
          text: 'Nova composição em andamento ✨',
          timestamp: '4h',
          likes: 67,
          views: 298
        }
      ]
    },
    {
      id: '3',
      user: {
        id: '3',
        name: 'DJ Luna',
        username: '@djluna',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      hasStory: true,
      viewed: false,
      stories: [
        {
          id: 's4',
          type: 'image',
          url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=600&fit=crop',
          duration: 5000,
          music: {
            title: 'House Vibes',
            artist: 'DJ Luna'
          },
          text: 'Set de hoje no club! 🎧',
          timestamp: '6h',
          likes: 89,
          views: 445
        }
      ]
    }
  ];

  const allStories = stories.length > 0 ? stories : mockStories;

  const handleStoryClick = (story, index) => {
    if (story.isAddStory) {
      // Open story creation modal
      handleCreateStory();
      return;
    }
    
    if (story.hasStory) {
      setSelectedStory(story);
      setCurrentStoryIndex(0);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const handleCreateStory = () => {
    // This would open a story creation modal
    console.log('Create story modal');
  };

  const closeStoryViewer = () => {
    setSelectedStory(null);
    setCurrentStoryIndex(0);
    setProgress(0);
    setIsPlaying(false);
  };

  const nextStory = () => {
    if (!selectedStory) return;
    
    if (currentStoryIndex < selectedStory.stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1);
      setProgress(0);
    } else {
      // Move to next user's stories
      const currentUserIndex = allStories.findIndex(s => s.id === selectedStory.id);
      const nextUserIndex = currentUserIndex + 1;
      
      if (nextUserIndex < allStories.length && allStories[nextUserIndex].hasStory) {
        setSelectedStory(allStories[nextUserIndex]);
        setCurrentStoryIndex(0);
        setProgress(0);
      } else {
        closeStoryViewer();
      }
    }
  };

  const prevStory = () => {
    if (!selectedStory) return;
    
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
      setProgress(0);
    } else {
      // Move to previous user's stories
      const currentUserIndex = allStories.findIndex(s => s.id === selectedStory.id);
      const prevUserIndex = currentUserIndex - 1;
      
      if (prevUserIndex >= 0 && allStories[prevUserIndex].hasStory) {
        const prevUser = allStories[prevUserIndex];
        setSelectedStory(prevUser);
        setCurrentStoryIndex(prevUser.stories.length - 1);
        setProgress(0);
      }
    }
  };

  // Auto-progress story
  useEffect(() => {
    if (!selectedStory || !isPlaying) return;

    const currentStoryData = selectedStory.stories[currentStoryIndex];
    if (!currentStoryData) return;

    const duration = currentStoryData.duration || 5000;
    const interval = 50; // Update every 50ms for smooth progress

    const timer = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + (interval / duration) * 100;
        
        if (newProgress >= 100) {
          nextStory();
          return 0;
        }
        
        return newProgress;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [selectedStory, currentStoryIndex, isPlaying]);

  return (
    <>
      {/* Stories Carousel */}
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {allStories.map((story, index) => (
          <div
            key={story.id}
            onClick={() => handleStoryClick(story, index)}
            className="flex-shrink-0 cursor-pointer group"
          >
            <div className="relative">
              {/* Story Ring */}
              <div className={`p-0.5 rounded-full ${
                story.isAddStory 
                  ? 'bg-gray-300 dark:bg-gray-600' 
                  : story.viewed 
                    ? 'bg-gray-300 dark:bg-gray-600' 
                    : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600'
              } group-hover:scale-105 transition-transform duration-200`}>
                <div className="bg-white dark:bg-gray-900 p-0.5 rounded-full">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={story.user.avatar} alt={story.user.name} />
                    <AvatarFallback>{story.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* Add Story Plus Icon */}
              {story.isAddStory && (
                <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
                  <Plus className="w-3 h-3 text-white" />
                </div>
              )}

              {/* Story Count Badge */}
              {story.hasStory && story.stories && story.stories.length > 1 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gray-800 text-white text-xs flex items-center justify-center p-0">
                  {story.stories.length}
                </Badge>
              )}
            </div>

            {/* Username */}
            <p className="text-xs text-center mt-2 max-w-[64px] truncate text-gray-700 dark:text-gray-300">
              {story.user.name === 'Você' ? 'Seu story' : story.user.name.split(' ')[0]}
            </p>
          </div>
        ))}
      </div>

      {/* Story Viewer Modal */}
      <Dialog open={!!selectedStory} onOpenChange={closeStoryViewer}>
        <DialogContent className="max-w-md p-0 bg-black border-0">
          {selectedStory && (
            <StoryViewer
              story={selectedStory}
              currentIndex={currentStoryIndex}
              progress={progress}
              isPlaying={isPlaying}
              isMuted={isMuted}
              onClose={closeStoryViewer}
              onNext={nextStory}
              onPrev={prevStory}
              onPlayPause={() => setIsPlaying(!isPlaying)}
              onMute={() => setIsMuted(!isMuted)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

const StoryViewer = ({ 
  story, 
  currentIndex, 
  progress, 
  isPlaying, 
  isMuted,
  onClose, 
  onNext, 
  onPrev, 
  onPlayPause, 
  onMute 
}) => {
  const currentStory = story.stories[currentIndex];
  
  if (!currentStory) return null;

  return (
    <div className="relative w-full h-[600px] bg-black rounded-lg overflow-hidden">
      {/* Progress Bars */}
      <div className="absolute top-2 left-2 right-2 z-20 flex space-x-1">
        {story.stories.map((_, index) => (
          <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{ 
                width: index === currentIndex ? `${progress}%` : index < currentIndex ? '100%' : '0%' 
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-6 left-4 right-4 z-20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={story.user.avatar} alt={story.user.name} />
            <AvatarFallback>{story.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-white font-medium text-sm">{story.user.name}</p>
            <p className="text-white/70 text-xs">{currentStory.timestamp}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onPlayPause}
            className="text-white hover:bg-white/20 p-1"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          
          {currentStory.music && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onMute}
              className="text-white hover:bg-white/20 p-1"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-white/20 p-1"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Story Content */}
      <div className="relative w-full h-full">
        <img 
          src={currentStory.url} 
          alt="Story"
          className="w-full h-full object-cover"
        />
        
        {/* Story Text Overlay */}
        {currentStory.text && (
          <div className="absolute bottom-20 left-4 right-4">
            <p className="text-white text-lg font-medium text-center bg-black/50 backdrop-blur-sm rounded-lg p-3">
              {currentStory.text}
            </p>
          </div>
        )}

        {/* Music Info */}
        {currentStory.music && (
          <div className="absolute bottom-32 left-4 right-4">
            <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 flex items-center space-x-3">
              <Music className="w-5 h-5 text-white" />
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{currentStory.music.title}</p>
                <p className="text-white/70 text-xs">{currentStory.music.artist}</p>
              </div>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                <Music className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Areas */}
      <div className="absolute inset-0 flex">
        <div className="flex-1 cursor-pointer" onClick={onPrev} />
        <div className="flex-1 cursor-pointer" onClick={onNext} />
      </div>

      {/* Story Actions */}
      <div className="absolute bottom-4 left-4 right-4 z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-white">
            <div className="flex items-center space-x-1">
              <Heart className="w-5 h-5" />
              <span className="text-sm">{currentStory.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">Responder</span>
            </div>
          </div>
          
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
            <Send className="w-4 h-4 mr-1" />
            Enviar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StoriesCarousel;