import React from 'react';
import { User, ViewState } from '../types';
import { LogOut, PlayCircle, PlusCircle, LayoutDashboard, Menu, X, Video, HelpCircle } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, currentView, onNavigate, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => {
        onNavigate(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-300 group
        ${currentView === view 
          ? 'bg-rutube-primary/20 text-rutube-neon border border-rutube-primary/50 shadow-[0_0_15px_rgba(0,119,255,0.3)]' 
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
        }`}
    >
      <Icon size={20} className={`${currentView === view ? 'animate-pulse' : ''}`} />
      <span className="font-medium tracking-wide">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#0B0C10] text-white overflow-hidden relative">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rutube-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rutube-accent/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Header Mobile */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-white/10 bg-[#0B0C10]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-rutube-primary to-rutube-neon">
          RUFLOW
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex h-screen pt-0 lg:pt-0">
        {/* Sidebar */}
        <aside className={`
          fixed lg:static top-[60px] left-0 h-[calc(100vh-60px)] lg:h-screen w-64 bg-[#1F2833]/50 backdrop-blur-xl border-r border-white/5
          transform transition-transform duration-300 z-40
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-6 hidden lg:block">
            <h1 className="text-3xl font-display font-bold italic tracking-tighter">
              <span className="text-rutube-primary">RU</span>
              <span className="text-white">FLOW</span>
              <span className="text-xs ml-2 align-top bg-rutube-accent px-1 rounded text-black font-bold">2026</span>
            </h1>
          </div>

          {user && (
            <div className="px-4 mb-6 relative group">
              <div className="bg-gradient-to-br from-rutube-primary/20 to-rutube-accent/10 border border-white/10 rounded-2xl p-4 shadow-lg backdrop-blur-md relative overflow-hidden">
                <div className="flex justify-between items-start mb-1">
                  <div className="text-xs text-gray-400">Баланс</div>
                  <div className="cursor-help text-gray-400 hover:text-white transition-colors">
                    <HelpCircle size={14} />
                  </div>
                </div>
                <div className="text-2xl font-bold font-display text-rutube-neon drop-shadow-[0_0_10px_rgba(102,252,241,0.5)]">
                  {user.balance} <span className="text-sm font-normal text-gray-400">BP</span>
                </div>
                <div className="text-xs text-gray-400 mt-2 flex justify-between">
                  <span>@{user.username}</span>
                </div>
              </div>
              
              {/* Tooltip */}
              <div className="absolute left-4 right-4 top-full mt-2 p-3 bg-black/90 border border-rutube-primary/30 rounded-xl text-xs text-gray-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 shadow-xl backdrop-blur-sm pointer-events-none">
                <p className="font-bold text-rutube-neon mb-1">Bonus Points (BP)</p>
                <p>Валюта обмена. 1 минута просмотра чужого видео = 1 BP. Тратьте BP, чтобы другие смотрели ваши видео.</p>
              </div>
            </div>
          )}

          <nav className="px-4 space-y-2">
            {user ? (
              <>
                <NavItem view="dashboard" icon={LayoutDashboard} label="Главная" />
                <NavItem view="watch" icon={PlayCircle} label="Заработать" />
                <NavItem view="add-video" icon={PlusCircle} label="Добавить видео" />
                <NavItem view="my-videos" icon={Video} label="Мои видео" />
                
                <div className="pt-8 mt-8 border-t border-white/5">
                   <button
                    onClick={onLogout}
                    className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={20} />
                    <span>Выйти</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="px-4 py-8 text-center text-gray-500">
                <p>Войдите, чтобы начать обмен</p>
              </div>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative scroll-smooth">
          <div className="max-w-6xl mx-auto min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};