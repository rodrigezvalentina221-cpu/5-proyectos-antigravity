import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardHome from './modules/DashboardHome';
import MediaTecnica from './modules/MediaTecnica';
import HorasSociales from './modules/HorasSociales';
import SolucionEscolar from './modules/SolucionEscolar';
import RadarUniversitario from './modules/RadarUniversitario';
import PlanificadorICFES from './modules/PlanificadorICFES';
import { Menu } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardHome setActiveTab={setActiveTab} />;
      case 'media': return <MediaTecnica setActiveTab={setActiveTab} />;
      case 'social': return <HorasSociales setActiveTab={setActiveTab} />;
      case 'escolar': return <SolucionEscolar setActiveTab={setActiveTab} />;
      case 'radar': return <RadarUniversitario setActiveTab={setActiveTab} />;
      case 'icfes': return <PlanificadorICFES setActiveTab={setActiveTab} />;
      default: return <DashboardHome setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 transition-colors duration-500">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <main 
        className={`flex-1 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isCollapsed ? 'md:ml-20' : 'md:ml-64'} ml-0`}
      >
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-30">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">Portal G11</h1>
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </div>

        <div className="max-w-6xl mx-auto p-4 md:p-8">
          <div className="animate-fade-in">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
