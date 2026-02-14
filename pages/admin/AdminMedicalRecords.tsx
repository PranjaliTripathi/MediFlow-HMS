
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { 
  ClipboardList, Search, Filter, Eye, EyeOff, Edit3, Trash2, Activity, Pill, FlaskConical, Stethoscope, AlertCircle, ShieldAlert, History, X, CheckCircle2,
  FileText, ShieldCheck, ArrowLeft, ArrowRight
} from 'lucide-react';
import { DisabledInfo } from '../../types';

const AdminMedicalRecords: React.FC = () => {
  const { medicalRecords, updateMedicalRecord, addLog, patients } = useData();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const isHindi = lang === 'hi';

  const [searchTerm, setSearchTerm] = useState('');
  const [quarantining, setQuarantining] = useState<any>(null);
  const [reason, setReason] = useState('');

  const filtered = useMemo(() => medicalRecords.filter(r => {
    const patient = patients.find(p => p.id === r.patientId);
    return (patient?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || r.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
  }), [medicalRecords, searchTerm, patients]);

  const handleQuarantine = () => {
    if (!quarantining || !reason.trim()) return;
    
    const dInfo: DisabledInfo = {
      disabledBy: "Master Administrator",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: reason,
      active: true
    };

    updateMedicalRecord({ ...quarantining, disabledInfo: dInfo });
    addLog(`Clinical record ${quarantining.id} quarantined by Admin`, 'Audit Root');
    setQuarantining(null);
    setReason('');
  };

  const handleEnable = (record: any) => {
    updateMedicalRecord({ ...record, disabledInfo: { ...record.disabledInfo, active: false } });
    addLog(`Clinical record ${record.id} restored by Admin`, 'Audit Root');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 transition-all">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'मेडिकल रिकॉर्ड कंट्रोल' : 'Medical Records Control'}</h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Clinical Integrity Audit Hub</p>
          </div>
        </div>
        <div className="relative group max-w-md w-full">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
           <input 
             type="text" 
             placeholder={isHindi ? 'मरीज या डायग्नोसिस खोजें...' : 'Search clinical nodes...'} 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none transition-all shadow-sm"
           />
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">Identity & Record</th>
                <th className="px-10 py-6">Consultant</th>
                <th className="px-10 py-6">Clinical Outcome</th>
                <th className="px-10 py-6 text-center">Audit State</th>
                <th className="px-10 py-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(r => (
                <tr key={r.id} className={`hover:bg-slate-50/50 transition-colors group ${r.disabledInfo?.active ? 'bg-red-50/30' : ''}`}>
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${r.disabledInfo?.active ? 'bg-red-100 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}><FileText size={20}/></div>
                        <div>
                           <button 
                            onClick={() => navigate(`/admin/medical-profile/${r.patientId}`)}
                            className={`font-black text-slate-900 hover:text-blue-600 transition-colors text-left ${r.disabledInfo?.active ? 'line-through opacity-50' : ''}`}
                           >
                             {patients.find(p => p.id === r.patientId)?.name}
                           </button>
                           <p className="text-[10px] font-black text-slate-400 uppercase">Ref: {r.id} • {r.date}</p>
                        </div>
                     </div>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-700">{r.doctorName}</td>
                  <td className="px-10 py-8">
                     <p className="text-sm font-bold text-slate-700 max-w-xs truncate">{r.diagnosis}</p>
                     <p className="text-[10px] font-black text-blue-600 uppercase mt-1">{(r.treatment || '').split(' ')[0] || 'Unknown'} protocol</p>
                  </td>
                  <td className="px-10 py-8 text-center">
                     <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${
                        r.disabledInfo?.active ? 'bg-red-600 text-white border-red-600 animate-pulse' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                     }`}>{r.disabledInfo?.active ? 'Quarantined' : 'Live'}</span>
                  </td>
                  <td className="px-10 py-8 text-center">
                    <div className="flex items-center justify-center gap-2">
                       <button 
                        onClick={() => navigate(`/admin/medical-profile/${r.patientId}`)}
                        className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-sm active:scale-90"
                       >
                         <ArrowRight size={18}/>
                       </button>
                       {r.disabledInfo?.active ? (
                          <button onClick={() => handleEnable(r)} className="p-3 bg-white border border-slate-100 text-emerald-600 rounded-xl hover:bg-emerald-50 transition-all shadow-sm active:scale-90"><ShieldCheck size={18}/></button>
                       ) : (
                          <button onClick={() => setQuarantining(r)} className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-red-500 rounded-xl transition-all shadow-sm active:scale-90"><EyeOff size={18}/></button>
                       )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em]">Registry Empty</div>}
        </div>
      </div>

      {quarantining && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setQuarantining(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-red-100">
                <ShieldAlert size={48} className="animate-bounce" />
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">Quarantine Record?</h3>
             <p className="text-sm font-bold text-slate-500 mb-10 leading-relaxed">System protocol requires an official audit reason to disable clinical data from active nodes.</p>
             <textarea 
               autoFocus
               value={reason}
               onChange={(e) => setReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-8 h-32 resize-none shadow-inner" 
               placeholder="Audit justification..."
             />
             <div className="flex gap-4">
                <button onClick={() => setQuarantining(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:bg-slate-200">Abort</button>
                <button 
                  disabled={!reason.trim()}
                  onClick={handleQuarantine} 
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all disabled:opacity-50"
                >
                  Commit Audit
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMedicalRecords;
