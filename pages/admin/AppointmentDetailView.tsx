
import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  ArrowLeft, Calendar, Clock, Stethoscope, MapPin, User as UserIcon, ShieldAlert, CheckCircle2, Save, Trash2, Edit3, RefreshCw, Layers, DollarSign
} from 'lucide-react';
import { Appointment, UserRole } from '../../types';

const AdminAppointmentDetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { appointments, doctors, updateAppointment, addLog, patients } = useData();
  const { t, lang } = useLanguage();
  
  const apt = useMemo(() => appointments.find(a => a.id === id), [appointments, id]);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<Appointment | null>(apt || null);

  const patient = useMemo(() => patients.find(p => p.id === apt?.patientId), [patients, apt]);

  if (!apt || !formData) {
    return <div className="p-20 text-center font-black">Appointment Entry Not Found</div>;
  }

  const handleSave = () => {
    updateAppointment(formData);
    addLog(`Appointment ${formData.id} synchronized by Admin`, 'Scheduler Hub');
    setEditMode(false);
    alert('Schedule synchronized successfully');
  };

  const handleTransfer = (newDocId: string) => {
    const doc = doctors.find(d => d.id === newDocId);
    if (doc) {
      setFormData({...formData, doctorId: newDocId, doctorName: doc.name});
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/admin/appointments')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> Back to Scheduler
        </button>
        <div className="flex gap-3">
          <button 
            onClick={() => editMode ? handleSave() : setEditMode(true)}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black text-sm transition-all shadow-lg ${
              editMode ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-blue-600 text-white shadow-blue-100'
            }`}
          >
            {editMode ? <Save size={18}/> : <Edit3 size={18}/>}
            {editMode ? 'Confirm Deployment' : 'Modify Scheduling'}
          </button>
        </div>
      </div>

      <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-12">
         <div className="flex items-center gap-8 border-b border-slate-50 pb-10">
            <div className="p-6 bg-blue-50 text-blue-600 rounded-[2rem] shadow-inner"><Calendar size={48} /></div>
            <div>
               <h2 className="text-4xl font-black text-slate-900 tracking-tight">Booking Authorization</h2>
               <p className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mt-1">Ref: {apt.id} • Active Node</p>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><UserIcon className="text-indigo-600"/> Patient Subject</h3>
               <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center gap-6">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm text-indigo-600">{patient?.name.charAt(0)}</div>
                  <div>
                    <p className="text-2xl font-black text-slate-900">{patient?.name}</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">ID: {patient?.id} • {patient?.age}Y • {patient?.gender}</p>
                  </div>
               </div>
            </div>

            <div className="space-y-8">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Stethoscope className="text-emerald-600"/> Physician Node</h3>
               {editMode ? (
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Transfer Authority To</label>
                    <select 
                      value={formData.doctorId} 
                      onChange={e => handleTransfer(e.target.value)}
                      className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none border-2 border-transparent focus:border-emerald-500"
                    >
                       {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({t(`depts.${d.department}`)})</option>)}
                    </select>
                 </div>
               ) : (
                 <div className="p-8 bg-emerald-50/30 rounded-[2.5rem] border border-emerald-100 flex items-center gap-6">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-sm text-emerald-600">{apt.doctorName.charAt(4)}</div>
                    <div>
                      <p className="text-2xl font-black text-slate-900">{apt.doctorName}</p>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Authorized Clinical Faculty</p>
                    </div>
                 </div>
               )}
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-slate-50">
            <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Schedule Date</label>
               {editMode ? (
                 <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none" />
               ) : (
                 <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Calendar size={18} className="text-blue-500"/> {apt.date}</div>
               )}
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Reserved Slot</label>
               {editMode ? (
                 <input type="time" defaultValue={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none" />
               ) : (
                 <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Clock size={18} className="text-blue-500"/> {apt.time}</div>
               )}
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Facility Allocation</label>
               {editMode ? (
                 <input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none" />
               ) : (
                 <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><MapPin size={18} className="text-blue-500"/> {apt.location}</div>
               )}
            </div>
         </div>

         <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400"><DollarSign size={32}/></div>
               <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Financial Node</p>
                  <p className="text-4xl font-black">₹{apt.amount || 500}</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Authorization Status</p>
               <select 
                 disabled={!editMode}
                 value={formData.status} 
                 onChange={e => setFormData({...formData, status: e.target.value as any})}
                 className="p-4 bg-white/10 border border-white/20 rounded-2xl font-black uppercase text-xs tracking-widest outline-none cursor-pointer"
               >
                  <option value="PENDING" className="text-slate-900">PENDING</option>
                  <option value="ACCEPTED" className="text-slate-900">ACCEPTED</option>
                  <option value="SCHEDULED" className="text-slate-900">SCHEDULED</option>
                  <option value="REJECTED" className="text-slate-900">REJECTED</option>
                  <option value="COMPLETED" className="text-slate-900">COMPLETED</option>
               </select>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminAppointmentDetailView;
