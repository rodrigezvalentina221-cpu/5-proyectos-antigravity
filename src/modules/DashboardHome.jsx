import React from 'react';
import { mockData } from '../data/mockData';
import { Clock, CheckCircle, AlertTriangle, ArrowRight, Rocket, Search } from 'lucide-react';

const DashboardHome = ({ setActiveTab }) => {
  return (
    <div className="animate-fade-in space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">¡Hola, {mockData.studentName}! 👋</h2>
        <p className="text-slate-500 mt-2">Bienvenido a tu portal de Grado 11. Aquí tienes un resumen de tu progreso.</p>
      </header>

      {/* SECTION: MIS 5 PROYECTOS (Priority Panel) */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-6 w-1.5 bg-blue-600 rounded-full"></div>
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Panel de Proyectos</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Project 1 */}
          <div className="bg-blue-600 p-8 rounded-[3rem] shadow-xl hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between h-64 group" onClick={() => setActiveTab('media')}>
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-blue-200 uppercase opacity-70">Proyecto 1</span>
              <CheckCircle size={40} className="text-white opacity-20 mt-4" />
            </div>
            <p className="text-white text-xl font-black italic uppercase leading-none">Media Técnica</p>
          </div>

          {/* Project 2 */}
          <div className="bg-emerald-600 p-8 rounded-[3rem] shadow-xl hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between h-64 group" onClick={() => setActiveTab('social')}>
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-emerald-200 uppercase opacity-70">Proyecto 2</span>
              <Clock size={40} className="text-white opacity-20 mt-4" />
            </div>
            <p className="text-white text-xl font-black italic uppercase leading-none">Horas Sociales</p>
          </div>

          {/* Project 3 */}
          <div className="bg-purple-600 p-8 rounded-[3rem] shadow-xl hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between h-64 group" onClick={() => setActiveTab('escolar')}>
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-purple-200 uppercase opacity-70">Proyecto 3</span>
              <Rocket size={40} className="text-white opacity-20 mt-4" />
            </div>
            <p className="text-white text-xl font-black italic uppercase leading-tight">Landing Page de Presentación</p>
          </div>

          {/* Project 4 */}
          <div className="bg-slate-800 p-8 rounded-[3rem] shadow-xl hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between h-64 group" onClick={() => setActiveTab('radar')}>
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase opacity-70">Proyecto 4</span>
              <Search size={40} className="text-white opacity-20 mt-4" />
            </div>
            <p className="text-white text-xl font-black italic uppercase leading-none">Radar Univ.</p>
          </div>

          {/* Project 5 */}
          <div className="bg-orange-600 p-8 rounded-[3rem] shadow-xl hover:scale-[1.02] transition-all cursor-pointer flex flex-col justify-between h-64 group" onClick={() => setActiveTab('icfes')}>
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-orange-200 uppercase opacity-70">Proyecto 5</span>
              <AlertTriangle size={40} className="text-white opacity-20 mt-4" />
            </div>
            <p className="text-white text-xl font-black italic uppercase leading-none">Planificación ICFES</p>
          </div>
        </div>
      </div>

      {/* SECTION: RAPID STATS (Progreso) */}
      <div className="space-y-4 pt-8">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Estado de Progreso</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Social Hours Stat */}
          <div className="glass p-6 rounded-3xl border-b-4 border-emerald-500 bg-emerald-50/10 cursor-pointer hover:bg-emerald-50/20 transition-all" onClick={() => setActiveTab('social')}>
            <div className="flex justify-between items-start">
              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest opacity-70">Horas Sociales</p>
              <Clock size={18} className="text-emerald-500" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mt-2">{mockData.socialHours.completed}h <span className="text-sm text-slate-400 font-medium">/ 80</span></h3>
          </div>

          {/* Media Técnica Stat */}
          <div className="glass p-6 rounded-3xl border-b-4 border-blue-500 bg-blue-50/10 cursor-pointer hover:bg-blue-50/20 transition-all" onClick={() => setActiveTab('media')}>
            <div className="flex justify-between items-start">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest opacity-70">Tareas Técnicas</p>
              <CheckCircle size={18} className="text-blue-500" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mt-2">75% <span className="text-sm text-slate-400 font-medium">Progreso</span></h3>
          </div>

          {/* ICFES Stat */}
          <div className="glass p-6 rounded-3xl border-b-4 border-orange-500 bg-orange-50/10 cursor-pointer hover:bg-orange-50/20 transition-all" onClick={() => setActiveTab('icfes')}>
            <div className="flex justify-between items-start">
              <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest opacity-70">Días ICFES</p>
              <AlertTriangle size={18} className="text-orange-500" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mt-2">Día 4 <span className="text-sm text-slate-400 font-medium">del Plan</span></h3>
          </div>
        </div>
      </div>
      
      {/* Featured Insight */}
      <div className="glass p-8 rounded-3xl overflow-hidden relative">
        <div className="relative z-10 w-full md:w-2/3">
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Tu meta está cerca</h3>
          <p className="text-slate-600 mt-2 leading-relaxed">
            Mantén el ritmo, Camilo. Según tu ritmo actual, completarás tus horas sociales en la segunda semana de Mayo. ¡No bajes la guardia con la media técnica!
          </p>
          <button className="mt-6 px-6 py-2.5 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-slate-300">
            Continuar trabajando
          </button>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-indigo-500/10 to-transparent hidden md:block"></div>
      </div>
    </div>
  );
};

export default DashboardHome;
