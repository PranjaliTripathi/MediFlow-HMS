
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { History, Search, User, Filter, ArrowRight, FlaskConical, Calendar, Clock, Stethoscope } from 'lucide-react';

const PatientTestHistory: React.FC = () => {
  const { labReports, patients } = useData();
  const { lang, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const isHindi = lang === 'hi';

  const filteredHistory = labReports.filter(l => 
    l.status === 'VERIFIED' || l.status === 'COMPLETED'
  ).filter(l => 
    (l.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) || l.patientId.includes(searchTerm)
  );

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.history')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'मरीज वार टेस्ट इतिहास आर्काइव' : 'Patient-specific diagnostic history archives'}</p>
        </div>
        <div className="relative group max-w-md w-full">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
           <input 
             type="text" 
             placeholder={isHindi ? 'मरीज का नाम या आईडी खोजें...' : 'Search by patient name or ID...'}
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl font-bold focus:ring-4 focus:ring-blue-50 outline-none transition-all shadow-sm"
           />
        </div>
      </div>

      <div className="space-y-6">
         {filteredHistory.map(report => (
           <div key={report.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
              <div className="absolute top-0 right-0 p-12 text-slate-50 group-hover:text-blue-50/50 transition-colors pointer-events-none rotate-12 group-hover:rotate-0 duration-700">
                 <History size={120}/>
              </div>
              <div className="flex flex-col lg:flex-row gap-10 relative z-10">
                 <div className="lg:w-72 space-y-6 lg:border-r lg:border-slate-50 pr-10">
                    <div className="flex items-center gap-4">
                       <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center font-black text-xl">{report.patientName?.charAt(0)}</div>
                       <div><h3 className="text-xl font-black text-slate-900">{report.patientName}</h3><p className="text-[10px] font-black text-slate-400 uppercase">ID: {report.patientId}</p></div>
                    </div>
                    <div className="space-y-4">
                       <div className="flex items-center gap-3 text-slate-500 font-bold text-sm"><Calendar size={16} className="text-blue-400"/> {report.date}</div>
                       <div className="flex items-center gap-3 text-slate-500 font-bold text-sm"><Stethoscope size={16} className="text-blue-400"/> Ref: {report.doctorName}</div>
                    </div>
                 </div>
                 <div className="flex-1 space-y-6">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50 pb-2">Diagnostic Data Node</p>
                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center justify-between group-hover:bg-white transition-all">
                       <div className="flex items-center gap-6">
                          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-indigo-600"><FlaskConical size={32}/></div>
                          <div>
                             <h4 className="text-2xl font-black text-slate-900">{report.name}</h4>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Status: {report.status}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Result Node</p>
                          <p className={`text-4xl font-black ${report.isAbnormal ? 'text-red-600' : 'text-emerald-600'}`}>{report.result}</p>
                       </div>
                    </div>
                    <div className="pt-6 flex justify-between items-center border-t border-slate-50">
                       <div className="flex items-center gap-2"><span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verified By:</span><span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase">SYSTEM_AUTH</span></div>
                       <button className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest hover:underline">Full Diagnostic Record <ArrowRight size={14}/></button>
                    </div>
                 </div>
              </div>
           </div>
         ))}
         {filteredHistory.length === 0 && <div className="py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em]">No Historical Nodes Found</div>}
      </div>
    </div>
  );
};

export default PatientTestHistory;
