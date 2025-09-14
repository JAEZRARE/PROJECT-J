import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Home, 
  Users, 
  Music, 
  MessageSquare, 
  TrendingUp,
  User,
  ShoppingBag,
  Compass,
  Heart,
  Bookmark,
  Brain
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navigationItems = [
    { icon: Home, label: 'Início', path: '/', active: true },
    { icon: Compass, label: 'Descobrir', path: '/discover', badge: 'Novo' },
    { icon: Users, label: 'Conexões', path: '/connections', count: 234 },
    { icon: MessageSquare, label: 'Mensagens', path: '/messages', count: 5 },
    { icon: Music, label: 'Meu Portfolio', path: '/portfolio' },
    { icon: TrendingUp, label: 'Tendências', path: '/trending' },
    { icon: ShoppingBag, label: 'Marketplace', path: '/marketplace' },
  ];

  const quickActions = [
    { icon: Brain, label: 'Teste Musical', path: '/personality-test', badge: 'Popular' },
    { icon: Heart, label: 'Curtidas', path: '/liked', count: 89 },
    { icon: Bookmark, label: 'Salvos', path: '/saved', count: 23 },
    { icon: User, label: 'Perfil', path: '/profile' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-[calc(100vh-72px)] sticky top-[72px] overflow-y-auto">
      {/* Main Navigation */}
      <nav className="p-4 space-y-2">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Navegação
        </h3>
        {navigationItems.map((item) => (
          <Link key={item.path} to={item.path}>
            <Button
              variant={isActive(item.path) ? "secondary" : "ghost"}
              className={`w-full justify-start group transition-colors ${
                isActive(item.path) 
                  ? 'bg-purple-50 text-purple-700 border-purple-200' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <item.icon className={`mr-3 h-5 w-5 ${
                isActive(item.path) ? 'text-purple-600' : 'text-gray-500'
              }`} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.count && (
                <Badge variant="secondary" className="ml-auto bg-gray-100 text-gray-600">
                  {item.count}
                </Badge>
              )}
              {item.badge && (
                <Badge variant="default" className="ml-auto bg-green-100 text-green-700">
                  {item.badge}
                </Badge>
              )}
            </Button>
          </Link>
        ))}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-100 mt-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Ações Rápidas
        </h3>
        <div className="space-y-2">
          {quickActions.map((action) => (
            <Link key={action.path} to={action.path}>
              <Button
                variant={isActive(action.path) ? "secondary" : "ghost"}
                className={`w-full justify-start ${
                  isActive(action.path) 
                    ? 'bg-purple-50 text-purple-700' 
                    : 'hover:bg-gray-50'
                }`}
                size="sm"
              >
                <action.icon className={`mr-3 h-4 w-4 ${
                  isActive(action.path) ? 'text-purple-600' : 'text-gray-500'
                }`} />
                <span className="flex-1 text-left">{action.label}</span>
                {action.count && (
                  <Badge variant="outline" className="ml-auto text-xs">
                    {action.count}
                  </Badge>
                )}
              </Button>
            </Link>
          ))}
        </div>
      </div>

      {/* User Status Card */}
      <div className="p-4 m-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center">
            <Music className="w-6 h-6 text-white" />
          </div>
          <h4 className="font-medium text-gray-900 mb-1">Upgrade Premium</h4>
          <p className="text-xs text-gray-600 mb-3">
            Acesse recursos exclusivos e conecte-se com mais artistas
          </p>
          <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            Fazer Upgrade
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;