import React from 'react';
import { 
  Rocket, 
  Shield, 
  Users, 
  Zap, 
  ChevronRight, 
  ArrowRight,
  Monitor
} from 'lucide-react';

const SolucionEscolar = ({ setActiveTab }) => {
  const steps = [
    { title: "Identificación", desc: "Detección del problema real en el entorno escolar.", icon: Zap },
    { title: "Prototipado", desc: "Creación de la solución mínima viable con herramientas IA.", icon: Monitor },
    { title: "Despliegue", desc: "Lanzamiento y validación con la comunidad educativa.", icon: Rocket }
  ];

  return (
    <div className="animate-fade-in -m-8 min-h-screen bg-slate-950 text-white selection:bg-cyan-500 selection:text-white pb-20">
      {/* Hero Section */}
      <section className="relative px-8 pt-24 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px]"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-cyan-400 mb-8 animate-bounce">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
            Proyecto 3: Landing Page de Presentación
          </div>
          <h1 className="text-4xl md:text-7xl font-black tracking-tight leading-tight mb-8">
            Presenta tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Visión</span> con Impacto.
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-slate-300 mb-8">
            Landing Page de Presentación: Una solución para tu colegio.
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12">
            Diseño profesional, responsive y optimizado para presentar iniciativas que transformen tu entorno educativo.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setActiveTab('media')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-slate-950 rounded-2xl font-bold hover:bg-cyan-400 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center group"
            >
              Ir a la Aplicación Real <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center justify-center">
              Ver Documentación <Zap size={18} className="ml-2 text-purple-400" />
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-8 py-24 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4">Beneficios de este proyecto</h2>
            <p className="text-slate-400">Por qué esta landing page es la mejor herramienta para tu presentación.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:border-purple-500/50 transition-all group animate-scale-up stagger-1">
              <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield size={28} className="text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Impacto Visual</h3>
              <p className="text-slate-400 leading-relaxed">
                Diseño moderno en modo oscuro que captura la atención de profesores y jurados al instante.
              </p>
            </div>
            
            <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:border-cyan-500/50 transition-all group animate-scale-up stagger-2">
              <div className="w-14 h-14 bg-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Monitor size={28} className="text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Multidispositivo</h3>
              <p className="text-slate-400 leading-relaxed">
                Totalmente responsive. Tu presentación se verá perfecta en celulares, tablets y computadoras.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:border-emerald-500/50 transition-all group animate-scale-up stagger-3">
              <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap size={28} className="text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Carga Ultra-Rápida</h3>
              <p className="text-slate-400 leading-relaxed">
                Optimización de código para que la experiencia de usuario sea fluida y sin interrupciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-black mb-4">Cómo soluciona el problema en 3 pasos</h2>
             <p className="text-slate-500">Un flujo de trabajo diseñado para el éxito académico.</p>
           </div>

           <div className="grid grid-cols-1 gap-4">
             {steps.map((step, i) => (
                <div key={i} className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/[0.07] transition-all animate-slide-in stagger-${(i%3)+1}`}>
                  <div className="text-4xl font-black text-white/10 italic">0{i+1}</div>
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <step.icon size={20} className="text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold">{step.title}</h4>
                    <p className="text-sm text-slate-400">{step.desc}</p>
                  </div>
                  <ArrowRight size={20} className="text-white/20 hidden sm:block" />
                </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-32">
        <div className="max-w-5xl mx-auto relative group">
           <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity rounded-[3rem]"></div>
           <div className="relative bg-slate-900 border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 text-center">
             <h2 className="text-3xl md:text-4xl font-black mb-6 italic tracking-tight">¿Listo para llevar tu proyecto al siguiente nivel?</h2>
             <p className="text-slate-400 mb-10 max-w-xl mx-auto">
               Haz clic abajo para navegar a la aplicación real y ver el impacto de tu solución escolar.
             </p>
             <button 
               onClick={() => setActiveTab('media')}
               className="px-10 py-5 bg-cyan-500 text-white rounded-2xl font-black hover:bg-cyan-400 transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] uppercase tracking-widest text-sm w-full sm:w-auto"
             >
                Ir a la Aplicación Real
             </button>
           </div>
        </div>
      </section>
      
      <footer className="px-8 py-12 border-t border-white/5 text-center text-slate-600 text-[10px] md:text-xs">
         &copy; 2026 Media Técnica - Landing Page de Presentación.
      </footer>
    </div>
  );
};

export default SolucionEscolar;
