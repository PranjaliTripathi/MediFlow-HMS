
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added AlertTriangle and Clock to imports
import { Edit3, CheckCircle2, FlaskConical, AlertCircle, Save, ArrowLeft, ArrowRight, User, AlertTriangle, Clock } from 'lucide-react';
import { LabReport } from '../../types';

const ReportEntry: React.FC = () => {
  const { labReports, updateLabReport, addLog } = useData();
  const { t, lang } = useLanguage();
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null);
  const isHindi = lang === 'hi';

  const readyForEntry = labReports.filter(l => l.status === 'READY');

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedReport) return;
    const fd = new FormData(e.currentTarget);
    const resultVal = fd.get('result') as string;
    
    updateLabReport({
      ...selectedReport,
      result: resultVal,
      status: 'COMPLETED', // Status used for 'Verification Pending' logic
      technicianRemarks: fd.get('remarks') as string,
      isAbnormal: fd.get('abnormal') === 'on'
    });
    addLog(`Report data entered for ${selectedReport.patientName}`, 'Lab Tech Node');
    setSelectedReport(null);
  };

  if (selectedReport) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 pb-20">
         <button onClick={() => setSelectedReport(null)} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> Back to Queue</button>
         <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl space-y-12">
            <div className="flex items-center gap-6">
               <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-inner"><Edit3 size={32} /></div>
               <div><h2 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'रिपोर्ट डेटा एंट्री' : 'Clinical Data Entry'}</h2><p className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em]">{selectedReport.name}</p></div>
            </div>
            <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white flex items-center justify-between">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center font-black text-xl">{selectedReport.patientName?.charAt(0)}</div>
                  <div><p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Patient Node</p><p className="text-2xl font-black">{selectedReport.patientName}</p></div>
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Reference</p>
                  <p className="text-sm font-bold opacity-80">{selectedReport.doctorName}</p>
               </div>
            </div>
            <form onSubmit={handleSave} className="space-y-10">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{isHindi ? 'परिणाम मान' : 'Measured Result Value'}</label>
                     <input name="result" required className="w-full p-6 bg-slate-50 rounded-3xl font-black text-2xl border-2 border-transparent focus:border-blue-500 shadow-inner" placeholder="e.g. 125 mg/dL" />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{isHindi ? 'सामान्य सीमा (संदर्भ)' : 'Normal Range Reference'}</label>
                     <input readOnly defaultValue="70-110 mg/dL" className="w-full p-6 bg-slate-50/50 rounded-3xl font-bold border-2 border-transparent text-slate-400" />
                  </div>
                  <div className="md:col-span-2 space-y-3">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{isHindi ? 'टेक्निशियन की टिप्पणी' : 'Technician Remarks'}</label>
                     <textarea name="remarks" className="w-full p-6 bg-slate-50 rounded-[2rem] font-bold outline-none h-32 shadow-inner" placeholder="Any specific observations during processing?" />
                  </div>
               </div>
               <div className="flex items-center justify-between p-6 bg-orange-50 rounded-3xl border border-orange-100">
                  <div className="flex items-center gap-3">
                     <AlertTriangle className="text-orange-500" />
                     <p className="text-sm font-black text-orange-900">{isHindi ? 'असामान्य परिणाम के रूप में चिह्नित करें?' : 'Highlight as Abnormal Result?'}</p>
                  </div>
                  <input type="checkbox" name="abnormal" className="w-8 h-8 accent-orange-500 cursor-pointer" />
               </div>
               <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black text-xl shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95 uppercase tracking-widest">Post to Verification <Save size={24}/></button>
            </form>
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.entry')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'तैयार टेस्ट के परिणाम दर्ज करें' : 'Input clinical results for completed test batches'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {readyForEntry.map(r => (
          <div key={r.id} onClick={() => setSelectedReport(r)} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer flex flex-col justify-between h-80 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 text-blue-50 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 translate-x-4">
                <ArrowRight size={48}/>
             </div>
             <div>
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all"><FlaskConical size={24}/></div>
                   <div>
                      <h4 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{r.name}</h4>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ref: {r.id}</p>
                   </div>
                </div>
                <div className="space-y-3">
                   <div className="flex items-center gap-3 text-slate-600 font-bold text-sm"><User size={14} className="text-blue-400"/> {r.patientName}</div>
                   <div className="flex items-center gap-3 text-slate-600 font-bold text-sm"><Clock size={14} className="text-blue-400"/> Ready since 10 mins</div>
                </div>
             </div>
             <button className="w-full py-4 bg-slate-50 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] group-hover:bg-blue-600 group-hover:text-white transition-all">Start Entry</button>
          </div>
        ))}
        {readyForEntry.length === 0 && <div className="col-span-full py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em]">No data awaiting entry</div>}
      </div>
    </div>
  );
};

export default ReportEntry;
