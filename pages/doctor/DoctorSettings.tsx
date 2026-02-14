
import React, { useState, useMemo } from 'react';
import { User, UserRole } from '../../types';
import { 
  Save, Clock, Calendar, Smartphone, UserCircle, Briefcase, 
  MapPin, Wallet, Info, Activity, ShieldCheck, CheckCircle2,
  AlertTriangle, Settings2, ShieldAlert, Zap, Layers, RefreshCw
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';

interface DoctorSettingsProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
}

const DoctorSettings: React.FC<DoctorSettingsProps> = ({ user, onUpdate }) => {
  const { t, lang } = useLanguage();
  const { addLog } = useData();
  const [formData, setFormData] = useState<User>({ 
    ...user,
    scheduleControls: user.scheduleControls || {
      maxApptsPerHour: 4,
      emergencyOverride: true,
      autoFollowup: false,
      slotBuffer: 5,
      teleconsultEnabled: true,
      autoRejectFull: false,
      breaks: [{ start: '13:00', end: '14:00' }],
      consultationDuration: 15,
      patientLimitPerDay: 40
    }
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleControlChange = (key: string, value: any) => {
    setFormData({
      ...formData,
      scheduleControls: {
        ...(formData.scheduleControls as any),
        [key]: value
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isConfirmed = window.confirm(lang === 'hi' 
      ? 'क्या आप अपने शेड्यूल और प्रोफाइल में इन बदलावों की पुष्टि करना चाहते हैं?' 
      : 'Are you sure you want to confirm these changes to your schedule and profile?');
      
    if (!isConfirmed) return;

    setIsSaving(true);
    setTimeout(() => {
      onUpdate(formData);
      addLog(`Clinical Schedule Updated by ${user.name}`, 'Clinical Configuration');
      setIsSaving(false);
      alert(lang === 'hi' ? 'सेटिंग्स अपडेट कर दी गई हैं।' : 'Settings updated successfully.');
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700 pb-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{lang === 'hi' ? 'शेड्यूल और प्रोफाइल सेटिंग्स' : 'Schedule & Profile Settings'}</h1>
          <p className="text-slate-500 font-bold mt-1">{lang === 'hi' ? 'अपनी उपलब्धता और क्लिनिकल नियंत्रण प्रबंधित करें।' : 'Manage your availability and clinical controls.'}</p>
        </div>
        <div className={`px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest border-2 flex items-center gap-2 ${
           formData.status === 'AVAILABLE' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-orange-50 text-orange-600 border-orange-100'
        }`}>
           <Activity size={14} /> {formData.status}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 space-y-10">
            {/* Basic Profile */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-10">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><UserCircle className="text-blue-600" /> Identity & Fees</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none shadow-inner" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Consultation Fee (₹)</label>
                    <input type="number" value={formData.consultationFee || 500} onChange={e => setFormData({...formData, consultationFee: parseInt(e.target.value)})} className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none shadow-inner" />
                  </div>
               </div>
            </div>

            {/* Advanced Clinical Controls */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-10">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Settings2 className="text-indigo-600" /> Advanced Clinical Controls</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Consultation Duration (Mins)</label>
                    <input type="number" value={formData.scheduleControls?.consultationDuration} onChange={e => handleControlChange('consultationDuration', parseInt(e.target.value))} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patient Limit per Day</label>
                    <input type="number" value={formData.scheduleControls?.patientLimitPerDay} onChange={e => handleControlChange('patientLimitPerDay', parseInt(e.target.value))} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Slot Buffer Time (Mins)</label>
                    <input type="number" value={formData.scheduleControls?.slotBuffer} onChange={e => handleControlChange('slotBuffer', parseInt(e.target.value))} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Max Appts per Hour</label>
                    <input type="number" value={formData.scheduleControls?.maxApptsPerHour} onChange={e => handleControlChange('maxApptsPerHour', parseInt(e.target.value))} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'teleconsultEnabled', label: 'Enable Teleconsultation', icon: <Smartphone size={16}/> },
                    { key: 'emergencyOverride', label: 'Emergency Priority Override', icon: <ShieldAlert size={16}/> },
                    { key: 'autoFollowup', label: 'Auto Follow-up Booking', icon: <Zap size={16}/> },
                    { key: 'autoRejectFull', label: 'Auto-Reject After Capacity', icon: <ShieldCheck size={16}/> }
                  ].map(ctrl => (
                    <div key={ctrl.key} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-white rounded-lg text-blue-600 shadow-sm">{ctrl.icon}</div>
                         <span className="text-xs font-black text-slate-700">{ctrl.label}</span>
                      </div>
                      <button 
                        type="button"
                        onClick={() => handleControlChange(ctrl.key, !(formData.scheduleControls as any)[ctrl.key])}
                        className={`w-12 h-7 rounded-full relative transition-all shadow-inner ${ (formData.scheduleControls as any)[ctrl.key] ? 'bg-emerald-500' : 'bg-slate-300' }`}
                      >
                         <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-all ${ (formData.scheduleControls as any)[ctrl.key] ? 'right-1' : 'left-1' }`} />
                      </button>
                    </div>
                  ))}
               </div>
            </div>

            {/* Operational Hours */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-10">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Clock className="text-emerald-600" /> Schedule Availability</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center gap-3 group hover:border-blue-300 transition-all">
                       <span className="text-[10px] font-black text-slate-400 uppercase">{day}</span>
                       <div className="w-10 h-6 bg-emerald-500 rounded-full relative shadow-inner cursor-pointer">
                          <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow-md" />
                       </div>
                    </div>
                  ))}
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Daily Shift Start</label>
                    <input type="time" defaultValue="09:00" className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Daily Shift End</label>
                    <input type="time" defaultValue="17:00" className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                  </div>
               </div>
            </div>
         </div>

         {/* Sidebar Controls */}
         <div className="space-y-10">
            <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl space-y-8 sticky top-10">
               <h3 className="text-xl font-black flex items-center gap-3"><Layers className="text-blue-400" /> Quick Deploy</h3>
               <div className="space-y-4">
                  <button type="button" onClick={() => setFormData({...formData, status: formData.status === 'AVAILABLE' ? 'BUSY' : 'AVAILABLE'})} className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all border-2 ${
                    formData.status === 'AVAILABLE' ? 'bg-emerald-600 border-emerald-500 shadow-xl shadow-emerald-900/20' : 'bg-orange-500 border-orange-400 shadow-xl shadow-orange-900/20'
                  }`}>
                    Set {formData.status === 'AVAILABLE' ? 'Busy' : 'Available'}
                  </button>
                  <button type="submit" disabled={isSaving} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-900/40 flex items-center justify-center gap-3 group">
                    {isSaving ? (lang === 'hi' ? 'सिंक हो रहा है...' : 'Syncing...') : (lang === 'hi' ? 'पुष्टि और सेव करें' : 'Confirm & Save')} 
                    <Save size={20} className="group-hover:scale-110 transition-transform" />
                  </button>
                  <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-white/40">
                     <RefreshCw size={14}/>
                     <p className="text-[10px] font-black uppercase tracking-widest">Last Broadcast: Just now</p>
                  </div>
               </div>
            </div>

            <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 space-y-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm text-blue-600"><Info size={20} /></div>
                  <h4 className="font-black text-blue-900 leading-tight">Sync Summary</h4>
               </div>
               <p className="text-xs font-medium text-blue-700 leading-relaxed opacity-80 italic">
                 {lang === 'hi' 
                   ? 'कन्फर्म करने के बाद, ये बदलाव आपके सभी पेशेंट नोड्स और अपॉइंटमेंट स्लॉट्स में तुरंत दिखाई देंगे।' 
                   : 'After confirming, these changes propagate to all patient discovery nodes and appointment slots instantly.'}
               </p>
            </div>
         </div>
      </form>
    </div>
  );
};

export default DoctorSettings;
