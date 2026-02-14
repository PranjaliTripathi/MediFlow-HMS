
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Play, Pause, CheckCircle2, Clock, Cpu, FlaskRound, AlertTriangle } from 'lucide-react';
import { LabReport } from '../../types';

const TestProcessing: React.FC = () => {
  const { labReports, labMachines, updateLabReport, addLog } = useData();
  const { t, lang } = useLanguage();
  const isHindi = lang === 'hi';

  const processingTests = labReports.filter(l => l.status === 'ACCEPTED' || l.status === 'PROCESSING');

  const updateStatus = (report: LabReport, status: any) => {
    updateLabReport({ ...report, status });
    addLog(`Test ${report.id} processing status changed to ${status}`, 'Lab Tech Node');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.processing')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'सक्रिय टेस्ट और मशीन प्रोसेसिंग' : 'Active diagnostic analysis and automated workflows'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {processingTests.map(r => (
          <div key={r.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10 hover:shadow-xl transition-all group">
             <div className="flex items-center gap-8 flex-1">
                <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-inner transition-all ${
                   r.status === 'PROCESSING' ? 'bg-indigo-600 text-white animate-pulse' : 'bg-slate-100 text-slate-400'
                }`}>
                   <FlaskRound size={40} />
                </div>
                <div className="space-y-2">
                   <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{r.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${
                        r.priority === 'CRITICAL' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                      }`}>{r.priority}</span>
                   </div>
                   <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Patient: {r.patientName} • Doctor: {r.doctorName}</p>
                   <div className="flex items-center gap-3 pt-2">
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-400 rounded-lg text-[10px] font-black uppercase border border-slate-100">
                         <Cpu size={12}/> Machine: Auto-Assigned
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-400 rounded-lg text-[10px] font-black uppercase border border-slate-100">
                         <Clock size={12}/> {isHindi ? 'प्रारंभ' : 'Started'}: 09:30 AM
                      </div>
                   </div>
                </div>
             </div>

             <div className="flex items-center gap-3">
                {r.status === 'ACCEPTED' ? (
                   <button onClick={() => updateStatus(r, 'PROCESSING')} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all"><Play size={16}/> Start</button>
                ) : (
                   <>
                      <button onClick={() => updateStatus(r, 'ACCEPTED')} className="p-4 bg-orange-50 text-orange-600 rounded-2xl hover:bg-orange-600 hover:text-white transition-all shadow-sm"><Pause size={24}/></button>
                      <button onClick={() => updateStatus(r, 'READY')} className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl flex items-center gap-2 hover:bg-emerald-700 active:scale-95 transition-all"><CheckCircle2 size={16}/> Complete</button>
                   </>
                )}
             </div>
          </div>
        ))}
        {processingTests.length === 0 && <div className="py-40 text-center text-slate-300 font-black uppercase tracking-[0.3em] opacity-30">No active processes</div>}
      </div>
    </div>
  );
};

export default TestProcessing;
