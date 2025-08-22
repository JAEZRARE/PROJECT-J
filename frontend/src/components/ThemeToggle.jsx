import React from 'react';
import { Button } from './ui/button';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const ThemeToggle = ({ variant = "ghost", size = "sm" }) => {
  const { isDarkMode, toggleTheme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant={variant} 
          size={size}
          className="relative overflow-hidden transition-all duration-300 hover:scale-105"
        >
          {/* Animated icon container */}
          <div className="relative w-5 h-5">
            <Sun className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${
              isDarkMode 
                ? 'rotate-90 scale-0 opacity-0' 
                : 'rotate-0 scale-100 opacity-100'
            }`} />
            <Moon className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${
              isDarkMode 
                ? 'rotate-0 scale-100 opacity-100' 
                : '-rotate-90 scale-0 opacity-0'
            }`} />
          </div>
          
          {/* Tooltip text */}
          <span className="sr-only">
            {isDarkMode ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
          </span>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem 
          onClick={() => setTheme('light')}
          className="cursor-pointer"
        >
          <Sun className="mr-2 h-4 w-4" />
          <span>Modo Claro</span>
          {!isDarkMode && <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full" />}
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => setTheme('dark')}
          className="cursor-pointer"
        >
          <Moon className="mr-2 h-4 w-4" />
          <span>Modo Escuro</span>
          {isDarkMode && <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full" />}
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => {
            const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setTheme(systemPreference ? 'dark' : 'light');
            localStorage.removeItem('tune-link-theme');
          }}
          className="cursor-pointer"
        >
          <Monitor className="mr-2 h-4 w-4" />
          <span>Sistema</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThemeToggle;