import React, { useState } from 'react';
import { Bell, Search, User, Menu, Grid3X3, HelpCircle, TrendingUp, FileText, BarChart3, Users, Shield, Eye, CheckCircle, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const [modulesOpen, setModulesOpen] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };
  const modules = [{
    name: 'Invictus Deals',
    path: '/deals',
    description: 'Deal origination & management',
    icon: TrendingUp
  }, {
    name: 'Invictus pLAN',
    path: '/plan',
    description: 'Portfolio planning tools',
    icon: FileText
  }, {
    name: 'Deal Pipeline',
    path: '/pipeline',
    description: 'Track deal progress',
    icon: BarChart3
  }, {
    name: 'Fund Analytics',
    path: '/analytics',
    description: 'Performance metrics',
    icon: Eye
  }, {
    name: 'Investor Relations',
    path: '/investors',
    description: 'Manage investor communications',
    icon: Users
  }, {
    name: 'Risk Management',
    path: '/risk',
    description: 'Risk assessment tools',
    icon: Shield
  }, {
    name: 'Compliance Suite',
    path: '/compliance',
    description: 'Regulatory compliance',
    icon: CheckCircle
  }, {
    name: 'Market Intelligence',
    path: '/market',
    description: 'Market research & insights',
    icon: Globe
  }];
  return <header className="bg-slate-900 text-white px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* Sidebar Toggle */}
          <SidebarTrigger className="text-white hover:bg-slate-800 p-2" />
          
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-slate-900 font-bold text-sm">W</span>
            </div>
            <span className="font-semibold text-lg">Watar Partners</span>
          </div>

          {/* Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Button variant="ghost" size="sm" className="text-white hover:bg-slate-800" onClick={() => navigate('/home')}>
              <span>Invictus Home</span>
            </Button>
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <Input placeholder="Search..." className="pl-10 w-64 bg-slate-800 border-slate-700 text-white placeholder:text-slate-400" />
          </div>

          {/* Modules Grid */}
          <Popover open={modulesOpen} onOpenChange={setModulesOpen}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="sm" className="text-white hover:bg-slate-800">
                <Grid3X3 size={20} />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[28rem] p-4 bg-white border shadow-lg z-50" align="end">
              <div className="grid grid-cols-2 gap-3">
                <h3 className="col-span-2 font-semibold text-lg mb-2 text-slate-900">Modules</h3>
                {modules.map(module => {
                const IconComponent = module.icon;
                return <Button key={module.name} variant="outline" className="h-auto p-3 flex flex-col items-start text-left hover:bg-slate-50" onClick={() => {
                  navigate(module.path);
                  setModulesOpen(false);
                }}>
                      <div className="flex items-center gap-2 mb-1">
                        <IconComponent size={16} className="text-slate-600" />
                        <span className="font-medium text-slate-900">{module.name}</span>
                      </div>
                      <span className="text-xs text-slate-500">{module.description}</span>
                    </Button>;
              })}
              </div>
            </PopoverContent>
          </Popover>

          {/* Language Selector */}
          <div className="hidden lg:flex items-center space-x-2 text-sm">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 30'%3E%3Cg fill='%23012169'%3E%3Cpath d='M0 0h60v30H0z'/%3E%3C/g%3E%3Cg%3E%3Cpath d='M0 0l60 30M60 0L0 30' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M0 0l60 30M60 0L0 30' stroke='%23c8102e' stroke-width='4'/%3E%3C/g%3E%3Cg%3E%3Cpath d='M30 0v30M0 15h60' stroke='%23fff' stroke-width='10'/%3E%3Cpath d='M30 0v30M0 15h60' stroke='%23c8102e' stroke-width='6'/%3E%3C/g%3E%3C/svg%3E" alt="UK Flag" className="w-5 h-3" />
            <span>English (US)</span>
          </div>

          {/* Help */}
          

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">MS</span>
            </div>
            <div className="hidden lg:block text-sm">
              <div className="font-medium">Muhammad Saipul</div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white hover:bg-slate-800">
              Logout
            </Button>
          </div>

          {/* Mobile Sidebar Toggle */}
          <SidebarTrigger className="lg:hidden text-white hover:bg-slate-800 p-2" />
        </div>
      </div>
    </header>;
};