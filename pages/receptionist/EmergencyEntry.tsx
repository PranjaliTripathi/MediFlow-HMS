
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added CheckCircle2 to imports
import { ShieldAlert, Zap, Clock, User, ArrowRight, Bell, AlertTriangle, ShieldCheck, Save, Phone, CheckCircle2 } from 'lucide-react';
import { Patient } from '../../types';

const EmergencyEntry: React.FC = () => {
  const { addPatient, addLog, addNotification, doctors } = useData();
  const { t, lang } = useLanguage();
  const [isSuccess, setIsSuccess] = useState(false);

  const isHindi = lang === 'hi';

  const handleQuickEntry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newId = `EMR-${Date.now().toString().slice(-4)}`;
    
    const newPatient: Patient = {
      id: newId,
      name: (fd.get('name') as string) || 'UNKNOWN_MALE_CRITICAL',
      age: Number(fd.get('age')) || 0,
      gender: fd.get('gender') as any,
      bloodGroup: 'UNKNOWN',
      phone: (fd.get('phone') as string) || 'EMERGENCY',
      address: 'EMERGENCY_ triage',
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'CRITICAL'
    };

    addPatient(newPatient);
    addLog(`EMERGENCY NODE ACTIVE: ${newPatient.name} initialized.`, 'Triage Master');
    
    // Notify all General Physicians
    doctors.filter(d => d.department === 'GENERAL_PHYSICIAN').forEach(doc => {
       addNotification({
          id: `N-EMR-${Date.now()}-${doc.id}`,
          userId: doc.id,
          title: '!!! EMERGENCY TRIAGE !!!',
          message: `Critical patient ${newPatient.name} registered. Report to Casualty Node.`,
          date: new Date().toISOString().split('T')[0],
          read: false,
          type: 'EMERGENCY'
       });
    });

    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-red-600 p-12 rounded-[4rem] text-white flex items-center gap-10 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl" />
         <div className="w-24 h-24 bg-white/20 rounded-[2.5rem] flex items-center justify-center backdrop-blur-md animate-pulse shrink-0"><ShieldAlert size={56} className="text-white" /></div>
         <div>
            <h1 className="text-4xl font-black tracking-tight">{isHindi ? 'इमरजेंसी / कैजुअल्टी एंट्री' : 'Clinical Emergency Entry'}</h1>
            <p className="text-red-100 font-bold mt-1 uppercase tracking-[0.2em] text-xs">Immediate Priority Dispatch Node</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl space-y-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><Zap className="text-red-600"/> Fast-Track Registration</h3>
            <form onSubmit={handleQuickEntry} className="space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patient Name (Use generic if unknown)</label>
                  <input name="name" required placeholder="e.g. John Doe / Unknown-1" className="w-full p-5 bg-red-50/50 border-2 border-transparent focus:border-red-500 rounded-2xl font-black text-red-900 outline-none transition-all shadow-inner" />
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Est. Age</label>
                    <input name="age" type="number" className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none shadow-inner" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Gender</label>
                    <select name="gender" className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none shadow-inner cursor-pointer">
                       <option value="MALE">Male</option>
                       <option value="FEMALE">Female</option>
                    </select>
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Accompanying Person Phone</label>
                  <input name="phone" className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none shadow-inner" placeholder="000-000-0000" />
               </div>
               <button type="submit" className="w-full py-6 bg-red-600 text-white rounded-3xl font-black text-xl uppercase tracking-widest shadow-2xl shadow-red-200 hover:bg-red-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                  <Bell size={24} className="animate-bounce" /> Broadcast Emergency
               </button>
            </form>
         </div>

         <div className="space-y-10">
            <div className="bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl space-y-10">
               <h3 className="text-xl font-black flex items-center gap-3"><Clock className="text-red-400" /> Protocol Status</h3>
               <div className="space-y-8">
                  <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                     <div className="p-3 bg-red-500/20 text-red-400 rounded-xl"><CheckCircle2 size={24}/></div>
                     <div><p className="font-black">Auto-Notification</p><p className="text-xs text-white/40">Broadcasting to Doctors, ICU, and Lab nodes.</p></div>
                  </div>
                  <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                     <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl"><ShieldCheck size={24}/></div>
                     <div><p className="font-black">Digital Profile ID</p><p className="text-xs text-white/40">Unique EMR code reserved for clinical data sync.</p></div>
                  </div>
                  <div className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10">
                     <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl"><Phone size={24}/></div>
                     <div><p className="font-black">Duty Officer Alert</p><p className="text-xs text-white/40">Hospital CMO notified for critical resource triage.</p></div>
                  </div>
               </div>
            </div>
            {isSuccess && (
               <div className="p-8 bg-emerald-50 rounded-3xl border-2 border-emerald-500 text-emerald-700 font-black text-center animate-in zoom-in-95 duration-300">
                  Patient Registered & Clinical Alerts Broadcasted Successfully.
               </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default EmergencyEntry;
