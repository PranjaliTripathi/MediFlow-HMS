
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added CheckCircle2 to imports
import { BarChart2, PieChart, TrendingUp, Download, Calendar, Activity, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';

const LabReportsAnalytics: React.FC = () => {
  const { labReports, labMachines } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const verifiedCount = labReports.filter(l => l.status === 'VERIFIED').length;
  const criticalCount = labReports.filter(l => l.priority === 'CRITICAL' || l.priority === 'STAT').length;

  const ReportCard = ({ title, value, icon, color, sub }: any) => (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 group hover:shadow-xl transition-all">
       <div className={`w-16 h-16 ${color} text-white rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>{icon}</div>
       <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
          <p className="text-3xl font-black text-slate-900 leading-none">{value}</p>
          <p className="text-xs font-bold text-slate-500 mt-2">{sub}</p>
       </div>
       <button className="w-full py-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">Deep Dive</button>
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('lab.nav.reports')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'डायग्नोस्टिक विश्लेषण और प्रदर्शन' : 'Diagnostic business intelligence and efficiency metrics'}</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all active:scale-95">
          <Download size={20}/> Export Analytics
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <ReportCard title="Tests Verified" value={verifiedCount} icon={<CheckCircle2/>} color="bg-emerald-600" sub="+18% from previous node" />
         <ReportCard title="Critical Nodes" value={criticalCount} icon={<Zap/>} color="bg-red-600" sub="TAT target: 92% Met" />
         <ReportCard title="Processing Load" icon={<Activity/>} value="82%" color="bg-blue-600" sub="Optimal Capacity" />
         <ReportCard title="Machine Health" icon={<ShieldCheck/>} value="98.4%" color="bg-purple-600" sub="Maintenance Score" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><Calendar className="text-blue-600" /> turnaround Time (TAT)</h3>
            <div className="space-y-4">
               {[
                 { category: 'Clinical Biochemistry', target: '4 hrs', avg: '3.2 hrs', score: 94 },
                 { category: 'Hematology Batch', target: '2 hrs', avg: '1.5 hrs', score: 98 },
                 { category: 'Radiology / MRI', target: '24 hrs', avg: '18 hrs', score: 85 },
                 { category: 'Emergency / STAT', target: '30 mins', avg: '22 mins', score: 99 }
               ].map((cat, idx) => (
                 <div key={idx} className="p-6 bg-slate-50 rounded-[2rem] space-y-4">
                    <div className="flex justify-between items-end"><p className="font-black text-slate-800">{cat.category}</p><p className="text-xs font-black text-blue-600">{cat.score}% Efficiency</p></div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                       <div className="bg-blue-500 h-full rounded-full" style={{ width: `${cat.score}%` }} />
                    </div>
                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest"><span>Target: {cat.target}</span><span>Average: {cat.avg}</span></div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-slate-900 p-10 rounded-[4rem] text-white shadow-2xl space-y-10">
            <h3 className="text-xl font-black flex items-center gap-3"><PieChart className="text-blue-400" /> Operational Insights</h3>
            <div className="space-y-8">
               <div className="p-8 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400"><TrendingUp size={32}/></div>
                  <div>
                     <p className="font-black text-xl">Peak Utilization</p>
                     <p className="text-sm font-bold opacity-60">10:00 AM - 01:00 PM is currently the high-load window.</p>
                  </div>
               </div>
               <div className="p-8 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400"><ShieldCheck size={32}/></div>
                  <div>
                     <p className="font-black text-xl">Quality Assurance</p>
                     <p className="text-sm font-bold opacity-60">99.8% report accuracy based on internal audit synchronization.</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default LabReportsAnalytics;
