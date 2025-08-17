import React from 'react';
import { Badge } from './ui/badge';
import { Music, Volume2, Headphones, Radio } from 'lucide-react';

const GenreVisualization = ({ genres, mood = 'neutral', animated = true }) => {
  const genreIcons = {
    'Eletrônica': Volume2,
    'Trap': Music,
    'Hip-Hop': Headphones,
    'MPB': Radio,
    'Rock': Music,
    'Jazz': Music,
    'Pop': Radio,
    'Reggae': Music,
    'Default': Music
  };

  const genreColors = {
    'Eletrônica': 'from-cyan-400 to-blue-500',
    'Trap': 'from-purple-500 to-pink-500', 
    'Hip-Hop': 'from-yellow-400 to-orange-500',
    'MPB': 'from-green-400 to-blue-500',
    'Rock': 'from-red-500 to-orange-500',
    'Jazz': 'from-indigo-400 to-purple-500',
    'Pop': 'from-pink-400 to-purple-500',
    'Reggae': 'from-green-500 to-yellow-500',
    'Default': 'from-gray-400 to-gray-600'
  };

  const moodEffects = {
    'energetic': 'animate-bounce',
    'mellow': 'animate-pulse',
    'euphoric': 'animate-spin',
    'neutral': ''
  };

  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre, index) => {
        const IconComponent = genreIcons[genre] || genreIcons.Default;
        const colorClass = genreColors[genre] || genreColors.Default;
        const moodClass = animated ? moodEffects[mood] : '';

        return (
          <Badge
            key={index}
            variant="secondary"
            className={`
              bg-gradient-to-r ${colorClass} text-white border-0 
              transition-all duration-300 hover:scale-110 hover:shadow-lg
              ${animated ? 'transform' : ''}
            `}
          >
            <IconComponent className={`w-3 h-3 mr-1 ${moodClass}`} />
            #{genre}
          </Badge>
        );
      })}
    </div>
  );
};

export default GenreVisualization;