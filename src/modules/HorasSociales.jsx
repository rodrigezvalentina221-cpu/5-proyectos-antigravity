import React, { useState } from 'react';
import { mockData } from '../data/mockData';
import { 
  BarChart3, 
  Calculator, 
  TrendingUp, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Target
} from 'lucide-react';

const HorasSociales = () => {
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const remaining = mockData.socialHours.target - mockData.socialHours.completed;
  
  const calculateEndDate = () => {
    if (hoursPerWeek <= 0) return "Indefinido";
    const weeksRemaining = Math.ceil(remaining / hoursPerWeek);
    const date = new Date();
    date.setDate(date.getDate() + (weeksRemaining * 7));
    return date.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="animate-fade-in space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Dashboard de Horas Sociales</h2>
        <p className="text-slate-500 mt-1">Monitorea tu progreso hacia la certificación de 80 horas obligatorias.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4 animate-scale-up stagger-1">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <Target size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Entidad Top</p>
            <h4 className="text-lg font-bold text-slate-800 truncate">{mockData.socialHours.mostFrequentEntity}</h4>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4 animate-scale-up stagger-2">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Progreso</p>
            <h4 className="text-lg font-bold text-slate-800">{Math.round((mockData.socialHours.completed / mockData.socialHours.target) * 100)}% Completado</h4>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center space-x-4 animate-scale-up stagger-3 sm:col-span-2 lg:col-span-1">
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center shrink-0">
             <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Faltantes</p>
            <h4 className="text-lg font-bold text-slate-800">{remaining} Horas</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Chart (Simulated) */}
        <div className="glass p-8 rounded-[2rem] bg-white">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">Horas Mensuales</h3>
            <span className="text-xs text-slate-400">Año 2026</span>
          </div>
          <div className="flex items-end justify-between h-48 space-x-2">
            {mockData.socialHours.monthlyProgress.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group">
                <div className="relative w-full bg-slate-50 flex items-end justify-center rounded-t-xl h-40">
                   <div 
                    className="w-full bg-emerald-500 rounded-t-lg transition-all duration-1000 group-hover:bg-emerald-400" 
                    style={{ height: `${(item.hours / 20) * 100}%` }}
                   >
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                       {item.hours}h
                     </div>
                   </div>
                </div>
                <span className="text-xs font-medium text-slate-500 mt-3">{item.month}</span>
              </div>
            ))}
            {['Jun', 'Jul', 'Ago'].map(m => (
               <div key={m} className="flex-1 flex flex-col items-center">
                <div className="relative w-full bg-slate-50 border-2 border-dashed border-slate-100 rounded-t-xl h-40"></div>
                <span className="text-xs font-medium text-slate-200 mt-3">{m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Simulator */}
        <div className="bg-emerald-600 p-8 rounded-[2rem] text-white shadow-xl shadow-emerald-200">
           <div className="flex items-center gap-4 mb-6">
             <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Calculator size={28} />
             </div>
             <div>
               <h3 className="text-xl font-bold">Simulador de Finalización</h3>
               <p className="text-emerald-100 text-sm">Proyecta tu fecha de grado.</p>
             </div>
           </div>

           <div className="space-y-6">
             <div>
                <label className="text-sm font-medium mb-3 block text-emerald-100">¿Cuántas horas vas a dedicar por semana?</label>
                <div className="flex items-center space-x-4">
                  <input 
                    type="range" 
                    min="1" 
                    max="20" 
                    value={hoursPerWeek} 
                    onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                    className="flex-1 accent-white"
                  />
                  <span className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center font-bold text-xl border border-white/20">
                    {hoursPerWeek}
                  </span>
                </div>
             </div>

             <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-sm opacity-80 uppercase tracking-wider">Fecha Estimada de Grado</span>
                 <Target size={16} className="opacity-60" />
               </div>
               <div 
                 key={hoursPerWeek}
                 className="text-3xl font-bold tracking-tight animate-fade-in"
               >
                  {calculateEndDate()}
               </div>
               <p className="text-xs mt-4 leading-relaxed opacity-70">
                 * Basado en las {remaining} horas que te quedan por cumplir. Mantén este ritmo para no retrasar tu certificación final.
               </p>
             </div>
           </div>
        </div>
      </div>

      {/* Entities & Upload */}
      <div className="glass p-8 rounded-[2rem] bg-white border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
           <h3 className="text-xl font-bold flex items-center gap-2">
             <MapPin size={20} className="text-slate-400" /> Lugares de Práctica
           </h3>
           <button className="text-sm font-bold bg-slate-100 text-slate-600 px-4 py-2 rounded-xl hover:bg-slate-200 transition-colors">
             Cargar Reporte (.CSV)
           </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockData.socialHours.entities.map((entity, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-emerald-200 group transition-all">
              <span className="text-sm font-semibold text-slate-700">{entity}</span>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
            </div>
          ))}
          <div className="flex items-center justify-center p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:text-emerald-500 hover:border-emerald-300 cursor-pointer transition-all">
             <ExternalLink size={16} className="mr-2" /> Buscar más entidades
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorasSociales;
