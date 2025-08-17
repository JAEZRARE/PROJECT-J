import React, { useEffect, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { Button } from './ui/button';

const WaveformVisualizer = ({ 
  duration = '2:34', 
  isPlaying: externalIsPlaying = false,
  onPlayPause,
  animated = true,
  className = ''
}) => {
  const [isPlaying, setIsPlaying] = useState(externalIsPlaying);
  const [progress, setProgress] = useState(0);

  // Generate random waveform data
  const waveformData = Array.from({ length: 50 }, () => Math.random() * 100);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => prev < 100 ? prev + 0.5 : 0);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlayPause = () => {
    const newState = !isPlaying;
    setIsPlaying(newState);
    onPlayPause && onPlayPause(newState);
  };

  return (
    <div className={`relative bg-black bg-opacity-60 rounded-lg p-4 ${className}`}>
      {/* Waveform */}
      <div className="flex items-end justify-center space-x-1 h-16 mb-4">
        {waveformData.map((height, index) => {
          const isActive = (index / waveformData.length) * 100 <= progress;
          return (
            <div
              key={index}
              className={`
                w-1 rounded-full transition-all duration-300
                ${isActive 
                  ? 'bg-gradient-to-t from-purple-500 to-pink-500' 
                  : 'bg-gray-400'
                }
                ${animated && isPlaying ? 'animate-pulse' : ''}
              `}
              style={{ height: `${Math.max(height * 0.6, 20)}%` }}
            />
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between text-white">
        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            variant="ghost"
            onClick={handlePlayPause}
            className="text-white hover:bg-white/20 rounded-full"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </Button>
          
          <Volume2 className="w-4 h-4" />
        </div>

        <div className="text-sm font-medium">
          {duration}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
        <div 
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-1 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Animated background particles */}
      {animated && isPlaying && (
        <div className="absolute inset-0 overflow-hidden rounded-lg">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-purple-500 rounded-full opacity-50 animate-bounce"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + Math.sin(i) * 20}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '1.5s'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default WaveformVisualizer;