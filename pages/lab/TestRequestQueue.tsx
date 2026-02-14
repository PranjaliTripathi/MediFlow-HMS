
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Search, List, Clock, User, ChevronRight, Check, X, AlertCircle } from 'lucide-react';
import { LabReport } from '../../types';

const TestRequestQueue: React.FC = () => {
  const { labReports, updateLabReport, addLog, addNotification } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [rejectingReport, setRejectingReport] = useState<LabReport | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const isHindi = lang === 'hi';

  const pending = labReports.filter(l => 
    (l.status === 'PENDING' || l.status === 'ACCEPTED') &&
    ((l.patientName || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
     l.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAction = (report: LabReport, status: 'ACCEPTED' | 'PROCESSING') => {
    updateLabReport({ ...report, status });
    addLog(`Test request ${report.id} marked as ${status}`, 'Lab Technician');
  };

  const finalizeReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingReport || !rejectReason.trim()) return;

    const updated = { ...rejectingReport, status: 'REJECTED' as any, technicianRemarks: rejectReason };
    updateLabReport(updated);
    addNotification({
      id: `N-${Date.now()}`,
      userId: rejectingReport.patientId,
      title: isHindi ? 'लैब टेस्ट अस्वीकार' : 'Lab Test Rejected',
      message: `${isHindi ? 'कारण' : 'Reason'}: ${rejectReason}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'ALERT'
    });
    setRejectingReport(null);
    setRejectReason('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('lab.nav.queue')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'लंबित टेस्ट अनुरोधों की समीक्षा करें' : 'Review pending diagnostic test requests'}</p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center gap-4">
           <div className="relative flex-1 max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder={isHindi ? 'मरीज या टेस्ट खोजें...' : 'Search by patient or test...'} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 bg-white rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-sm"
              />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">Patient & Test</th>
                <th className="px-10 py-6">Doctor / Priority</th>
                <th className="px-10 py-6">Requested</th>
                <th className="px-10 py-6 text-center">Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {pending.map(r => (
                <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-black">
                        {r.patientName?.charAt(0) || 'P'}
                      </div>
                      <div>
                        <p className="font-black text-slate-900">{r.patientName}</p>
                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{r.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <p className="text-sm font-bold text-slate-700">{r.doctorName}</p>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter ${
                      r.priority === 'CRITICAL' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                    }`}>{r.priority}</span>
                  </td>
                  <td className="px-10 py-8">
                    <p className="text-sm font-black text-slate-700">{r.date}</p>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                       <Clock size={12} /> Pending Approval
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center justify-center gap-3">
                      {r.status === 'PENDING' ? (
                        <>
                          <button onClick={() => handleAction(r, 'ACCEPTED')} className="p-3 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-2xl transition-all shadow-sm active:scale-90"><Check size={20}/></button>
                          <button onClick={() => setRejectingReport(r)} className="p-3 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-2xl transition-all shadow-sm active:scale-90"><X size={20}/></button>
                        </>
                      ) : (
                        <button onClick={() => handleAction(r, 'PROCESSING')} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">Start Processing</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pending.length === 0 && <div className="py-20 text-center text-slate-300 font-black uppercase tracking-widest opacity-40">Queue Clear</div>}
        </div>
      </div>

      {rejectingReport && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setRejectingReport(null)} />
          <form onSubmit={finalizeReject} className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <AlertCircle size={40}/>
              </div>
              <h3 className="text-2xl font-black text-slate-900">{isHindi ? 'अनुरोध अस्वीकार करें' : 'Reject Test Request'}</h3>
              <p className="text-sm text-slate-500 font-bold">{isHindi ? 'अस्वीकार करने का कारण दर्ज करें (अनिवार्य)' : 'Enter rejection reason (Mandatory)'}</p>
            </div>
            <textarea 
              required
              autoFocus 
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full p-5 bg-slate-50 border-2 rounded-2xl outline-none focus:border-red-500 font-bold h-32"
              placeholder={isHindi ? 'जैसे: सैंपल खराब है...' : 'e.g. Sample contaminated...'}
            />
            <div className="flex gap-4">
              <button type="button" onClick={() => setRejectingReport(null)} className="flex-1 py-4 bg-slate-100 rounded-2xl font-black text-slate-600">Cancel</button>
              <button 
                type="submit"
                disabled={!rejectReason.trim()}
                className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black shadow-lg disabled:opacity-50"
              >
                Reject
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TestRequestQueue;
