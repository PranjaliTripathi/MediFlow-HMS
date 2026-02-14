
import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  ArrowLeft, MapPin, Stethoscope, Clock, ShieldCheck, Save, Edit3, DollarSign, Activity, User as UserIcon, Mail, Smartphone, EyeOff, Eye, ShieldAlert, Zap
} from 'lucide-react';
import { User, Department } from '../../types';

const AdminDoctorProfileView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { doctors, updateDoctor, departments, addLog } = useData();
  const { t, lang } = useLanguage();
  
  const doctor = useMemo(() => doctors.find(d => d.id === id), [doctors, id]);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<User | null>(doctor || null);

  if (!doctor || !formData) {
    return <div className="p-20 text-center font-black">Doctor Node Not Found</div>;
  }

  const handleSave = () => {
    updateDoctor(formData);
    addLog(`Doctor Profile ${formData.name} updated by Admin`, 'Admin Control');
    setEditMode(false);
    alert('Changes synchronized successfully');
  };

  const handleToggleDisable = () => {
    const isCurrentlyDisabled = formData.disabledInfo?.active;
    const reason = prompt(isCurrentlyDisabled ? "Reason for re-enabling:" : "Reason for suspending (Audit requirement):");
    if (reason === null) return;
    
    const dInfo: any = {
      disabledBy: "Administrator Principal",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: reason || "No specific reason provided",
      active: !isCurrentlyDisabled
    };
    
    const updated = { ...formData, disabledInfo: dInfo };
    setFormData(updated);
    updateDoctor(updated);
    addLog(`Doctor Account ${formData.id} ${isCurrentlyDisabled ? 'Enabled' : 'Disabled'} by Admin`, 'System Auth');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/admin/doctors')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> Back to Directory
        </button>
        <div className="flex gap-3">
          <button 
            onClick={handleToggleDisable}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all border-2 ${
              formData.disabledInfo?.active ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
            }`}
          >
            {formData.disabledInfo?.active ? <Eye size={18}/> : <EyeOff size={18}/>}
            {formData.disabledInfo?.active ? 'Restore Node' : 'Suspend Node'}
          </button>
          <button 
            onClick={() => editMode ? handleSave() : setEditMode(true)}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black text-sm transition-all shadow-lg ${
              editMode ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-blue-600 text-white shadow-blue-100'
            }`}
          >
            {editMode ? <Save size={18}/> : <Edit3 size={18}/>}
            {editMode ? 'Confirm Sync' : 'Modify Profile'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-center space-y-6">
              <div className="w-40 h-40 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] mx-auto flex items-center justify-center text-6xl font-black text-white shadow-2xl">
                 {doctor.name.charAt(4)}
              </div>
              <div>
                 {editMode ? (
                   <input 
                     value={formData.name} 
                     onChange={e => setFormData({...formData, name: e.target.value})}
                     className="w-full text-center p-2 bg-slate-50 border-b-2 border-blue-500 font-black text-xl outline-none"
                   />
                 ) : (
                   <h2 className="text-3xl font-black text-slate-900">{doctor.name}</h2>
                 )}
                 <p className="text-blue-600 font-bold uppercase text-xs tracking-widest mt-2">{doctor.role}</p>
              </div>
              <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 mx-auto w-fit ${
                formData.disabledInfo?.active ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
              }`}>
                {formData.disabledInfo?.active ? 'SUSPENDED' : 'AUTHORIZED'}
              </div>
              {formData.disabledInfo?.active && (
                 <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-[10px] font-bold text-red-600 text-left">
                    <p className="uppercase mb-1 flex items-center gap-1"><ShieldAlert size={12}/> Suspended Reason:</p>
                    <p className="italic opacity-80">{formData.disabledInfo.reason}</p>
                 </div>
              )}
           </div>

           <div className="bg-slate-900 p-8 rounded-[3rem] text-white space-y-6 shadow-xl">
              <h3 className="font-black text-blue-400 uppercase text-xs tracking-widest flex items-center gap-2"><ShieldCheck size={18}/> Registry Info</h3>
              <div className="space-y-4 opacity-80">
                 <div className="flex justify-between text-xs"><span className="font-bold">UID:</span> <span className="font-black">{doctor.id}</span></div>
                 <div className="flex justify-between text-xs"><span className="font-bold">Joined:</span> <span className="font-black">{doctor.createdAt?.split('T')[0] || '2024-01-01'}</span></div>
                 <div className="flex justify-between text-xs"><span className="font-bold">Status:</span> <span className="font-black">{doctor.status}</span></div>
              </div>
           </div>
        </div>

        <div className="lg:col-span-2 space-y-10">
           <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
              <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4"><Stethoscope className="text-blue-600"/> Clinical Node Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
                    {editMode ? (
                      <select 
                        value={formData.department} 
                        onChange={e => setFormData({...formData, department: e.target.value as Department})}
                        className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500"
                      >
                         {departments.map(d => <option key={d} value={d}>{t(`depts.${d}`)}</option>)}
                      </select>
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700">{t(`depts.${formData.department}`)}</div>
                    )}
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Consultation Fee (₹)</label>
                    {editMode ? (
                      <input 
                        type="number"
                        value={formData.consultationFee} 
                        onChange={e => setFormData({...formData, consultationFee: parseInt(e.target.value)})}
                        className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500"
                      />
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700">₹{formData.consultationFee || 500}</div>
                    )}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Experience</label>
                    {editMode ? (
                      <input value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500" />
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Clock size={16} className="text-blue-500"/> {formData.experience}</div>
                    )}
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Connection</label>
                    {editMode ? (
                      <input value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500" />
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Mail size={16} className="text-blue-500"/> {formData.email}</div>
                    )}
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mobile Link</label>
                    {editMode ? (
                      <input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500" />
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Smartphone size={16} className="text-blue-500"/> {formData.phone || 'Not Linked'}</div>
                    )}
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Specialization</label>
                    {editMode ? (
                      <input value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500" />
                    ) : (
                      /* Fix: Added missing Zap icon from lucide-react */
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Zap size={16} className="text-blue-500"/> {formData.specialization || 'Not Specified'}</div>
                    )}
                 </div>
              </div>

              <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Bio / About</label>
                  {editMode ? (
                    <textarea 
                      value={formData.bio} 
                      onChange={e => setFormData({...formData, bio: e.target.value})}
                      className="w-full p-6 bg-slate-50 rounded-3xl font-bold outline-none border-2 border-transparent focus:border-blue-500 h-32 resize-none shadow-inner"
                    />
                  ) : (
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] font-bold text-slate-600 leading-relaxed italic">{formData.bio || 'Expert clinical faculty member.'}</div>
                  )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDoctorProfileView;
