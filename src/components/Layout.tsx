import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  LayoutDashboard, Leaf, Droplets, TrendingUp, FlaskConical, 
  Users, User, Cpu, HandCoins, Menu, X, Globe, LogOut, Sprout
} from 'lucide-react';

const Layout = ({ children }: { children: ReactNode }) => {
  const { t, language, setLanguage, languages, languageNames } = useLanguage();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { path: '/subsidies', icon: HandCoins, label: t('subsidies') },
    { path: '/moisture', icon: Droplets, label: t('moisture') },
    { path: '/market', icon: TrendingUp, label: t('market') },
    { path: '/soil-test', icon: FlaskConical, label: t('soilTest') },
    { path: '/iot-plan', icon: Cpu, label: t('iotPlan') },
    { path: '/community', icon: Users, label: t('community') },
    { path: '/profile', icon: User, label: t('profile') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 gradient-farm flex items-center justify-between px-4 py-3">
        <button onClick={() => setSidebarOpen(true)} className="text-primary-foreground">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2 text-primary-foreground font-semibold text-lg">
          <Sprout size={24} />
          {t('appName')}
        </div>
        <div className="relative">
          <button onClick={() => setLangOpen(!langOpen)} className="text-primary-foreground">
            <Globe size={20} />
          </button>
          {langOpen && (
            <div className="absolute right-0 top-8 bg-card rounded-lg shadow-xl border border-border z-50 py-1 min-w-[140px]">
              {languages.map(l => (
                <button key={l} onClick={() => { setLanguage(l); setLangOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-muted ${language === l ? 'text-primary font-semibold' : 'text-foreground'}`}>
                  {languageNames[l]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-foreground/30 z-40" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col`}>
        <div className="p-5 flex items-center justify-between gradient-farm">
          <div className="flex items-center gap-2 text-primary-foreground font-bold text-xl">
            <Sprout size={28} />
            {t('appName')}
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-primary-foreground">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-3 border-b border-border">
          <div className="flex items-center gap-2 px-3 py-2 bg-leaf-light rounded-lg">
            <Leaf size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground truncate">{user?.username}</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map(item => (
            <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive(item.path) 
                  ? 'gradient-farm text-primary-foreground shadow-md' 
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}>
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-border space-y-2">
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted">
              <Globe size={18} />
              {t('language')}: {languageNames[language]}
            </button>
            {langOpen && (
              <div className="absolute bottom-full left-0 mb-1 bg-card rounded-lg shadow-xl border border-border z-50 py-1 w-full">
                {languages.map(l => (
                  <button key={l} onClick={() => { setLanguage(l); setLangOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-muted ${language === l ? 'text-primary font-semibold' : 'text-foreground'}`}>
                    {languageNames[l]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10">
            <LogOut size={18} />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-0 mt-14 lg:mt-0">
        <div className="p-4 lg:p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
