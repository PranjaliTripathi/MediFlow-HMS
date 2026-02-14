
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added AlertCircle to imports
import { FlaskConical, Search, Plus, Trash2, CheckCircle2, XCircle, User, Clock, FlaskRound, AlertCircle } from 'lucide-react';
import { SampleRecord, DisabledInfo } from '../../types';

const SampleCollection: React.FC = () => {
  const { samples, addSample, updateSample, addLog, patients } = useData();
  const { t, lang } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [disablingSample, setDisablingSample] = useState<SampleRecord | null>(null);
  const [disableReason, setDisableReason] = useState('');

  const isHindi = lang === 'hi';

  const handleAddSample = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const patient = patients.find(p => p.id === fd.get('patientId'));
    
    const newSample: SampleRecord = {
      id: `S-${Date.now()}`,
      patientId: fd.get('patientId') as string,
      patientName: patient?.name || 'Unknown',
      testName: fd.get('testName') as string,
      sampleType: fd.get('type') as string,
      collectionTime: new Date().toLocaleString(),
      technicianName: 'Current Technician',
      status: 'COLLECTED'
    };
    addSample(newSample);
    addLog(`Sample collected for ${newSample.patientName}`, 'Lab Technician');
    setIsModalOpen(false);
  };

  const handleToggleDisable = () => {
    if (!disablingSample) return;
    const isCurrentlyDisabled = disablingSample.disabledInfo?.active;
    
    const dInfo: DisabledInfo = {
      disabledBy: "Lab Tech Master",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: !isCurrentlyDisabled
    };

    updateSample({ ...disablingSample, disabledInfo: dInfo });
    setDisablingSample(null);
    setDisableReason('');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.collection')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'सैंपल संग्रह और ट्रैकिंग' : 'Specimen collection and logistics tracking'}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl hover:bg-blue-700 transition-all">
          <Plus size={20} /> {isHindi ? 'नया सैंपल रिकॉर्ड' : 'Log Specimen'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {samples.map(sample => (
          <div key={sample.id} className={`bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all ${sample.disabledInfo?.active ? 'opacity-40' : ''}`}>
             <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-inner"><FlaskRound size={28} /></div>
                <div>
                   <h3 className="text-xl font-black text-slate-900">{sample.patientName}</h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {sample.patientId}</p>
                </div>
             </div>
             <div className="space-y-4 border-t border-slate-50 pt-6">
                <div className="flex justify-between text-sm">
                   <span className="text-slate-400 font-bold">Test:</span>
                   <span className="font-black text-slate-700">{sample.testName}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-400 font-bold">Type:</span>
                   <span className="font-black text-blue-600 uppercase tracking-tighter">{sample.sampleType}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-slate-400 font-bold">Time:</span>
                   <span className="font-black text-slate-500">{sample.collectionTime}</span>
                </div>
             </div>
             <div className="mt-8 flex gap-2">
                <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 flex-1 text-center ${
                   sample.status === 'COLLECTED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
                }`}>{sample.status}</span>
                {!sample.disabledInfo?.active && (
                   <button onClick={() => setDisablingSample(sample)} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all active:scale-90"><Trash2 size={18}/></button>
                )}
             </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleAddSample} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 space-y-6 animate-in zoom-in-95">
             <h2 className="text-2xl font-black text-slate-900">{isHindi ? 'सैंपल संग्रह रिकॉर्ड' : 'Log Specimen Collection'}</h2>
             <div className="space-y-4">
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Patient ID</label>
                   <select name="patientId" className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                   </select>
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Test Reference</label>
                   <input name="testName" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none" placeholder="e.g. HBA1C" />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Specimen Category</label>
                   <select name="type" className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none cursor-pointer">
                      <option value="BLOOD">BLOOD (रक्त)</option>
                      <option value="URINE">URINE (मूत्र)</option>
                      <option value="STOOL">STOOL (मल)</option>
                      <option value="SWAB">SWAB (स्वाब)</option>
                   </select>
                </div>
             </div>
             <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl">Complete Entry</button>
          </form>
        </div>
      )}

      {disablingSample && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingSample(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100"><AlertCircle size={40} /></div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">Disable Specimen Record?</h3>
             <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">Provide an audit reason for disabling this sample node.</p>
             <textarea 
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-6 h-32 resize-none shadow-inner" 
               placeholder="Reason..."
             />
             <div className="flex gap-3">
                <button onClick={() => setDisablingSample(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200">Cancel</button>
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

export default SampleCollection;
