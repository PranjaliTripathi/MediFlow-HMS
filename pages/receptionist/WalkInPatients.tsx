
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { UserPlus, Zap, Clock, Stethoscope, ChevronRight, CheckCircle2, Ticket, Smartphone } from 'lucide-react';
import { Token } from '../../types';

const WalkInPatients: React.FC = () => {
  const { doctors, addToken, addLog, departments } = useData();
  const { lang, t } = useLanguage();
  const [success, setSuccess] = useState<string | null>(null);

  const isHindi = lang === 'hi';

  const handleQuickReg = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const doc = doctors.find(d => d.id === fd.get('docId'));
    
    const token: Token = {
      id: `TK-${Date.now().toString().slice(-4)}`,
      patientId: `W-${Date.now().toString().slice(-4)}`,
      patientName: fd.get('name') as string,
      doctorId: fd.get('docId') as string,
      doctorName: doc?.name || 'Assigned Doctor',
      status: 'WAITING',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'WALK-IN'
    };

    addToken(token);
    addLog(`Walk-in patient ${token.patientName} registered. Token: ${token.id}`, 'Front Desk Quick Node');
    setSuccess(token.id);
    setTimeout(() => setSuccess(null), 5000);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-emerald-600 p-12 rounded-[4rem] text-white flex items-center gap-10 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl" />
         <div className="w-24 h-24 bg-white/20 rounded-[2.5rem] flex items-center justify-center backdrop-blur-md animate-pulse shrink-0"><Zap size={56} className="text-white" /></div>
         <div>
            <h1 className="text-4xl font-black tracking-tight">{isHindi ? 'वॉक-इन मरीज (त्वरित)' : 'Walk-In Patient Node'}</h1>
            <p className="text-emerald-100 font-bold mt-1 uppercase tracking-[0.2em] text-xs">Rapid Registration & Token Dispatch</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl space-y-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><UserPlus className="text-emerald-600"/> Quick Intake</h3>
            <form onSubmit={handleQuickReg} className="space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patient Full Name</label>
                  <input name="name" required placeholder="John Doe" className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-2xl font-black outline-none transition-all shadow-inner" />
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Link</label>
                    <input name="phone" required placeholder="000-000-0000" className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none shadow-inner" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinic Node</label>
                    <select name="docId" required className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none shadow-inner cursor-pointer appearance-none">
                       {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.department})</option>)}
                    </select>
                  </div>
               </div>
               <button type="submit" className="w-full py-6 bg-emerald-600 text-white rounded-3xl font-black text-xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                  <Ticket size={24} /> {isHindi ? 'टोकन जारी करें' : 'Generate Token Node'}
               </button>
            </form>
         </div>

         <div className="space-y-10">
            {success ? (
               <div className="p-12 bg-white rounded-[3.5rem] border-4 border-emerald-500 shadow-2xl text-center space-y-8 animate-in zoom-in-95">
                  <div className="w-24 h-24 bg-emerald-50 text-emerald-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-xl"><CheckCircle2 size={56}/></div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-2">Authenticated Token</p>
                    <h2 className="text-7xl font-black text-slate-900">#{success.slice(-3)}</h2>
                  </div>
                  <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest">Print Digital Slip</button>
               </div>
            ) : (
               <div className="bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl space-y-10">
                  <h3 className="text-xl font-black flex items-center gap-3"><Smartphone className="text-emerald-400" /> Operational Efficiency</h3>
                  <div className="space-y-6">
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-4">
                       <p className="text-sm font-bold opacity-60 leading-relaxed">Rapid registration skips EMR deep-indexing for immediate clinical relief. Data is synchronized with physicians for the current session only.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-6 bg-white/5 rounded-3xl text-center"><p className="text-3xl font-black">2.4m</p><p className="text-[10px] font-black text-white/40 uppercase">Avg Intake Time</p></div>
                       <div className="p-6 bg-white/5 rounded-3xl text-center"><p className="text-3xl font-black">15</p><p className="text-[10px] font-black text-white/40 uppercase">Today's Walk-ins</p></div>
                    </div>
                  </div>
               </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default WalkInPatients;
