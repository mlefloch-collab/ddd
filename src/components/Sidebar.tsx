import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Target, FileText, CheckCircle, Shield, Folder, CheckSquare, Newspaper, Settings as SettingsIcon, ChevronLeft, ChevronRight, TrendingUp, Building2, Users, Calendar, Mail } from 'lucide-react';
interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}
export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onToggle
}) => {
  const navItems = [{
    path: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard'
  }, {
    path: '/opportunities',
    icon: TrendingUp,
    label: 'Opportunities'
  }, {
    path: '/investment-targets',
    icon: Target,
    label: 'Investment Targets'
  }, {
    path: '/documents-enhanced',
    icon: Folder,
    label: 'Documents'
  }, {
    path: '/mom-management',
    icon: Calendar,
    label: 'IC Meetings'
  }, {
    path: '/to-do',
    icon: CheckSquare,
    label: 'To-Do'
  }, {
    path: '/communications',
    icon: Mail,
    label: 'Communications'
  }, {
    path: '/news',
    icon: Newspaper,
    label: 'News Feed'
  }, {
    path: '/asset-managers',
    icon: Building2,
    label: 'Asset Managers'
  }, {
    path: '/settings',
    icon: SettingsIcon,
    label: 'Settings'
  }];
  return <div className={`fixed left-0 top-0 h-full bg-slate-900 text-white transition-all duration-300 z-40 ${isOpen ? 'w-64' : 'w-16'}`}>
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          {isOpen && <h1 className="text-xl font-bold text-slate-100">INVICTUS DEALS</h1>}
          <button onClick={onToggle} className="p-1 rounded hover:bg-slate-800 transition-colors">
            {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </div>
      
      <nav className="mt-6">
        {navItems.map(item => <NavLink key={item.path} to={item.path} className={({
        isActive
      }) => `flex items-center px-4 py-3 text-sm font-medium transition-colors hover:bg-slate-800 ${isActive ? 'bg-slate-800 text-blue-400 border-r-2 border-blue-400' : 'text-slate-300'}`}>
            <item.icon size={20} className="flex-shrink-0" />
            {isOpen && <span className="ml-3">{item.label}</span>}
          </NavLink>)}
      </nav>
      
      {isOpen && <div className="absolute bottom-4 left-4 right-4">
          <div className="text-xs text-slate-400 text-center">
            Investment Management Platform
          </div>
        </div>}
    </div>;
};