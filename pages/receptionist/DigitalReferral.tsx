
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { ArrowRightLeft, User, Stethoscope, Layers, FileText, ChevronRight, CheckCircle2, Search, ArrowRight, ClipboardList } from 'lucide-react';
import { Referral } from '../../types';

const DigitalReferral: React.FC = () => {
  const { doctors, patients, departments, referrals, addReferral, addLog, addNotification } = useData();
  const { lang, t } = useLanguage();
  const [success, setSuccess] = useState(false);

  const isHindi = lang === 'hi';

  const handleReferral = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const toDoc = doctors.find(d => d.id === fd.get('toDocId'));
    const fromDoc = doctors.find(d => d.id === fd.get('fromDocId'));
    const patient = patients.find(p => p.id === fd.get('patId'));

    const newRef: Referral = {
      id: `REF-${Date.now().toString().slice(-4)}`,
      patientId: fd.get('patId') as string,
      fromDoctorId: fd.get('fromDocId') as string,
      toDoctorId: fd.get('toDocId') as string,
      fromDept: fromDoc?.department || 'GENERAL_PHYSICIAN',
      toDept: toDoc?.department || 'GENERAL_PHYSICIAN',
      reason: fd.get('reason') as string,
      date: new Date().toISOString().split('T')[0],
      status: 'PENDING'
    };

    addReferral(newRef);
    addLog(`Internal Referral generated for ${patient?.name} to Dr. ${toDoc?.name}`, 'Front Desk Transfer Node');
    
    // Notify target doctor
    addNotification({
       id: `N-REF-${Date.now()}`,
       userId: newRef.toDoctorId,
       title: 'New Patient Referral',
       message: `Patient ${patient?.name} referred from ${fromDoc?.name} for ${newRef.reason}`,
       date: newRef.date,
       read: false,
       type: 'INFO'
    });

    setSuccess(true);
    setTimeout(() => setSuccess(false), 5000);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.referral')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'आंतरिक विभाग और डॉक्टर ट्रांसफर' : 'Intra-hospital clinical referrals and department transfers'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl space-y-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><ArrowRightLeft className="text-blue-600"/> Transfer Authorization</h3>
            <form onSubmit={handleReferral} className="space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patient Subject</label>
                  <select name="patId" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                     {(patients || []).map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                  </select>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">From Physician</label>
                    <select name="fromDocId" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                       {(doctors || []).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">To Specialty Node</label>
                    <select name="toDocId" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                       {(doctors || []).map(d => <option key={d.id} value={d.id}>{d.name} ({d.department})</option>)}
                    </select>
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Referral Justification</label>
                  <textarea name="reason" required placeholder="Describe clinical need for transfer..." className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none h-24 resize-none shadow-inner" />
               </div>
               <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                  <CheckCircle2 size={24} /> Initialize Transfer
               </button>
            </form>
         </div>

         <div className="space-y-10">
            {success ? (
               <div className="p-12 bg-emerald-50 rounded-[3.5rem] border border-emerald-100 shadow-sm text-center space-y-4 animate-in zoom-in-95">
                  <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg"><CheckCircle2 size={32}/></div>
                  <h3 className="text-2xl font-black text-emerald-900">Transfer Synchronized</h3>
                  <p className="text-sm font-bold text-emerald-600">Specialist node notified. EMR access granted to target physician.</p>
               </div>
            ) : null}

            <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-8">
               <h3 className="text-xl font-black flex items-center gap-3 border-b border-white/10 pb-6"><ClipboardList className="text-blue-400" /> Recent Referral History</h3>
               <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                  {(referrals || []).map(ref => (
                     <div key={ref.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 flex flex-col gap-4 group hover:bg-white/10 transition-all">
                        <div className="flex items-center justify-between">
                           <p className="font-black text-sm">{patients.find(p => p.id === ref.patientId)?.name || 'Unknown Patient'}</p>
                           <span className="text-[8px] font-black uppercase bg-blue-600 px-2 py-1 rounded">Active Node</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs opacity-60">
                           <span>Dr. {doctors.find(d => d.id === ref.fromDoctorId)?.name?.split(' ')?.[1] || 'Assigned'}</span>
                           <ArrowRight size={12} className="text-blue-400" />
                           <span>Dr. {doctors.find(d => d.id === ref.toDoctorId)?.name?.split(' ')?.[1] || 'Specialist'}</span>
                        </div>
                     </div>
                  ))}
                  {(!referrals || referrals.length === 0) && <p className="py-20 text-center text-white/20 font-black uppercase tracking-widest italic">Transfer logs empty</p>}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default DigitalReferral;
