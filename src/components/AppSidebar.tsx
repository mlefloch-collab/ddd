
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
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
} from "@/components/ui/sidebar";
import {
  Home,
  Target,
  FileText,
  CheckSquare,
  MessageSquare,
  Building2,
  Settings,
  TrendingUp,
  Users,
  Calendar,
  BarChart3,
  Mail,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Opportunities", url: "/opportunities", icon: Target },
  { title: "Investment Targets", url: "/investment-targets", icon: TrendingUp },
  { title: "Documents", url: "/documents", icon: FileText },
  { title: "To-Do", url: "/to-do", icon: CheckSquare },
  { title: "Communications", url: "/communications", icon: Mail },
  { title: "Asset Managers", url: "/asset-managers", icon: Building2 },
  { title: "News & Updates", url: "/news", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: Settings },
];

export const AppSidebar = () => {
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <h2 className="text-lg font-semibold">Nordic Capital</h2>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4">
        <p className="text-xs text-muted-foreground">
          © 2024 Nordic Capital
        </p>
      </SidebarFooter>
    </Sidebar>
  );
};
