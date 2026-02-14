
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added CheckCircle2 to imports
import { Calendar, User, Stethoscope, Clock, Save, ShieldCheck, ArrowRight, Tag, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Appointment } from '../../types';

const AppointmentBooking: React.FC = () => {
  const { doctors, patients, addAppointment, addLog, departments } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const [bookingStatus, setBookingStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const doc = doctors.find(d => d.id === fd.get('docId'));
    
    const newApt: Appointment = {
      id: `BK-${Date.now().toString().slice(-6)}`,
      doctorId: fd.get('docId') as string,
      doctorName: doc?.name || 'Dr. Assigned',
      patientId: fd.get('patId') as string,
      date: fd.get('date') as string,
      time: fd.get('time') as string,
      status: 'SCHEDULED',
      type: fd.get('dept') as string,
      priority: fd.get('priority') as any,
      location: 'Block A, Main Wing',
      reason: fd.get('reason') as string
    };

    addAppointment(newApt);
    addLog(`Appointment created for patient ${newApt.patientId} with Dr. ${newApt.doctorName}`, 'Receptionist Front Desk');
    setBookingStatus(true);
    setTimeout(() => setBookingStatus(false), 3000);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-6 mb-12 border-b border-slate-50 pb-8">
           <div className="p-4 bg-indigo-50 text-indigo-600 rounded-3xl shadow-inner"><Calendar size={40} /></div>
           <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'नया अपॉइंटमेंट शेड्यूलिंग' : 'New Appointment Scheduling'}</h2>
              <p className="text-indigo-600 font-black text-xs uppercase tracking-[0.4em] mt-1">Hospital Scheduling Node</p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><User size={14} className="text-blue-500" /> Select Patient Identity</label>
              <select name="patId" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner cursor-pointer appearance-none">
                 {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
              </select>
           </div>

           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Stethoscope size={14} className="text-indigo-500" /> Consultant Selection</label>
              <select name="docId" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner cursor-pointer appearance-none">
                 {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.department})</option>)}
              </select>
           </div>

           <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Calendar size={14} className="text-emerald-500" /> Date Selection</label>
                <input name="date" type="date" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Clock size={14} className="text-blue-500" /> Time Slot</label>
                <select name="time" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner cursor-pointer appearance-none">
                   {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Tag size={14} className="text-orange-500" /> Priority Node</label>
                <select name="priority" className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner cursor-pointer appearance-none">
                   <option value="NORMAL">Normal Priority</option>
                   <option value="URGENT">Urgent (OPD Priority)</option>
                   <option value="CRITICAL">Critical / STAT</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">Clinical Service Node</label>
                <select name="dept" className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner cursor-pointer appearance-none">
                   {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
           </div>

           <div className="md:col-span-2 space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Clinical Reason / Observation Notes</label>
              <textarea name="reason" rows={3} className="w-full p-6 bg-slate-50 rounded-3xl font-bold outline-none shadow-inner resize-none" placeholder="Brief clinical summary or symptom list..." />
           </div>

           <div className="md:col-span-2 pt-6 flex items-center gap-6">
              <button type="submit" className="flex-1 py-6 bg-indigo-600 text-white rounded-3xl font-black text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                 <ShieldCheck size={24}/> Initialize Booking
              </button>
              {bookingStatus && (
                <div className="flex items-center gap-2 text-emerald-600 font-black animate-in zoom-in-95 duration-300">
                   <CheckCircle2 size={32}/>
                   <span>Schedule Synced with Consultant!</span>
                </div>
              )}
           </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentBooking;
