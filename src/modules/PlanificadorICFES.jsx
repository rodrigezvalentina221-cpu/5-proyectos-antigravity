import React, { useState } from 'react';
import { mockData } from '../data/mockData';
import { 
  Zap, 
  Play, 
  FileText, 
  Flame, 
  Brain, 
  Dumbbell,
  CheckCircle,
  Timer as Clock,
  ChevronRight
} from 'lucide-react';

const PlanificadorICFES = () => {
  const [completedDays, setCompletedDays] = useState([1, 2, 3]);

  const resources = [
    { title: "Técnica Pomodoro para Estudio", type: "Video", duration: "12 min", icon: Play },
    { title: "Resumen Lectura Crítica 2026", type: "PDF", duration: "15 pág", icon: FileText },
    { title: "Fórmulas de Física Imprescindibles", type: "Flashcards", duration: "50 items", icon: Brain }
  ];

  return (
    <div className="animate-fade-in space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 italic tracking-tighter flex items-center gap-3">
             <div className="p-2 bg-orange-500 text-white rounded-xl skew-x-[-10deg]">
                <Flame size={28} />
             </div>
             ICFES TRAINING PRO
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Maximum academic performance</p>
        </div>
        <div className="bg-slate-900 px-6 py-4 rounded-3xl text-white flex items-center gap-6 shadow-xl shadow-orange-100 italic">
           <div className="text-center">
              <div className="text-2xl font-black text-orange-400">Día 04</div>
              <div className="text-[10px] uppercase font-bold text-slate-500">Current Phase</div>
           </div>
           <div className="w-[1px] h-10 bg-slate-800"></div>
           <div>
              <div className="text-sm font-bold">Sociales y Ciudadana</div>
              <div className="text-[10px] text-orange-500 font-bold uppercase tracking-tighter cursor-pointer hover:underline">Ver Tareas &rarr;</div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main 10-Day Plan */}
        <div className="lg:col-span-2 space-y-4">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-black italic text-slate-800">PLAN DE 10 DÍAS</h3>
              <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">STAY FOCUSED</span>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
             {mockData.icfesPlan.map((day, index) => (
               <div 
                key={day.day} 
                className={`group flex items-center gap-4 md:gap-6 p-4 md:p-5 rounded-[1.5rem] border-2 transition-all animate-slide-in stagger-${(index % 3) + 1} ${
                  day.day === 4 ? 'bg-orange-500 border-orange-400 text-white shadow-xl shadow-orange-200 ring-4 ring-orange-500/20' :
                  completedDays.includes(day.day) ? 'bg-white border-slate-100 opacity-60' :
                  'bg-white border-slate-100 hover:border-orange-200 hover:shadow-lg'
                }`}
               >
                 <div className={`w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl flex flex-col items-center justify-center font-black ${
                    day.day === 4 ? 'bg-white text-orange-500' :
                    completedDays.includes(day.day) ? 'bg-emerald-100 text-emerald-600' :
                    'bg-slate-100 text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-400'
                 }`}>
                    <span className="text-[8px] md:text-[10px] leading-tight opacity-50 italic">DíA</span>
                    <span className="text-lg md:text-xl leading-none">0{day.day}</span>
                 </div>
                 
                 <div className="flex-1">
                    <h4 className="font-bold text-lg italic tracking-tight">{day.task}</h4>
                    <p className={`text-xs font-medium uppercase tracking-widest ${day.day === 4 ? 'text-orange-100' : 'text-slate-400'}`}>Enfoque: {day.focus}</p>
                 </div>

                 {completedDays.includes(day.day) ? (
                    <CheckCircle className="text-emerald-500" size={24} />
                 ) : day.day === 4 ? (
                    <div className="animate-ping w-3 h-3 bg-white rounded-full"></div>
                 ) : (
                    <button className="p-2 border border-slate-200 rounded-xl text-slate-300 hover:text-orange-500 hover:border-orange-200 transition-colors">
                       <Play size={20} />
                    </button>
                 )}
               </div>
             ))}
           </div>
        </div>

        {/* Resources & Technique */}
        <div className="space-y-8">
           <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                 <Brain size={100} className="text-orange-500" />
              </div>
              <h4 className="text-2xl font-black italic mb-6">RECURSOS IA</h4>
              <div className="space-y-6 relative z-10">
                 {resources.map((res, i) => (
                    <div key={i} className="flex items-center gap-4 group cursor-pointer">
                       <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-all">
                          <res.icon size={20} />
                       </div>
                       <div>
                          <p className="text-xs font-bold italic group-hover:text-orange-400">{res.title}</p>
                          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tabular-nums">
                             <span className="bg-white/5 px-2 py-0.5 rounded italic">{res.type}</span>
                             <span>&bull;</span>
                             <span>{res.duration}</span>
                          </div>
                       </div>
                    </div>
                 ))}
                 <button className="w-full py-4 mt-4 bg-orange-600 italic font-black text-sm rounded-2xl hover:bg-orange-500 hover:scale-105 transition-all shadow-xl shadow-orange-950/20 uppercase tracking-wider">
                    Generar Nuevo Pack
                 </button>
              </div>
           </div>

           <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                 <Dumbbell className="text-orange-500" />
                 <h4 className="font-bold italic text-slate-800">PATRONES DE ÉXITO</h4>
              </div>
              <div className="space-y-4">
                 <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-orange-500">
                    <p className="text-xs font-black italic text-slate-400 uppercase tracking-widest mb-1">Técnica Recomendada</p>
                    <p className="text-sm font-bold text-slate-700">Pomodoro 50/10 para Ciencias Naturales</p>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-slate-900">
                    <p className="text-xs font-black italic text-slate-400 uppercase tracking-widest mb-1">Manejo de Ansiedad</p>
                    <p className="text-sm font-bold text-slate-700">Cardio Ligero antes de Lectura Crítica</p>
                 </div>
              </div>
              <div className="mt-8 flex items-center justify-between p-4 bg-orange-50 rounded-2xl border border-orange-100">
                 <div className="flex items-center gap-3">
                    <Clock size={20} className="text-orange-500" />
                    <div>
                       <p className="text-[10px] font-black text-orange-600 uppercase italic">Next Session In</p>
                       <p className="text-lg font-black text-slate-800 tabular-nums">02:45:12</p>
                    </div>
                 </div>
                 <ChevronRight className="text-orange-300" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PlanificadorICFES;
