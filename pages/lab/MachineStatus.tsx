
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Cpu, RefreshCw, AlertTriangle, CheckCircle2, Wrench, Clock, Settings2, ShieldCheck, ChevronRight } from 'lucide-react';
import { LabMachine } from '../../types';

const MachineStatus: React.FC = () => {
  const { labMachines, updateMachine, addLog } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const toggleStatus = (machine: LabMachine, status: LabMachine['status']) => {
    updateMachine({ ...machine, status });
    addLog(`Machine ${machine.name} status manually changed to ${status}`, 'Lab Tech Master');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.machines')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'प्रयोगशाला उपकरण और मशीन स्थिति' : 'Laboratory hardware status and equipment logistics'}</p>
        </div>
        <div className="px-5 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
           <RefreshCw size={18} className="text-blue-600 animate-spin" />
           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Heartbeat: Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {labMachines.map(m => (
          <div key={m.id} className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group space-y-8 relative overflow-hidden">
             <div className={`absolute top-0 right-0 w-2 h-full ${
                m.status === 'ACTIVE' ? 'bg-emerald-500' : m.status === 'FAULT' ? 'bg-red-500' : 'bg-orange-500'
             }`} />
             <div className="flex items-center justify-between">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner"><Cpu size={28}/></div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status Node</p>
                   <p className={`font-black uppercase text-xs ${
                      m.status === 'ACTIVE' ? 'text-emerald-600' : m.status === 'FAULT' ? 'text-red-600' : 'text-orange-600'
                   }`}>{m.status}</p>
                </div>
             </div>

             <div className="space-y-1">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{m.name}</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{m.id}</p>
             </div>

             <div className="space-y-4 pt-4 border-t border-slate-50">
                <div className="flex justify-between items-center text-sm">
                   <span className="text-slate-400 font-bold flex items-center gap-2"><Clock size={14}/> Last Service</span>
                   <span className="font-black text-slate-700">{m.lastService}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                   <span className="text-slate-400 font-bold flex items-center gap-2"><Settings2 size={14}/> Calibration</span>
                   <span className="font-black text-blue-600">{m.calibrationDate}</span>
                </div>
             </div>

             <div className="pt-6 flex gap-2">
                <button onClick={() => toggleStatus(m, 'ACTIVE')} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${m.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600 cursor-default' : 'bg-slate-50 text-slate-400 hover:bg-emerald-600 hover:text-white'}`}>Active</button>
                <button onClick={() => toggleStatus(m, 'FAULT')} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${m.status === 'FAULT' ? 'bg-red-50 text-red-600 cursor-default' : 'bg-slate-50 text-slate-400 hover:bg-red-600 hover:text-white'}`}>Fault</button>
                <button onClick={() => toggleStatus(m, 'MAINTENANCE')} className={`flex-1 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${m.status === 'MAINTENANCE' ? 'bg-orange-50 text-orange-600 cursor-default' : 'bg-slate-50 text-slate-400 hover:bg-orange-600 hover:text-white'}`}>Care</button>
             </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 p-10 rounded-[4rem] text-white shadow-2xl space-y-8">
         <h3 className="text-2xl font-black flex items-center gap-4"><ShieldCheck size={32} className="text-blue-400" /> Maintenance Policy</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
               <p className="text-sm font-bold text-slate-400 leading-relaxed">Machines must undergo weekly automated calibration and quarterly physically authorized service cycles. Any 'FAULT' state triggers immediate notification to the biomedical engineering node.</p>
               <button className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-900/40 hover:bg-blue-700 transition-all">Download Log Book <ChevronRight size={16}/></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center"><p className="text-3xl font-black">94%</p><p className="text-[10px] font-black uppercase text-white/40">Up-time</p></div>
               <div className="p-6 bg-white/5 rounded-3xl border border-white/10 text-center"><p className="text-3xl font-black">12</p><p className="text-[10px] font-black uppercase text-white/40">Fault Logs</p></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default MachineStatus;
