
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Users, Search, Edit3, ShieldCheck, 
  FlaskConical, ShoppingCart, UserCheck, AlertTriangle, EyeOff, 
  CheckCircle2, Fingerprint, Lock, Stethoscope, Download, Plus, ArrowLeft,
  Table, FileSpreadsheet, FileText, FileJson, ChevronRight
} from 'lucide-react';
import { UserRole, User } from '../../types';

const AdminUserManagement: React.FC = () => {
  const { doctors = [], patients = [], addLog, updateUser, users = [] } = useData();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'ALL'>('ALL');
  const [disablingUser, setDisablingUser] = useState<User | null>(null);
  const [disableReason, setDisableReason] = useState('');
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const isHindi = lang === 'hi';

  const staff = useMemo(() => {
    const patientUsers = (patients || []).map(p => ({ 
      id: p.id, 
      name: p.name, 
      email: p.email || '', 
      role: UserRole.PATIENT, 
      status: 'AVAILABLE' as const, 
      disabledInfo: p.disabledInfo 
    }));
    const doctorUsers = (doctors || []).map(d => ({ ...d }));
    const otherUsers = (users || []).filter(u => u && u.role !== UserRole.PATIENT && u.role !== UserRole.DOCTOR);
    return [...doctorUsers, ...patientUsers, ...otherUsers];
  }, [doctors, patients, users]);

  const filtered = staff.filter(u => {
    const matchesSearch = (u.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || (u.id || '').includes(searchTerm);
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleToggleDisable = () => {
    if (!disablingUser) return;
    const isCurrentlyDisabled = disablingUser.disabledInfo?.active;
    updateUser({ 
      id: disablingUser.id, 
      disabledInfo: {
        active: !isCurrentlyDisabled,
        disabledBy: 'Root Admin',
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        reason: disableReason
      }
    });
    addLog(`System Account ${disablingUser.id} ${isCurrentlyDisabled ? 'Enabled' : 'Disabled'} by Root Admin`, 'Security Hub');
    setDisablingUser(null);
    setDisableReason('');
  };

  const handleViewDetail = (u: any) => {
    if (u.role === UserRole.DOCTOR) navigate(`/admin/doctor/${u.id}`);
    else if (u.role === UserRole.PATIENT) navigate(`/admin/patient/${u.id}`);
    else navigate(`/admin/user/${u.id}`);
  };

  const executeDownload = (format: 'PDF' | 'XLSX' | 'CSV' | 'JSON') => {
    if (filtered.length === 0) {
      alert(isHindi ? 'निर्यात करने के लिए कोई डेटा नहीं है' : 'No data to export');
      return;
    }

    const dataToExport = filtered.map(u => ({
      ID: u.id,
      Name: u.name,
      Email: u.email,
      Role: u.role,
      Status: u.disabledInfo?.active ? 'Disabled' : 'Active'
    }));

    let blob: Blob;
    let fileName = `User_Registry.${format.toLowerCase()}`;

    if (format === 'JSON') {
      blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    } else if (format === 'CSV' || format === 'XLSX' || format === 'PDF') {
      const headers = Object.keys(dataToExport[0] || {}).join(',');
      const rows = dataToExport.map(row => Object.values(row).join(',')).join('\n');
      blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
      if (format === 'PDF') fileName = `User_Registry.csv`;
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

  const getRoleIcon = (role: UserRole) => {
    switch(role) {
      case UserRole.DOCTOR: return <Stethoscope size={18} />;
      case UserRole.LAB_TECH: return <FlaskConical size={18} />;
      case UserRole.PHARMACIST: return <ShoppingCart size={18} />;
      case UserRole.RECEPTIONIST: return <UserCheck size={18} />;
      default: return <Fingerprint size={18} />;
    }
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
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'संपूर्ण यूजर कंट्रोल' : 'Unified User Control'}</h1>
            <p className="text-slate-500 font-bold">{isHindi ? 'सभी अस्पताल स्टाफ और एक्सेस पर नियंत्रण' : 'Security nexus for all clinical and operational node identities'}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowDownloadModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-black hover:bg-slate-50 transition-all shadow-sm"
          >
            <Download size={20} /> {isHindi ? 'डाउनलोड' : 'Download'}
          </button>
          <button 
            onClick={() => navigate('/admin/user/new')}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-black hover:bg-blue-700 transition-all shadow-lg"
          >
            <Plus size={20} /> {isHindi ? 'नया यूजर' : 'Add User'}
          </button>
        </div>
      </div>

      <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm shrink-0 overflow-x-auto scrollbar-hide mb-8">
        {['ALL', UserRole.ADMIN, UserRole.DOCTOR, UserRole.PATIENT, UserRole.LAB_TECH, UserRole.PHARMACIST, UserRole.RECEPTIONIST].map(r => (
          <button
            key={r}
            onClick={() => setRoleFilter(r as any)}
            className={`px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
              roleFilter === r ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
          <div className="relative max-w-md w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'नाम, आईडी या ईमेल से खोजें...' : 'Search identities...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-white rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-sm outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-10 py-6">{isHindi ? 'यूजर नोड' : 'User Node'}</th>
                <th className="px-10 py-6">{isHindi ? 'भूमिका' : 'Hierarchy'}</th>
                <th className="px-10 py-6">{isHindi ? 'संपर्क' : 'Auth Email'}</th>
                <th className="px-10 py-6 text-center">{isHindi ? 'एक्सेस' : 'Auth State'}</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black group-hover:scale-110 transition-transform">
                           {u.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                           <button 
                             onClick={() => handleViewDetail(u)}
                             className="font-black text-slate-900 hover:text-blue-600 transition-colors text-left"
                           >
                             {u.name}
                           </button>
                           <p className="text-[10px] font-black text-slate-400 uppercase">UID: {u.id}</p>
                        </div>
                     </div>
                  </td>
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1.5 rounded-xl w-fit border border-indigo-100 shadow-sm shadow-indigo-100/50">
                        {getRoleIcon(u.role)}
                        {u.role}
                     </div>
                  </td>
                  <td className="px-10 py-8 font-bold text-slate-500 text-sm">{u.email}</td>
                  <td className="px-10 py-8 text-center">
                     <div className="flex items-center justify-center gap-2">
                        <div className={`w-2 h-2 rounded-full shadow-lg ${u.disabledInfo?.active ? 'bg-red-500 shadow-red-500/40' : 'bg-emerald-50 shadow-emerald-500/40'}`} />
                        <span className="text-[10px] font-black text-slate-900 uppercase">{u.disabledInfo?.active ? 'SUSPENDED' : 'AUTHORIZED'}</span>
                     </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => navigate(`/admin/user/${u.id}/edit`)} className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-sm active:scale-90"><Edit3 size={18}/></button>
                      <button onClick={() => setDisablingUser(u)} className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-red-500 transition-all shadow-sm active:scale-90"><EyeOff size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

      {disablingUser && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingUser(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-red-100">
                <Lock size={48} className="animate-bounce" />
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">{disablingUser.disabledInfo?.active ? 'Restore Identity?' : 'Suspend Identity?'}</h3>
             <p className="text-sm font-bold text-slate-500 mb-10 leading-relaxed">{isHindi ? 'परिवर्तन के लिए एक प्रशासनिक कारण प्रदान करें।' : 'Provide an administrative justification for changing this account state.'}</p>
             <textarea 
               autoFocus
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-8 h-32 resize-none shadow-inner" 
               placeholder="Audit reason..."
             />
             <div className="flex gap-4">
                <button onClick={() => setDisablingUser(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">Abort</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleToggleDisable} 
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-red-100 disabled:opacity-50"
                >
                  {disablingUser.disabledInfo?.active ? 'Restore' : 'Suspend'}
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUserManagement;
