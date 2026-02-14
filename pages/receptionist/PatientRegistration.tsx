
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { UserPlus, Save, IdCard, User, Calendar, MapPin, Phone, Mail, Droplet, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Patient } from '../../types';

const PatientRegistration: React.FC = () => {
  const { addPatient, addLog, patients } = useData();
  const { lang } = useLanguage();
  const [isSuccess, setIsSuccess] = useState(false);

  const isHindi = lang === 'hi';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newId = `PAT-${Date.now().toString().slice(-6)}`;
    
    const newPatient: Patient = {
      id: newId,
      name: fd.get('name') as string,
      age: Number(fd.get('age')),
      gender: fd.get('gender') as any,
      bloodGroup: fd.get('blood') as string,
      phone: fd.get('phone') as string,
      email: fd.get('email') as string,
      address: fd.get('address') as string,
      emergencyContact: fd.get('emergency') as string,
      aadhaar: fd.get('aadhaar') as string,
      lastVisit: new Date().toISOString().split('T')[0],
      status: 'OUTPATIENT'
    };

    addPatient(newPatient);
    addLog(`New Patient Registered: ${newPatient.name} (ID: ${newId})`, 'Receptionist Front Desk');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
    e.currentTarget.reset();
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"><UserPlus size={150} /></div>
        <div className="flex items-center gap-6 mb-12 border-b border-slate-50 pb-8">
           <div className="p-4 bg-blue-50 text-blue-600 rounded-3xl shadow-inner"><IdCard size={40} /></div>
           <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'नया डिजिटल मरीज पंजीकरण' : 'New Digital Patient Node'}</h2>
              <p className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mt-1">Front Desk Registration Interface</p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 relative z-10">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><User size={14} className="text-blue-500" /> {isHindi ? 'पूरा नाम' : 'Full Name'}</label>
              <input name="name" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none" />
           </div>

           <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Calendar size={14} className="text-indigo-500" /> {isHindi ? 'आयु' : 'Age'}</label>
                 <input name="age" type="number" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none" />
              </div>
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">{isHindi ? 'लिंग' : 'Gender'}</label>
                 <select name="gender" className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none cursor-pointer">
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                 </select>
              </div>
           </div>

           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Phone size={14} className="text-emerald-500" /> {isHindi ? 'फोन नंबर' : 'Phone Connection'}</label>
              <input name="phone" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none" />
           </div>

           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Droplet size={14} className="text-red-500" /> {isHindi ? 'रक्त समूह' : 'Blood Group'}</label>
              <select name="blood" className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none cursor-pointer">
                 {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(b => <option key={b} value={b}>{b}</option>)}
              </select>
           </div>

           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Mail size={14} className="text-blue-400" /> Email Node</label>
              <input name="email" type="email" className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none" />
           </div>

           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><ShieldAlert size={14} className="text-orange-500" /> Emergency Contact</label>
              <input name="emergency" required placeholder="Name & Relation - 0000000000" className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none" />
           </div>

           <div className="md:col-span-2 space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><MapPin size={14} className="text-purple-500" /> Home Address</label>
              <textarea name="address" rows={3} className="w-full p-6 bg-slate-50 rounded-3xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-inner outline-none resize-none" />
           </div>

           <div className="md:col-span-2 pt-6 flex flex-col md:flex-row items-center gap-6">
              <button type="submit" className="flex-1 py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                 <Save size={24}/> {isHindi ? 'पंजीकरण सहेजें' : 'Synchronize Patient'}
              </button>
              {isSuccess && (
                <div className="flex items-center gap-2 text-emerald-600 font-black animate-in zoom-in-95 duration-300">
                   <CheckCircle2 size={32}/>
                   <span>Profile Broadcast Successful!</span>
                </div>
              )}
           </div>
        </form>
      </div>
    </div>
  );
};

export default PatientRegistration;
