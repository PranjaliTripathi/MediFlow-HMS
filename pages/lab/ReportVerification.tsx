
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { CheckCircle, XCircle, Search, FileText, User, ShieldCheck, AlertCircle, Eye, ChevronRight } from 'lucide-react';
import { LabReport } from '../../types';

const ReportVerification: React.FC = () => {
  const { labReports, updateLabReport, addLog, addNotification } = useData();
  const { lang, t } = useLanguage();
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null);
  const isHindi = lang === 'hi';

  const pendingVerification = labReports.filter(l => l.status === 'COMPLETED');

  const handleVerify = (report: LabReport, verified: boolean) => {
    const status = verified ? 'VERIFIED' : 'REJECTED';
    updateLabReport({ ...report, status: status as any, verifiedBy: 'Lab Manager Root' });
    addLog(`Lab report ${report.id} ${status.toLowerCase()} by verifier`, 'Lab Verification Hub');
    
    if (verified) {
       addNotification({
          id: `N-LAB-${Date.now()}`,
          userId: report.patientId,
          title: isHindi ? 'लैब रिपोर्ट तैयार है' : 'Lab Report Verified',
          message: `${report.name} ${isHindi ? 'की रिपोर्ट अब आपके पोर्टल पर उपलब्ध है।' : 'report is now live in your health record.'}`,
          date: new Date().toISOString().split('T')[0],
          read: false,
          type: 'SUCCESS'
       });
    } else {
      addNotification({
          id: `N-LAB-ERR-${Date.now()}`,
          userId: report.patientId,
          title: 'Report Update',
          message: `Internal update needed for ${report.name}. Node re-queued.`,
          date: new Date().toISOString().split('T')[0],
          read: false,
          type: 'ALERT'
       });
    }
    setSelectedReport(null);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.verification')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'अंतिम रिपोर्ट सत्यापन और प्रमाणीकरण' : 'Final clinical report validation and authentication'}</p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">Test & Node</th>
                <th className="px-10 py-6">Patient</th>
                <th className="px-10 py-6">Entered Value</th>
                <th className="px-10 py-6 text-center">Auth Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {pendingVerification.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center"><FileText size={18}/></div>
                        <div><p className="font-black text-slate-900">{r.name}</p><p className="text-[10px] font-black text-slate-400 uppercase">ID: {r.id}</p></div>
                     </div>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-700">{r.patientName}</td>
                  <td className="px-10 py-8">
                     <span className={`text-xl font-black ${r.isAbnormal ? 'text-red-600' : 'text-slate-900'}`}>{r.result}</span>
                  </td>
                  <td className="px-10 py-8">
                     <div className="flex items-center justify-center gap-3">
                        <button onClick={() => handleVerify(r, true)} className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all flex items-center gap-2"><ShieldCheck size={14}/> Verify</button>
                        <button onClick={() => handleVerify(r, false)} className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><XCircle size={20}/></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pendingVerification.length === 0 && <div className="py-32 text-center opacity-30 font-black text-slate-400 uppercase tracking-widest">No reports awaiting verification</div>}
        </div>
      </div>
    </div>
  );
};

export default ReportVerification;
