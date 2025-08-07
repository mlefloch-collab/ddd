import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Target, FileText, CheckCircle, Shield, Folder, CheckSquare, Newspaper, Settings as SettingsIcon, TrendingUp, Building2, Users, Calendar, Mail } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';

const navItems = [
  {
    path: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard'
  },
  {
    path: '/investment-targets',
    icon: Target,
    label: 'Investment Targets'
  },
  {
    path: '/opportunities',
    icon: TrendingUp,
    label: 'Opportunities'
  },
  {
    path: '/documents-enhanced',
    icon: Folder,
    label: 'Documents'
  },
  {
    path: '/mom-management',
    icon: Calendar,
    label: 'IC Meetings'
  },
  {
    path: '/to-do',
    icon: CheckSquare,
    label: 'To-Do'
  },
  {
    path: '/communications',
    icon: Mail,
    label: 'Communications'
  },
  {
    path: '/news',
    icon: Newspaper,
    label: 'News Feed'
  },
  {
    path: '/asset-managers',
    icon: Building2,
    label: 'Asset Managers'
  },
  {
    path: '/settings',
    icon: SettingsIcon,
    label: 'Settings'
  }
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  // Check if we're on an opportunity details page
  const isOnOpportunityPage = currentPath.match(/^\/opportunities\/[^/]+$/);

  const handleToDoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (isOnOpportunityPage) {
      // If on opportunity page, navigate to Activity tab's To-Do section
      navigate(currentPath, { 
        state: { 
          activeTab: 'activity', 
          activeActivityTab: 'todo' 
        },
        replace: true 
      });
      // Force a small delay to ensure state is processed
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('navigateToTodo'));
      }, 100);
    } else {
      // Otherwise, navigate to the global To-Do page
      navigate('/to-do');
    }
  };

  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar className="border-r border-slate-200" collapsible="icon">
      <SidebarHeader className="bg-slate-900 text-white">
        <div className="flex items-center gap-2 px-2 py-2">
          {state === "expanded" && (
            <h1 className="text-lg font-bold text-slate-100">INVICTUS DEALS</h1>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-slate-900">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton asChild className="text-slate-300 hover:bg-slate-800 hover:text-blue-400 data-[active=true]:bg-slate-800 data-[active=true]:text-blue-400 data-[active=true]:border-r-2 data-[active=true]:border-blue-400">
                    {item.path === '/to-do' ? (
                      <button 
                        onClick={handleToDoClick}
                        className="flex items-center w-full"
                      >
                        <item.icon className="h-5 w-5" />
                        {state === "expanded" && <span className="ml-3">{item.label}</span>}
                      </button>
                    ) : (
                      <NavLink to={item.path}>
                        <item.icon className="h-5 w-5" />
                        {state === "expanded" && <span className="ml-3">{item.label}</span>}
                      </NavLink>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-slate-900 border-t border-slate-700">
        {state === "expanded" && (
          <div className="px-4 py-2">
            <div className="text-xs text-slate-400 text-center">
              Investment Management Platform
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}