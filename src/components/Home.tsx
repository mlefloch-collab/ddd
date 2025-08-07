import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Handshake, FileText, TrendingUp, Lightbulb, Settings, ArrowUpRight, Bell, Search, User, HelpCircle } from 'lucide-react';
const metrics = [{
  title: "Watar AUM",
  value: "$4.25B",
  change: "+13.8%",
  changeType: "positive"
}, {
  title: "My Team's AUM",
  value: "$1.35B",
  change: "+22.3%",
  changeType: "positive"
}, {
  title: "Number of Clients",
  value: "27",
  change: "+25%",
  changeType: "positive"
}];
const modules = [{
  title: "Manage your To-dos and Communications",
  subtitle: "Invictus Tools & Communication",
  icon: MessageSquare,
  route: "/tasks",
  notifications: 5,
  color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
  iconColor: "text-muted-foreground"
}, {
  title: "Manage your Prospects and Clients",
  subtitle: "Invictus Engage",
  icon: Handshake,
  route: "/opportunities",
  notifications: 5,
  color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
  iconColor: "text-muted-foreground"
}, {
  title: "Build Personalized Financial Plans",
  subtitle: "Invictus Plan",
  icon: FileText,
  route: "/ips-management",
  notifications: 5,
  color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
  iconColor: "text-muted-foreground"
}, {
  title: "Manage your Investment Deals",
  subtitle: "Invictus Deals",
  icon: TrendingUp,
  route: "/opportunities",
  notifications: 5,
  color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
  iconColor: "text-muted-foreground"
}, {
  title: "Access Client Data and Reports",
  subtitle: "Invictus Insights",
  icon: Lightbulb,
  route: "/documents",
  notifications: 5,
  color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
  iconColor: "text-muted-foreground"
}, {
  title: "Manage your Settings",
  subtitle: "Invictus Administration",
  icon: Settings,
  route: "/settings",
  notifications: 5,
  color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
  iconColor: "text-muted-foreground"
}];
export const Home = () => {
  const navigate = useNavigate();
  const handleModuleClick = (route: string) => {
    navigate(route);
  };
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };
  return <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header Bar */}
      <header className="bg-slate-900 text-white px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-slate-900 font-bold text-sm">W</span>
              </div>
              <span className="font-semibold text-lg">Watar Partners</span>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Help */}
            <Button variant="ghost" size="sm" className="text-white hover:bg-slate-800">
              <HelpCircle size={20} />
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="text-white hover:bg-slate-800 relative">
              <Bell size={20} />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-red-500">
                3
              </Badge>
            </Button>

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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-slate-900">Welcome Back, Muhammad</h2>
            <p className="text-lg text-slate-600">Here's what's happening with your portfolio today</p>
          </div>

          {/* Metrics Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {metrics.map((metric, index) => <Card key={index} className="p-6 bg-white shadow-sm hover:shadow-md transition-all duration-200 animate-fade-in border-0">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{metric.title}</p>
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-bold text-slate-900">{metric.value}</h3>
                    <div className="flex items-center space-x-1 bg-green-50 px-3 py-1 rounded-full">
                      <span className="text-green-700 text-sm font-semibold">{metric.change}</span>
                      <ArrowUpRight className="w-4 h-4 text-green-700" />
                    </div>
                  </div>
                </div>
              </Card>)}
          </div>

          {/* Module Selection Section */}
          <div className="space-y-8">
            <div className="text-center space-y-2">
              
              
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module, index) => <Card key={index} className={`relative cursor-pointer transition-all duration-300 p-6 group hover:shadow-xl hover:scale-105 animate-fade-in border-2 ${module.color}`} onClick={() => handleModuleClick(module.route)} style={{
              animationDelay: `${index * 100}ms`
            }}>
                  <div className="absolute top-4 right-4">
                    <Badge variant="destructive" className="rounded-full w-7 h-7 flex items-center justify-center p-0 text-xs font-semibold shadow-sm">
                      {module.notifications}
                    </Badge>
                  </div>
                  
                  <CardContent className="p-0 text-center space-y-6">
                    <div className="flex justify-center">
                      <div className={`p-4 rounded-xl ${module.color.includes('blue') ? 'bg-blue-100' : module.color.includes('green') ? 'bg-green-100' : module.color.includes('purple') ? 'bg-purple-100' : module.color.includes('orange') ? 'bg-orange-100' : module.color.includes('yellow') ? 'bg-yellow-100' : 'bg-slate-100'}`}>
                        <module.icon className={`w-8 h-8 ${module.iconColor} group-hover:scale-110 transition-transform duration-200`} />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-bold text-lg leading-tight text-slate-900 group-hover:text-slate-800">
                        {module.title}
                      </h4>
                      <p className="text-sm font-medium text-slate-600 group-hover:text-slate-700">
                        {module.subtitle}
                      </p>
                    </div>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </div>
      </main>
    </div>;
};