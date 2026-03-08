import React, { useState } from 'react';
import { mockData } from '../data/mockData';
import { 
  Trello, 
  Table as TableIcon, 
  Calendar as CalendarIcon, 
  Plus, 
  MoreHorizontal,
  Clock,
  User as UserIcon,
  CheckCircle2
} from 'lucide-react';

const MediaTecnica = () => {
  const [activeView, setActiveView] = useState('kanban');
  const [tasks, setTasks] = useState(mockData.mediaTecnica.tasks);
  const [showSuccess, setShowSuccess] = useState(false);

  const columns = ['Idea', 'En Desarrollo', 'Revisión Profesor', 'Entregado'];

  const moveTask = (taskId, newStatus) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    if (newStatus === 'Entregado') {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <div className="animate-fade-in space-y-6 relative">
      {showSuccess && (
        <div className="fixed top-24 right-8 z-50 bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl animate-bounce-in flex items-center gap-3 border border-emerald-400">
          <CheckCircle2 size={20} />
          <span className="font-bold">¡Tarea Entregada con Éxito!</span>
        </div>
      )}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Gestor de Media Técnica</h2>
          <p className="text-slate-500">Centraliza tus requerimientos, tareas y entregables de especialidad.</p>
        </div>
        <div className="flex bg-slate-200 p-1 rounded-xl w-fit">
          <button 
            onClick={() => setActiveView('kanban')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeView === 'kanban' ? 'bg-white shadow text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Trello size={16} className="inline mr-2" /> Kanban
          </button>
          <button 
            onClick={() => setActiveView('table')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeView === 'table' ? 'bg-white shadow text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <TableIcon size={16} className="inline mr-2" /> Requisitos
          </button>
        </div>
      </header>

      {activeView === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[500px]">
          {columns.map(col => (
            <div key={col} className="bg-slate-100/50 p-4 rounded-2xl flex flex-col">
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{col}</h3>
                <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">
                  {tasks.filter(t => t.status === col).length}
                </span>
              </div>
              
              <div className="space-y-4 flex-1">
                {tasks.filter(t => t.status === col).map(task => (
                  <div 
                    key={task.id} 
                    className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all cursor-grab active:cursor-grabbing group"
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-slate-800 text-sm leading-tight">{task.title}</h4>
                      <MoreHorizontal size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex items-center mt-4 space-x-3">
                      <div className="flex items-center text-[10px] text-slate-500">
                        <UserIcon size={12} className="mr-1" /> {task.assignee}
                      </div>
                    </div>
                    {col !== 'Entregado' && (
                        <div className="mt-3 pt-3 border-t border-slate-50 flex gap-1 overflow-x-auto no-scrollbar">
                           {columns.filter(c => c !== col).map(targetCol => (
                             <button
                               key={targetCol}
                               onClick={() => moveTask(task.id, targetCol)}
                               className="text-[10px] bg-slate-50 hover:bg-slate-100 text-slate-500 px-2 py-1 rounded border border-slate-100 whitespace-nowrap"
                             >
                               Mover a {targetCol}
                             </button>
                           ))}
                        </div>
                    )}
                  </div>
                ))}
                <button className="w-full py-2 border-2 border-dashed border-slate-300 rounded-xl text-slate-400 hover:text-slate-600 hover:border-slate-400 transition-all flex items-center justify-center text-sm font-medium">
                  <Plus size={16} className="mr-1" /> Añadir tarjeta
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden border-slate-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Requisito</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Estado</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase text-center">Fecha Límite</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Acción</th>
              </tr>
            </thead>
            <tbody>
              {mockData.mediaTecnica.requirements.map((req) => (
                <tr key={req.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-slate-800">{req.name}</div>
                    <div className="text-xs text-slate-400">ID: MET-00{req.id}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      req.status === 'Completado' ? 'bg-emerald-100 text-emerald-800' :
                      req.status === 'En Proceso' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center text-sm text-slate-600">
                      <CalendarIcon size={14} className="mr-2 text-slate-400" /> {req.deadline}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">Editar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-4 bg-slate-50 flex items-center justify-between">
            <p className="text-xs text-slate-500">Mostrando {mockData.mediaTecnica.requirements.length} requisitos clave</p>
            <button className="flex items-center text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100">
              <Plus size={14} className="mr-1" /> Nuevo requisito
            </button>
          </div>
        </div>
      )}

      {/* Mini Calendar View Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass rounded-2xl p-6 bg-blue-50/20 border-l-4 border-blue-600">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon size={18} className="text-blue-600" /> Próximas Entregas
            </h4>
            <span className="text-xs font-medium text-slate-400">Calendario Mar/Abr</span>
          </div>
          <div className="space-y-3">
             {[
               { date: '20 Mar', title: 'Documentación Final', urgency: 'high' },
               { date: '10 Abr', title: 'Modelo de Datos', urgency: 'medium' }
             ].map((item, i) => (
               <div key={i} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100">
                 <div className="flex items-center gap-3">
                   <div className={`w-10 h-10 rounded-lg flex flex-col items-center justify-center font-bold text-[10px] border shadow-sm ${item.urgency === 'high' ? 'bg-red-50 border-red-100 text-red-600' : 'bg-blue-50 border-blue-100 text-blue-600'}`}>
                     <span>{item.date.split(' ')[1]}</span>
                     <span className="text-base leading-none">{item.date.split(' ')[0]}</span>
                   </div>
                   <span className="font-medium text-slate-700">{item.title}</span>
                 </div>
                 <CheckCircle2 size={16} className="text-slate-200" />
               </div>
             ))}
          </div>
        </div>
        <div className="glass rounded-2xl p-6 bg-slate-900 text-white border-none shadow-2xl">
          <h4 className="font-bold text-indigo-400 mb-2">Tip Media Técnica PRO</h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            "No dejes los diagramas UML para el final. El Profe Jose siempre valora una arquitectura bien documentada antes que el código."
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs text-indigo-300 bg-indigo-500/10 p-2 rounded-lg border border-indigo-500/20">
             <Clock size={14} /> 2 semanas para la primera entrega
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaTecnica;
