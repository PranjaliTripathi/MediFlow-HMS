
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added ShieldCheck to imports
import { ShieldAlert, Zap, Clock, User, ArrowRight, Bell, AlertTriangle, ShieldCheck } from 'lucide-react';
import { LabReport } from '../../types';

const EmergencyTests: React.FC = () => {
  const { labReports, updateLabReport, addLog, addNotification } = useData();
  const { t, lang } = useLanguage();
  const isHindi = lang === 'hi';

  const emergency = labReports.filter(l => l.priority === 'CRITICAL' || l.priority === 'STAT');

  const handleFastTrack = (report: LabReport) => {
    updateLabReport({ ...report, status: 'PROCESSING' });
    addLog(`Emergency test ${report.id} fast-tracked`, 'Lab Emergency Hub');
    addNotification({
       id: `EN-${Date.now()}`,
       userId: report.patientId,
       title: isHindi ? 'इमरजेंसी टेस्ट सक्रिय' : 'Emergency Test Active',
       message: `${report.name} ${isHindi ? 'को उच्च प्राथमिकता पर प्रोसेस किया जा रहा है।' : 'is being processed on high priority.'}`,
       date: new Date().toISOString().split('T')[0],
       read: false,
       type: 'EMERGENCY'
    });
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-red-600 p-10 rounded-[3.5rem] text-white flex items-center gap-8 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
         <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center backdrop-blur-md animate-pulse"><ShieldAlert size={48} className="text-white" /></div>
         <div>
            <h1 className="text-4xl font-black tracking-tight">{t('lab.nav.emergency')}</h1>
            <p className="text-red-100 font-bold mt-1 uppercase tracking-[0.2em] text-xs">High-Priority Diagnostic Override Hub</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {emergency.map(r => (
          <div key={r.id} className="bg-white p-10 rounded-[3rem] border-2 border-red-50 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all relative group overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5 text-red-600 pointer-events-none group-hover:scale-150 transition-transform duration-700"><Zap size={120} /></div>
             <div className="space-y-8">
                <div className="flex justify-between items-start">
                   <div className="space-y-1">
                      <span className="px-3 py-1 bg-red-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest animate-pulse">{r.priority} NODE</span>
                      <h3 className="text-3xl font-black text-slate-900 leading-tight">{r.name}</h3>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase">Wait Time</p>
                      <p className="text-lg font-black text-red-600">08 Mins</p>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-[2rem]">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><User size={12}/> Patient</p>
                      <p className="font-black text-slate-800 truncate">{r.patientName}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1"><Clock size={12}/> Requested</p>
                      <p className="font-black text-slate-800">{r.date}</p>
                   </div>
                </div>
             </div>
             <div className="mt-10 flex gap-3">
                <button onClick={() => handleFastTrack(r)} className="flex-1 py-5 bg-red-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-red-100 hover:bg-red-700 transition-all flex items-center justify-center gap-3">Fast Track Node <Zap size={18}/></button>
                <button className="p-5 bg-slate-900 text-white rounded-2xl hover:bg-black transition-all shadow-lg active:scale-95"><Bell size={24}/></button>
             </div>
          </div>
        ))}
        {emergency.length === 0 && <div className="col-span-full py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em] flex flex-col items-center gap-6"><ShieldCheck size={64}/><p>Priority Queue Empty</p></div>}
      </div>

      <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-100 flex items-start gap-8">
         <div className="p-5 bg-white rounded-2xl shadow-sm text-amber-600 shrink-0"><AlertTriangle size={40} /></div>
         <div className="space-y-2">
            <h4 className="text-xl font-black text-amber-900">Emergency Protocol</h4>
            <p className="text-sm font-bold text-amber-800 leading-relaxed max-w-4xl">
               STAT tests require Turnaround Time (TAT) of less than 30 minutes. Mark critical findings immediately via the "Fast Track" node to alert the primary physician.
            </p>
         </div>
      </div>
    </div>
  );
};

export default EmergencyTests;
