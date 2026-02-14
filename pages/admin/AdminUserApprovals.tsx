
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  CheckCircle2, XCircle, Clock, Smartphone, 
  Stethoscope, Pill, FlaskConical, UserCheck, Search,
  AlertTriangle, ShieldCheck, Download, User, ArrowLeft, FileText, FileJson, Table, FileSpreadsheet, X, ChevronRight
} from 'lucide-react';
import { UserRole, RegistrationRequest } from '../../types';

const AdminUserApprovals: React.FC = () => {
  const { registrationRequests, approveRequest, rejectRequest, addLog } = useData();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [rejectingReq, setRejectingReq] = useState<RegistrationRequest | null>(null);
  const [reason, setReason] = useState('');
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const isHindi = lang === 'hi';

  const pending = (registrationRequests || []).filter(r => 
    r && r.status === 'PENDING' && 
    ((r.userData?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || r.id.includes(searchTerm))
  );

  const getRoleIcon = (role: UserRole) => {
    switch(role) {
      case UserRole.DOCTOR: return <Stethoscope size={18}/>;
      case UserRole.PHARMACIST: return <Pill size={18}/>;
      case UserRole.LAB_TECH: return <FlaskConical size={18}/>;
      case UserRole.RECEPTIONIST: return <UserCheck size={18}/>;
      default: return <User size={18}/>;
    }
  };

  const handleApprove = (id: string) => {
    approveRequest(id);
    addLog(`Registration REQ-${id} approved`, 'Admin');
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingReq || !reason.trim()) return;
    rejectRequest(rejectingReq.id, reason);
    setRejectingReq(null);
    setReason('');
  };

  const executeDownload = (format: 'PDF' | 'XLSX' | 'CSV' | 'JSON') => {
    if (pending.length === 0) {
      alert(isHindi ? 'निर्यात करने के लिए कोई डेटा नहीं है' : 'No data to export');
      return;
    }

    const dataToExport = pending.map(r => ({
      ID: r.id,
      Applicant: r.userData?.name || 'Unknown',
      Role: r.role,
      Email: r.userData?.email || 'N/A',
      Phone: r.userData?.phone || 'N/A',
      Date: r.requestDate,
      Time: r.requestTime
    }));

    let blob: Blob;
    let fileName = `Onboarding_Approvals.${format.toLowerCase()}`;

    if (format === 'JSON') {
      blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    } else if (format === 'CSV' || format === 'XLSX' || format === 'PDF') {
      const firstObj = dataToExport[0] || {};
      const headers = Object.keys(firstObj).join(',');
      const rows = dataToExport.map(row => Object.values(row).join(',')).join('\n');
      blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
      if (format === 'PDF') fileName = `Onboarding_Approvals.csv`;
    } else {
      return;
    }

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShowDownloadModal(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 rounded-2xl transition-all shadow-sm group"
          >
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'स्टाफ रजिस्ट्रेशन अप्रूवल' : 'Staff Registration Approvals'}</h1>
            <p className="text-slate-500 font-bold">{isHindi ? 'नए कर्मचारियों के आवेदनों की समीक्षा करें' : 'Review and authorize new staff onboarding requests'}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowDownloadModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-black hover:bg-slate-50 transition-all shadow-sm"
          >
            <Download size={20} /> {isHindi ? 'डाउनलोड' : 'Download'}
          </button>
          <div className="px-6 py-3 bg-blue-50 text-blue-600 rounded-2xl font-black text-xs uppercase tracking-widest border border-blue-100 shadow-sm flex items-center gap-2">
              <Clock size={16}/> {pending.length} {isHindi ? 'लंबित' : 'Pending'}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
          <div className="relative group max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'नाम से खोजें...' : 'Search by applicant name...'}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-white rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all outline-none shadow-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">Applicant Node</th>
                <th className="px-10 py-6">Role Hierarchy</th>
                <th className="px-10 py-6">Contact / Link</th>
                <th className="px-10 py-6">Requested On</th>
                <th className="px-10 py-6 text-center">Decisions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pending.map(req => (
                <tr key={req.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">
                           {(req.userData?.name || 'U').charAt(0)}
                        </div>
                        <div>
                           <p className="font-black text-slate-900">{req.userData?.name || 'Unknown'}</p>
                           <p className="text-[10px] font-black text-slate-400 uppercase">{req.id}</p>
                        </div>
                     </div>
                  </td>
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100 w-fit">
                        {getRoleIcon(req.role)}
                        {req.role}
                     </div>
                  </td>
                  <td className="px-10 py-8">
                     <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-700 flex items-center gap-2"> {req.userData?.email || 'N/A'}</p>
                        <p className="text-sm font-bold text-slate-700 flex items-center gap-2"> {req.userData?.phone || 'N/A'}</p>
                     </div>
                  </td>
                  <td className="px-10 py-8">
                     <p className="text-sm font-black text-slate-900">{req.requestDate}</p>
                     <p className="text-[10px] font-black text-slate-400 uppercase">{req.requestTime}</p>
                  </td>
                  <td className="px-10 py-8">
                     <div className="flex items-center justify-center gap-3">
                        <button onClick={() => handleApprove(req.id)} className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm border border-emerald-100 active:scale-90"><CheckCircle2 size={20}/></button>
                        <button onClick={() => setRejectingReq(req)} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100 active:scale-90"><XCircle size={20}/></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pending.length === 0 && (
            <div className="py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.3em] flex flex-col items-center gap-4">
                <ShieldCheck size={64} />
                <p>Registry node clean • No pending requests</p>
            </div>
          )}
        </div>
      </div>

      {showDownloadModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowDownloadModal(false)} />
          <div className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300">
            <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Download className="text-blue-600" />
              {isHindi ? 'फॉर्मेट चुनें' : 'Select Format'}
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <button onClick={() => executeDownload('CSV')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-blue-50 rounded-2xl transition-all group">
                <div className="flex items-center gap-4">
                  <Table className="text-blue-500" />
                  <span className="font-black text-slate-700">CSV Spreadsheet</span>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-blue-500" />
              </button>
              <button onClick={() => executeDownload('XLSX')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-emerald-50 rounded-2xl transition-all group">
                <div className="flex items-center gap-4">
                  <FileSpreadsheet className="text-emerald-500" />
                  <span className="font-black text-slate-700">Excel (XLSX)</span>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-emerald-500" />
              </button>
              <button onClick={() => executeDownload('PDF')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-red-50 rounded-2xl transition-all group">
                <div className="flex items-center gap-4">
                  <FileText className="text-red-500" />
                  <span className="font-black text-slate-700">Portable Document (PDF)</span>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-red-500" />
              </button>
              <button onClick={() => executeDownload('JSON')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-purple-50 rounded-2xl transition-all group">
                <div className="flex items-center gap-4">
                  <FileJson className="text-purple-500" />
                  <span className="font-black text-slate-700">JSON Archive</span>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-purple-500" />
              </button>
            </div>
            <button onClick={() => setShowDownloadModal(false)} className="w-full mt-6 py-4 text-slate-400 font-black uppercase text-xs tracking-widest hover:text-slate-600 transition-all">Cancel</button>
          </div>
        </div>
      )}

      {rejectingReq && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setRejectingReq(null)} />
          <form onSubmit={handleRejectSubmit} className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100">
                <AlertTriangle size={40} className="animate-bounce" />
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">Reject Request?</h3>
             <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">Provide reason for rejection.</p>
             <textarea 
               autoFocus
               value={reason}
               onChange={e => setReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-6 h-32 resize-none shadow-inner" 
               placeholder="Enter reason..."
             />
             <div className="flex gap-4">
                <button type="button" onClick={() => setRejectingReq(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200">Abort</button>
                <button 
                  type="submit"
                  disabled={!reason.trim()}
                  className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl disabled:opacity-50"
                >
                  Confirm
                </button>
             </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminUserApprovals;
