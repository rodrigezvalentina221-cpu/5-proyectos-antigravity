import React, { useState } from 'react';
import { mockData } from '../data/mockData';
import { 
  Compass, 
  Map, 
  DollarSign, 
  Star, 
  Info,
  ChevronDown,
  Sparkles,
  GraduationCap
} from 'lucide-react';

const RadarUniversitario = () => {
  const [selectedUniv, setSelectedUniv] = useState(null);

  const aiRecommendation = {
    title: "Recomendación de la IA",
    text: "Basado en tu perfil técnico y tus intereses en innovación, la Universidad Nacional ofrece el mejor equilibrio entre rigor académico y costo. Sin embargo, si buscas conexiones internacionales inmediatas, Los Andes es tu opción ganadora.",
    badges: ["Top 1 Colombia", "Enfoque en Investigación"]
  };

  return (
    <div className="animate-fade-in space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
             <Compass className="text-indigo-600" /> Radar Universitario
          </h2>
          <p className="text-slate-500">Compara opciones académicas y encuentra tu futuro profesional.</p>
        </div>
        <div className="hidden md:block">
           <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center">
                   <GraduationCap size={16} className="text-slate-500" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">+12</div>
           </div>
        </div>
      </header>

      {/* AI Conclusion Section */}
      <div className="bg-indigo-600 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
         <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
            <Sparkles size={120} />
         </div>
         <div className="relative z-10">
           <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-yellow-400" size={20} />
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-200">{aiRecommendation.title}</span>
           </div>
           <h3 className="text-2xl font-bold mb-4 max-w-xl leading-tight">{aiRecommendation.text}</h3>
           <div className="flex gap-2">
             {aiRecommendation.badges.map((b, i) => (
                <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/20">{b}</span>
             ))}
           </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table View */}
        <div className="lg:col-span-2 glass rounded-3xl overflow-hidden bg-white border-slate-100">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h4 className="font-bold text-slate-800">Comparativa Global</h4>
            <div className="flex gap-2 text-xs">
               <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">Precios Bajos</span>
               <span className="flex items-center gap-1 text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded">Alta Calidad</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
                  <th className="px-6 py-4">Universidad</th>
                  <th className="px-6 py-4">Enfoque</th>
                  <th className="px-6 py-4">Precios</th>
                  <th className="px-6 py-4 text-right">Detalles</th>
                </tr>
              </thead>
              <tbody>
                {mockData.universities.map((uni, i) => (
                   <tr key={i} className="group border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                     <td className="px-6 py-4">
                        <div className="font-bold text-slate-800">{uni.name}</div>
                        <div className="text-[10px] text-slate-400 font-medium">Sede Principal</div>
                     </td>
                     <td className="px-6 py-4">
                        <span className="text-xs px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg font-bold">{uni.approach}</span>
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex text-slate-400">
                           <DollarSign size={14} className={uni.priceRange === 'Bajo' || uni.priceRange === 'Medio-Alto' || uni.priceRange === 'Alto' ? 'text-emerald-500' : ''} />
                           {uni.priceRange === 'Medio-Alto' || uni.priceRange === 'Alto' ? <DollarSign size={14} className="text-emerald-500" /> : <DollarSign size={14} />}
                           {uni.priceRange === 'Alto' ? <DollarSign size={14} className="text-emerald-500" /> : <DollarSign size={14} />}
                        </div>
                     </td>
                     <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => setSelectedUniv(uni)}
                          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                        >
                          <ChevronDown size={18} className="text-slate-400" />
                        </button>
                     </td>
                   </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Info Card */}
        <div className="space-y-6">
           {selectedUniv ? (
              <div className="bg-slate-900 text-white rounded-[2rem] p-8 shadow-xl animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <Map size={80} />
                </div>
                <h4 className="text-2xl font-black mb-6">{selectedUniv.name}</h4>
                <div className="space-y-6 relative z-10">
                   <div>
                     <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 flex items-center gap-1 italic"><Star size={10} className="text-yellow-400" /> Puntos Fuertes</p>
                     <p className="text-sm font-medium leading-relaxed">{selectedUniv.strengths}</p>
                   </div>
                   <div>
                     <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 flex items-center gap-1 italic"><Info size={10} className="text-red-400" /> Debilidades</p>
                     <p className="text-sm font-medium leading-relaxed">{selectedUniv.weaknesses}</p>
                   </div>
                   <button className="w-full py-3 bg-white text-slate-950 rounded-xl font-bold text-sm hover:bg-indigo-400 hover:text-white transition-all shadow-lg">
                      Solicitar Más Info
                   </button>
                </div>
              </div>
           ) : (
              <div className="h-full min-h-[300px] border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center text-slate-400 hover:border-indigo-200 transition-colors group">
                 <div className="p-4 bg-slate-50 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <Map size={32} />
                 </div>
                 <p className="text-sm font-medium">Selecciona una universidad para ver el análisis detallado de la IA.</p>
              </div>
           )}

           <div className="glass p-6 rounded-3xl border-slate-100">
              <h5 className="font-bold text-slate-800 text-sm mb-4">Tendencias 2026</h5>
              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-xs font-medium text-slate-600 truncate">IA en Ingeniería de Software</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                    <span className="text-xs font-medium text-slate-600 truncate">Crecimiento de Energías Verdes</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RadarUniversitario;
