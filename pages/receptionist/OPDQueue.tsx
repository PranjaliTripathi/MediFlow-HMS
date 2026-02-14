
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added CheckCircle to imports
import { List, Volume2, User, Clock, ChevronRight, X, SkipForward, Play, RefreshCcw, CheckCircle } from 'lucide-react';
import { Token } from '../../types';

const OPDQueue: React.FC = () => {
  const { tokens, updateToken, addLog } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const handleAction = (tk: Token, status: Token['status']) => {
    updateToken({ ...tk, status });
    addLog(`Token ${tk.id} status changed to ${status}`, 'Token Control Node');
  };

  const currentCalled = tokens.filter(t => t.status === 'CALLED');
  const waitingList = tokens.filter(t => t.status === 'WAITING');

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.queue')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'डॉक्टर वार टोकन प्रबंधन और लाइव कतार' : 'Physician-wise token management and live patient flow'}</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:text-blue-600 transition-all"><RefreshCcw size={16}/> Reset Queue</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 space-y-10">
            <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-8">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 border-b border-slate-50 pb-6"><Volume2 className="text-blue-600" /> {isHindi ? 'वर्तमान में बुलाए गए' : 'Active Announcements'}</h3>
               <div className="space-y-6">
                  {currentCalled.map(tk => (
                     <div key={tk.id} className="p-8 bg-blue-600 rounded-[2.5rem] text-white flex items-center justify-between shadow-2xl shadow-blue-200 animate-pulse">
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl font-black">#{tk.id.slice(-2)}</div>
                           <div>
                              <h4 className="text-2xl font-black">{tk.patientName}</h4>
                              <p className="text-blue-100 font-bold opacity-80 uppercase tracking-widest text-[10px]">Calling to Dr. {tk.doctorName}</p>
                           </div>
                        </div>
                        <div className="flex gap-2">
                           <button onClick={() => handleAction(tk, 'CHECKED')} className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><CheckCircle size={24}/></button>
                           <button onClick={() => handleAction(tk, 'SKIPPED')} className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><X size={24}/></button>
                        </div>
                     </div>
                  ))}
                  {currentCalled.length === 0 && <p className="py-10 text-center text-slate-300 font-black uppercase tracking-widest italic">No active tokens being called</p>}
               </div>
            </div>

            <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-8">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 border-b border-slate-50 pb-6"><List className="text-indigo-600" /> {isHindi ? 'प्रतीक्षा सूची' : 'Waiting Node Buffer'}</h3>
               <div className="space-y-4">
                  {waitingList.map(tk => (
                     <div key={tk.id} className="p-6 bg-slate-50 rounded-3xl flex items-center justify-between group hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-indigo-100">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-indigo-600 shadow-sm">#{tk.id.slice(-2)}</div>
                           <div><p className="font-black text-slate-900">{tk.patientName}</p><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dr. {tk.doctorName}</p></div>
                        </div>
                        <div className="flex items-center gap-3">
                           <span className="text-[10px] font-black text-slate-300 uppercase tracking-tighter flex items-center gap-1"><Clock size={12}/> {tk.time}</span>
                           <button onClick={() => handleAction(tk, 'CALLED')} className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"><Play size={18}/></button>
                           <button onClick={() => handleAction(tk, 'SKIPPED')} className="p-3 bg-slate-100 text-slate-400 rounded-2xl hover:text-red-500 transition-all"><SkipForward size={18}/></button>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-10">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8">
               <h3 className="text-xl font-black">Queue Intelligence</h3>
               <div className="space-y-6">
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                     <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center font-black text-2xl">18</div>
                     <div><p className="text-[10px] font-black uppercase text-white/40 mb-1">Avg Wait Time</p><p className="text-xl font-black">Minutes</p></div>
                  </div>
                  <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                     <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center font-black text-2xl">{waitingList.length}</div>
                     <div><p className="text-[10px] font-black uppercase text-white/40 mb-1">Total Waiting</p><p className="text-xl font-black">In Queue</p></div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default OPDQueue;
