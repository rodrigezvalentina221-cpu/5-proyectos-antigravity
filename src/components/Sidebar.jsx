import React from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Clock, 
  Rocket, 
  Search, 
  Zap, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  X
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Inicio', icon: LayoutDashboard },
    { id: 'icfes', label: 'ICFES Hub', icon: Zap },
    { id: 'media', label: 'Media Técnica', icon: Briefcase },
    { id: 'social', label: 'Horas Sociales', icon: Clock },
    { id: 'escolar', label: 'Presentación', icon: Rocket },
    { id: 'radar', label: 'Radar Univ.', icon: Search },
  ];

  const handleNav = (id) => {
    setActiveTab(id);
    if (setIsMobileOpen) setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={() => setIsMobileOpen(false)}
        ></div>
      )}

      <div 
        className={`h-screen bg-slate-900 text-white transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col fixed left-0 top-0 z-50 
          ${isCollapsed ? 'w-20' : 'w-64'} 
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="p-6 flex items-center justify-between">
          {(!isCollapsed || isMobileOpen) && (
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Portal G11</h1>
          )}
          {isCollapsed && !isMobileOpen && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center font-bold text-white shadow-lg md:mx-auto">P</div>
          )}
          
          {/* Desktop Toggle */}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-slate-800 rounded-lg hidden md:block"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>

          {/* Mobile Close Button */}
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="p-1 hover:bg-slate-800 rounded-lg md:hidden"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
          {menuItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center p-3 rounded-xl transition-all duration-300 group relative stagger-${index % 3 + 1} animate-slide-in ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40 translate-x-1' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1'
              }`}
            >
              <item.icon size={22} className={activeTab === item.id ? 'animate-pulse' : ''} />
              {!isCollapsed && <span className="ml-4 font-medium">{item.label}</span>}
              {isCollapsed && (
                <div className="absolute left-20 bg-slate-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className={`flex items-center space-x-3 p-2 rounded-lg ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-bold text-xs">CA</div>
            {!isCollapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate">Camilo Andres</p>
                <p className="text-xs text-slate-500 truncate">Grado 11-A</p>
              </div>
            )}
            {!isCollapsed && <LogOut size={16} className="text-slate-500 hover:text-red-400 cursor-pointer" />}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
