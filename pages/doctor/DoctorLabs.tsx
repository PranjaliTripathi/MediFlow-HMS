
import React, { useMemo, useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { FlaskConical, CheckCircle2, Clock, AlertTriangle, Search, ChevronRight, Save } from 'lucide-react';
import { LabReport, User } from '../../types';

const DoctorLabs: React.FC<{ currentUser: User }> = ({ currentUser }) => {
  const { labReports, updateLabReport, addLog } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null);

  const filtered = useMemo(() => 
    labReports.filter(l => (l.patientName || l.patientId).toLowerCase().includes(searchTerm.toLowerCase()) || l.name.toLowerCase().includes(searchTerm.toLowerCase())),
  [labReports, searchTerm]);

  const handleReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedReport) return;
    const fd = new FormData(e.currentTarget);
    updateLabReport({
      ...selectedReport,
      status: 'COMPLETED',
      doctorComments: fd.get('comments') as string
    });
    addLog(`Lab review submitted for patient ${selectedReport.patientId} by ${currentUser.name}`, 'Diagnostic Hub');
    setSelectedReport(null);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{lang === 'hi' ? 'लैब रिपोर्ट समीक्षा' : 'Diagnostic Review'}</h1>
          <p className="text-slate-500 font-bold">{lang === 'hi' ? 'लंबित लैब डेटा को अधिकृत और टिप्पणी करें' : 'Authorize and annotate pending laboratory data'}</p>
        </div>
        <div className="relative flex-1 max-w-md group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
           <input 
             type="text" 
             placeholder={t('common.search')} 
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
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-10 py-6">{lang === 'hi' ? 'परीक्षण विवरण' : 'Test Detail'}</th>
                <th className="px-10 py-6">{lang === 'hi' ? 'मरीज' : 'Patient Node'}</th>
                <th className="px-10 py-6">{lang === 'hi' ? 'क्लीनिकल मान' : 'Clinical Value'}</th>
                <th className="px-10 py-6 text-center">{t('common.status')}</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(lab => (
                <tr key={lab.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shadow-inner"><FlaskConical size={18} /></div>
                       <div>
                          <p className="font-black text-slate-900">{lab.name}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lab.date}</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-10 py-8 font-bold text-slate-700">{lab.patientName || `Node: ${lab.patientId}`}</td>
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-3">
                        <span className={`text-lg font-black ${
                          lab.status === 'High' ? 'text-red-600' : lab.status === 'Low' ? 'text-blue-600' : 'text-emerald-600'
                        }`}>{lab.result}</span>
                     </div>
                  </td>
                  <td className="px-10 py-8 text-center">
                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${
                      lab.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                    }`}>
                      {lab.status}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-center">
                    <button onClick={() => setSelectedReport(lab)} className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-100">{lang === 'hi' ? 'समीक्षा' : 'Review'}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorLabs;
