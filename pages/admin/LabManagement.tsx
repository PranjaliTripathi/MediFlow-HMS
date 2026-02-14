
import React, { useState, useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Plus, Search, FlaskConical, CheckCircle, Clock, Trash2, 
  Activity, Zap, ShieldCheck, UserCheck, BarChart2, Edit3, RefreshCw, Eye, X, Filter, ChevronRight, AlertTriangle
} from 'lucide-react';
import { LabReport } from '../../types';

const LabManagement: React.FC = () => {
  const { labReports, addLabReport, updateLabReport, deleteLabReport, patients, addLog } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'COMPLETED' | 'REOPENED' | 'ABNORMAL'>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<LabReport | null>(null);

  const isHindi = lang === 'hi';

  const stats = useMemo(() => {
     const today = new Date().toISOString().split('T')[0];
     const reportsToday = labReports.filter(l => l.date === today);
     return {
        totalToday: reportsToday.length,
        pending: labReports.filter(l => l.status === 'PENDING').length,
        completed: labReports.filter(l => l.status === 'COMPLETED' || l.status === 'VERIFIED').length,
        abnormal: labReports.filter(l => l.isAbnormal).length
     };
  }, [labReports]);

  const filtered = useMemo(() => labReports.filter(r => {
    const matchesSearch = (r.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                          r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.id.includes(searchTerm);
    if (filter === 'PENDING') return matchesSearch && (r.status === 'PENDING' || r.status === 'ACCEPTED');
    if (filter === 'COMPLETED') return matchesSearch && (r.status === 'COMPLETED' || r.status === 'VERIFIED');
    if (filter === 'REOPENED') return matchesSearch && r.status === 'PROCESSING'; // Mocking Reopened as Processing
    if (filter === 'ABNORMAL') return matchesSearch && r.isAbnormal;
    return matchesSearch;
  }), [labReports, searchTerm, filter]);

  const handleAction = (report: LabReport, action: 'APPROVE' | 'REOPEN') => {
     if (action === 'APPROVE') {
        updateLabReport({ ...report, status: 'VERIFIED', verifiedBy: 'Lab Manager Admin' });
        addLog(`Lab report ${report.id} approved by Admin`, 'Diagnostic Hub');
     } else {
        updateLabReport({ ...report, status: 'PROCESSING', technicianRemarks: 'Report reopened for re-validation by Admin' });
        addLog(`Lab report ${report.id} reopened by Admin`, 'Diagnostic Hub');
     }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (editingReport) {
       updateLabReport({
          ...editingReport,
          name: fd.get('name') as string,
          result: fd.get('result') as string,
          isAbnormal: fd.get('abnormal') === 'on'
       });
       addLog(`Lab report ${editingReport.id} edited by Admin`, 'Diagnostic Hub');
       setEditingReport(null);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'लैब और रिपोर्ट कंट्रोल' : 'Diagnostic Lab Control'}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Quality Assurance & Processing Hub</p>
        </div>
      </div>

      {/* Lab Workload Monitor */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all"><FlaskConical size={24}/></div>
            <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Today</p><p className="text-3xl font-black text-slate-900">{stats.totalToday}</p></div>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-orange-600 group-hover:text-white transition-all"><Clock size={24}/></div>
            <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Pending</p><p className="text-3xl font-black text-slate-900">{stats.pending}</p></div>
         </div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5 group hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-emerald-600 group-hover:text-white transition-all"><CheckCircle size={24}/></div>
            <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Completed</p><p className="text-3xl font-black text-slate-900">{stats.completed}</p></div>
         </div>
         <div className="bg-red-600 p-8 rounded-[2.5rem] text-white shadow-2xl flex items-center gap-5 animate-pulse">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shadow-inner"><AlertTriangle size={24}/></div>
            <div><p className="text-[10px] font-black text-white/60 uppercase tracking-widest leading-none mb-1">Abnormal</p><p className="text-3xl font-black">{stats.abnormal}</p></div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
               <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100 overflow-x-auto scrollbar-hide">
                     {['ALL', 'PENDING', 'COMPLETED', 'REOPENED', 'ABNORMAL'].map(f => (
                       <button key={f} onClick={() => setFilter(f as any)} className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>{f}</button>
                     ))}
                  </div>
                  <div className="relative flex-1 group">
                     <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
                     <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search Test Records..." className="w-full pl-12 pr-4 py-3 bg-white rounded-xl font-bold border-2 border-transparent focus:border-blue-500 shadow-sm outline-none transition-all" />
                  </div>
               </div>

               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                           <th className="px-10 py-6">Test Detail & Node</th>
                           <th className="px-10 py-6">Resident Identity</th>
                           <th className="px-10 py-6">Clinical result</th>
                           <th className="px-10 py-6 text-center">Status</th>
                           <th className="px-10 py-6 text-center">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {filtered.map(r => (
                           <tr key={r.id} className={`hover:bg-slate-50/50 transition-colors group ${r.isAbnormal ? 'bg-red-50/20' : ''}`}>
                              <td className="px-10 py-8">
                                 <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${r.isAbnormal ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}><FlaskConical size={18}/></div>
                                    <div><p className="font-black text-slate-900">{r.name}</p><p className="text-[10px] font-black text-slate-400 uppercase">UID: {r.id}</p></div>
                                 </div>
                              </td>
                              <td className="px-10 py-8">
                                 <p className="font-bold text-slate-700">{r.patientName}</p>
                                 <p className="text-[10px] font-black text-slate-400 uppercase">{r.date}</p>
                              </td>
                              <td className="px-10 py-8">
                                 <span className={`text-lg font-black ${r.isAbnormal ? 'text-red-600 underline decoration-wavy underline-offset-4' : 'text-emerald-600'}`}>{r.result || 'Pending'}</span>
                              </td>
                              <td className="px-10 py-8 text-center">
                                 <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${
                                    r.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                    r.status === 'COMPLETED' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                    'bg-orange-50 text-orange-600 border-orange-100 animate-pulse'
                                 }`}>{r.status}</span>
                              </td>
                              <td className="px-10 py-8">
                                 <div className="flex items-center justify-center gap-2">
                                    <button onClick={() => setEditingReport(r)} className="p-2.5 bg-white border border-slate-100 text-blue-600 rounded-xl shadow-sm hover:bg-blue-50 transition-all"><Edit3 size={16}/></button>
                                    {r.status === 'COMPLETED' && (
                                       <button onClick={() => handleAction(r, 'APPROVE')} className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all"><CheckCircle size={16}/></button>
                                    )}
                                    {r.status === 'VERIFIED' && (
                                       <button onClick={() => handleAction(r, 'REOPEN')} className="p-2.5 bg-orange-500 text-white rounded-xl shadow-lg shadow-orange-100 hover:bg-orange-600 active:scale-95 transition-all"><RefreshCw size={16}/></button>
                                    )}
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         <div className="space-y-10">
            {/* Technician Performance Monitor */}
            <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-8">
               <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                  <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl"><UserCheck size={24}/></div>
                  <h3 className="text-xl font-black">Technician Node Analytics</h3>
               </div>
               <div className="space-y-8">
                  {[
                    { name: 'Aman Verma', tests: 42, accuracy: 98.4, speed: 'Avg 22m' },
                    { name: 'Priya Sharma', tests: 38, accuracy: 96.2, speed: 'Avg 28m' },
                    { name: 'Rahul Node', tests: 29, accuracy: 92.8, speed: 'Avg 35m' }
                  ].map((tech, idx) => (
                    <div key={idx} className="space-y-3">
                       <div className="flex justify-between items-end">
                          <div><p className="font-black text-sm">{tech.name}</p><p className="text-[9px] font-black text-white/40 uppercase tracking-widest">{tech.tests} Handled • {tech.speed}</p></div>
                          <p className="text-xs font-black text-blue-400">{tech.accuracy}%</p>
                       </div>
                       <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-500 h-full rounded-full" style={{ width: `${tech.accuracy}%` }} />
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
               <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Activity className="text-blue-600" /> Quality Policy</h3>
               <p className="text-xs font-bold text-slate-500 leading-relaxed italic opacity-80">All diagnostic reports must undergo clinical verification by the duty Lab Manager. Abnormal values automatically trigger a persistent triage flag for primary physicians.</p>
               <button className="w-full py-4 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">View Audit Trails</button>
            </div>
         </div>
      </div>

      {editingReport && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setEditingReport(null)} />
          <form onSubmit={handleSave} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-12 animate-in zoom-in-95 duration-300 space-y-10">
             <div className="text-center space-y-2">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner"><Edit3 size={40}/></div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Modify Diagnostic Payload</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Test Node: {editingReport.id}</p>
             </div>

             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Report Description</label>
                   <input name="name" required defaultValue={editingReport.name} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 shadow-inner" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Result Value</label>
                   <input name="result" required defaultValue={editingReport.result} className="w-full p-4 bg-slate-50 rounded-2xl font-black text-2xl text-blue-600 border-2 border-transparent focus:border-blue-500 shadow-inner" />
                </div>
                <div className="flex items-center justify-between p-6 bg-red-50 rounded-3xl border border-red-100">
                  <div className="flex items-center gap-3">
                     <AlertTriangle className="text-red-600" size={20}/>
                     <p className="text-sm font-black text-red-900">Mark as Abnormal?</p>
                  </div>
                  <input type="checkbox" name="abnormal" defaultChecked={editingReport.isAbnormal} className="w-8 h-8 accent-red-600 cursor-pointer" />
               </div>
             </div>

             <div className="flex gap-4">
                <button type="button" onClick={() => setEditingReport(null)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase text-xs tracking-widest">Abort</button>
                <button type="submit" className="flex-[2] py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">Synchronize Node <CheckCircle size={18}/></button>
             </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default LabManagement;
