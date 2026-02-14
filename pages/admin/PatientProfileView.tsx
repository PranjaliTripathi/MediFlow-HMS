
import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  ArrowLeft, MapPin, Activity, Clock, ShieldCheck, Save, Edit3, User as UserIcon, Mail, Smartphone, Droplet, ClipboardList, Pill, Thermometer, EyeOff, Eye, ShieldAlert
} from 'lucide-react';
import { Patient, DisabledInfo } from '../../types';

const AdminPatientProfileView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { patients, updatePatient, medicalRecords, medications, labReports, addLog } = useData();
  const { t, lang } = useLanguage();
  
  const patient = useMemo(() => patients.find(p => p.id === id), [patients, id]);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<Patient | null>(patient || null);

  const pRecords = useMemo(() => medicalRecords.filter(r => r.patientId === id), [medicalRecords, id]);
  const pMeds = useMemo(() => medications.filter(m => m.patientId === id), [medications, id]);
  const pLabs = useMemo(() => labReports.filter(l => l.patientId === id), [labReports, id]);

  if (!patient || !formData) {
    return <div className="p-20 text-center font-black">Patient Node Not Found</div>;
  }

  const handleSave = () => {
    updatePatient(formData);
    addLog(`Patient Profile ${formData.name} modified by Admin`, 'Admin Control');
    setEditMode(false);
    alert('Patient records synchronized successfully');
  };

  const handleToggleDisable = () => {
    const isCurrentlyDisabled = formData.disabledInfo?.active;
    const reason = prompt(isCurrentlyDisabled ? "Reason for re-enabling:" : "Reason for archiving/suspending (Audit requirement):");
    if (reason === null) return;
    
    const dInfo: any = {
      disabledBy: "Administrator Principal",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: reason || "Administrative action",
      active: !isCurrentlyDisabled
    };
    
    const updated = { ...formData, disabledInfo: dInfo };
    setFormData(updated);
    updatePatient(updated);
    addLog(`Patient Account ${formData.id} ${isCurrentlyDisabled ? 'Enabled' : 'Disabled'} by Admin`, 'System Auth');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/admin/patients')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> Back to Registry
        </button>
        <div className="flex gap-3">
          <button 
            onClick={handleToggleDisable}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all border-2 ${
              formData.disabledInfo?.active ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
            }`}
          >
            {formData.disabledInfo?.active ? <Eye size={18}/> : <EyeOff size={18}/>}
            {formData.disabledInfo?.active ? 'Restore Profile' : 'Suspend Profile'}
          </button>
          <button 
            onClick={() => editMode ? handleSave() : setEditMode(true)}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black text-sm transition-all shadow-lg ${
              editMode ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-indigo-600 text-white shadow-indigo-100'
            }`}
          >
            {editMode ? <Save size={18}/> : <Edit3 size={18}/>}
            {editMode ? 'Confirm Sync' : 'Modify Record'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-center space-y-6">
              <div className="w-32 h-32 bg-indigo-50 text-indigo-600 rounded-[2.5rem] mx-auto flex items-center justify-center text-5xl font-black shadow-inner">
                 {formData.name.charAt(0)}
              </div>
              <div>
                 {editMode ? (
                   <input 
                     value={formData.name} 
                     onChange={e => setFormData({...formData, name: e.target.value})}
                     className="w-full text-center p-2 bg-slate-50 border-b-2 border-indigo-500 font-black text-xl outline-none"
                   />
                 ) : (
                   <h2 className="text-2xl font-black text-slate-900">{formData.name}</h2>
                 )}
                 <p className="text-indigo-600 font-bold uppercase text-[10px] tracking-widest mt-2">Resident Node: {formData.id}</p>
              </div>
              <div className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 mx-auto w-fit ${
                formData.status === 'CRITICAL' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
              }`}>
                {formData.status}
              </div>
              {formData.disabledInfo?.active && (
                 <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-[10px] font-bold text-red-600 text-left">
                    <p className="uppercase mb-1 flex items-center gap-1"><ShieldAlert size={12}/> Account Suspended:</p>
                    <p className="italic opacity-80">{formData.disabledInfo.reason}</p>
                 </div>
              )}
           </div>

           <div className="bg-slate-900 p-8 rounded-[3rem] text-white space-y-8 shadow-xl">
              <h3 className="font-black text-blue-400 uppercase text-xs tracking-widest flex items-center gap-2"><Activity size={18}/> Vital Summary</h3>
              <div className="space-y-6">
                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                    <div>
                      <p className="text-[10px] font-black text-white/40 uppercase">Age / Sex</p>
                      {editMode ? (
                        <div className="flex gap-2">
                           <input type="number" className="w-12 bg-white/10 rounded px-1 text-white text-xs" value={formData.age} onChange={e => setFormData({...formData, age: parseInt(e.target.value)})} />
                           <select className="bg-white/10 rounded px-1 text-white text-[10px]" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value as any})}>
                              <option value="MALE">M</option>
                              <option value="FEMALE">F</option>
                              <option value="OTHER">O</option>
                           </select>
                        </div>
                      ) : (
                        <p className="font-black">{formData.age}Y • {formData.gender}</p>
                      )}
                    </div>
                    <div className="p-2 bg-white/10 rounded-xl"><UserIcon size={16}/></div>
                 </div>
                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                    <div><p className="text-[10px] font-black text-white/40 uppercase">Blood Group</p>
                      {editMode ? (
                        <input className="w-16 bg-white/10 rounded px-1 text-red-400 text-xs font-black" value={formData.bloodGroup} onChange={e => setFormData({...formData, bloodGroup: e.target.value})} />
                      ) : (
                        <p className="font-black text-red-400">{formData.bloodGroup}</p>
                      )}
                    </div>
                    <div className="p-2 bg-red-400/20 text-red-400 rounded-xl"><Droplet size={16}/></div>
                 </div>
                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                    <div><p className="text-[10px] font-black text-white/40 uppercase">Last Visit</p><p className="font-black">{formData.lastVisit}</p></div>
                    <div className="p-2 bg-white/10 rounded-xl"><Clock size={16}/></div>
                 </div>
              </div>
           </div>
        </div>

        <div className="lg:col-span-3 space-y-10">
           <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
              <h3 className="text-2xl font-black text-slate-900">Demographics & Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Link</label>
                    {editMode ? (
                      <input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-indigo-500" />
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Smartphone size={16} className="text-indigo-500"/> {formData.phone}</div>
                    )}
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Home Address Node</label>
                    {editMode ? (
                      <input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-indigo-500" />
                    ) : (
                      <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><MapPin size={16} className="text-indigo-500"/> {formData.address}</div>
                    )}
                 </div>
              </div>
           </div>

           <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-8">
              <h3 className="text-2xl font-black text-slate-900">Patient Health Intelligence</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100 flex flex-col items-center text-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm"><ClipboardList/></div>
                    <div><p className="text-2xl font-black">{pRecords.length}</p><p className="text-[10px] font-black text-slate-400 uppercase">Consultations</p></div>
                 </div>
                 <div className="p-8 bg-emerald-50/50 rounded-3xl border border-emerald-100 flex flex-col items-center text-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm"><Pill/></div>
                    <div><p className="text-2xl font-black">{pMeds.length}</p><p className="text-[10px] font-black text-slate-400 uppercase">Rx Protocols</p></div>
                 </div>
                 <div className="p-8 bg-purple-50/50 rounded-3xl border border-purple-100 flex flex-col items-center text-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center shadow-sm"><Thermometer/></div>
                    <div><p className="text-2xl font-black">{pLabs.length}</p><p className="text-[10px] font-black text-slate-400 uppercase">Lab Tests</p></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPatientProfileView;
