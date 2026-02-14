
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Monitor, Search, Plus, Trash2, Camera, User, Calendar, FileText, ChevronRight, X } from 'lucide-react';
import { RadiologyEntry, DisabledInfo } from '../../types';

const RadiologyImaging: React.FC = () => {
  const { radiologyEntries, addRadiologyEntry, updateRadiologyEntry, patients, addLog } = useData();
  const { t, lang } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [disablingEntry, setDisablingEntry] = useState<RadiologyEntry | null>(null);
  const [disableReason, setDisableReason] = useState('');

  const isHindi = lang === 'hi';

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const patient = patients.find(p => p.id === fd.get('patientId'));

    const newEntry: RadiologyEntry = {
      id: `RAD-${Date.now()}`,
      patientId: fd.get('patientId') as string,
      patientName: patient?.name || 'Unknown',
      scanType: fd.get('type') as any,
      date: new Date().toISOString().split('T')[0],
      reportText: fd.get('report') as string,
      technicianNote: fd.get('note') as string
    };
    addRadiologyEntry(newEntry);
    addLog(`Radiology scan ${newEntry.scanType} recorded for ${newEntry.patientName}`, 'Lab Tech Node');
    setIsModalOpen(false);
  };

  const handleToggleDisable = () => {
    if (!disablingEntry) return;
    const dInfo: DisabledInfo = {
      disabledBy: "Radiology Tech",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: true
    };
    updateRadiologyEntry({ ...disablingEntry, disabledInfo: dInfo });
    setDisablingEntry(null);
    setDisableReason('');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.radiology')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'इमेजिंग और रेडियोलॉजी हब' : 'Medical imaging and radiological analysis hub'}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl hover:bg-indigo-700 transition-all">
          <Plus size={20} /> {isHindi ? 'नया इमेजिंग रिकॉर्ड' : 'Log New Scan'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {radiologyEntries.map(entry => (
          <div key={entry.id} className={`bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between ${entry.disabledInfo?.active ? 'opacity-40' : ''}`}>
             <div>
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-indigo-600 group-hover:text-white transition-all"><Monitor size={28}/></div>
                      <div>
                         <h3 className="text-2xl font-black text-slate-900 leading-none mb-1">{entry.scanType}</h3>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{entry.date} • Ref: {entry.id}</p>
                      </div>
                   </div>
                   {!entry.disabledInfo?.active && (
                      <button onClick={() => setDisablingEntry(entry)} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all active:scale-90"><Trash2 size={18}/></button>
                   )}
                </div>
                <div className="space-y-4">
                   <div className="flex items-center gap-3 text-slate-700 font-black"><User size={18} className="text-indigo-400" /> {entry.patientName}</div>
                   <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Technician Note</p>
                      <p className="text-sm font-bold text-slate-600 leading-relaxed italic">{entry.technicianNote}</p>
                   </div>
                </div>
             </div>
             <button className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200">View Scan Details</button>
          </div>
        ))}
        {radiologyEntries.length === 0 && <div className="col-span-full py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em]">No imaging records found</div>}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleAdd} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 space-y-8">
             <h2 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'नई रेडियोलॉजी एंट्री' : 'Log Radiology Node'}</h2>
             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patient</label>
                   <select name="patientId" className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Scan Type</label>
                   <select name="type" className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                      <option value="X-RAY">X-RAY</option>
                      <option value="CT">CT SCAN</option>
                      <option value="MRI">MRI</option>
                      <option value="ULTRASOUND">ULTRASOUND</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Findings / Report Text</label>
                   <textarea name="report" required className="w-full p-6 bg-slate-50 rounded-[2rem] font-bold outline-none h-32 resize-none shadow-inner" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Internal Note</label>
                   <input name="note" className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                </div>
             </div>
             <button type="submit" className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-xl shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 group active:scale-95">Complete Registration <ChevronRight size={24}/></button>
          </form>
        </div>
      )}

      {disablingEntry && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingEntry(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100"><X size={40} /></div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">Disable Scan Record?</h3>
             <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">Required audit trail reason for disabling this radiological asset.</p>
             <textarea 
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-6 h-32 resize-none shadow-inner" 
               placeholder="Audit reason..."
             />
             <div className="flex gap-3">
                <button onClick={() => setDisablingEntry(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest">Abort</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleToggleDisable} 
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl disabled:opacity-50"
                >
                  Disable
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RadiologyImaging;
