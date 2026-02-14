
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Plus, Search, Edit3, X, UserPlus, Stethoscope, MapPin, AlertTriangle, Eye, EyeOff, CheckCircle2, Download, ArrowLeft, Table, FileSpreadsheet, FileText, FileJson, ChevronRight } from 'lucide-react';
import { User, UserRole, Department, DisabledInfo } from '../../types';

const DoctorManagement: React.FC = () => {
  const { doctors, addDoctor, updateDoctor, departments, addLog } = useData();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<User | null>(null);
  const [disablingDoc, setDisablingDoc] = useState<User | null>(null);
  const [disableReason, setDisableReason] = useState('');
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const isHindi = lang === 'hi';

  const [formData, setFormData] = useState<Partial<User>>({
    name: '', email: '', department: 'GENERAL_PHYSICIAN', location: '', experience: '', role: UserRole.DOCTOR, consultationFee: 500, status: 'AVAILABLE'
  });

  const filtered = doctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.department?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDoc) {
      updateDoctor({ ...editingDoc, ...formData } as User);
      addLog(`Doctor ${editingDoc.name} updated by Administrator`, 'System Admin');
    } else {
      const newDoc = { id: `DOC-${Date.now().toString().slice(-4)}`, ...formData, role: UserRole.DOCTOR } as User;
      addDoctor(newDoc);
      addLog(`New Doctor Registered: ${newDoc.name}`, 'System Admin');
    }
    setIsModalOpen(false);
    setEditingDoc(null);
    setFormData({ name: '', email: '', department: 'GENERAL_PHYSICIAN', location: '', experience: '', role: UserRole.DOCTOR, consultationFee: 500, status: 'AVAILABLE' });
  };

  const handleToggleDisable = () => {
    if (!disablingDoc) return;
    const isCurrentlyDisabled = disablingDoc.disabledInfo?.active;
    const dInfo: DisabledInfo = {
      disabledBy: "Administrator Principal",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: !isCurrentlyDisabled
    };
    updateDoctor({ ...disablingDoc, disabledInfo: dInfo });
    addLog(`Doctor Account ${disablingDoc.id} ${isCurrentlyDisabled ? 'Enabled' : 'Disabled'} by Admin`, 'System Auth');
    setDisablingDoc(null);
    setDisableReason('');
  };

  const executeDownload = (format: 'PDF' | 'XLSX' | 'CSV' | 'JSON') => {
    if (filtered.length === 0) {
      alert(isHindi ? 'निर्यात करने के लिए कोई डेटा नहीं है' : 'No data to export');
      return;
    }

    const dataToExport = filtered.map(d => ({
      ID: d.id,
      Name: d.name,
      Email: d.email,
      Dept: d.department,
      Experience: d.experience,
      Fee: d.consultationFee,
      Status: d.disabledInfo?.active ? 'Disabled' : 'Active'
    }));

    let blob: Blob;
    let fileName = `Doctor_Specialists.${format.toLowerCase()}`;

    if (format === 'JSON') {
      blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    } else if (format === 'CSV' || format === 'XLSX' || format === 'PDF') {
      const headers = Object.keys(dataToExport[0] || {}).join(',');
      const rows = dataToExport.map(row => Object.values(row).join(',')).join('\n');
      blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
      if (format === 'PDF') fileName = `Doctor_Specialists.csv`;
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
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'डॉक्टर प्रबंधन केंद्र' : 'Doctor Management Center'}</h1>
            <p className="text-slate-500 font-bold">{isHindi ? 'अस्पताल के विशेषज्ञों और उनकी उपलब्धता को नियंत्रित करें' : 'Oversee hospital specialists, department allocation, and status control'}</p>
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
            onClick={() => { setEditingDoc(null); setFormData({ name: '', email: '', department: 'GENERAL_PHYSICIAN', location: '', experience: '', role: UserRole.DOCTOR, consultationFee: 500 }); setIsModalOpen(true); }}
            className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
          >
            <UserPlus size={20} />
            <span>{isHindi ? 'नया डॉक्टर' : 'Add Doctor'}</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
          <div className="relative max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'नाम या विभाग से खोजें...' : 'Search specialists...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-white rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all shadow-sm outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">{isHindi ? 'विशेषज्ञ विवरण' : 'Specialist Details'}</th>
                <th className="px-10 py-6">{isHindi ? 'विभाग' : 'Department'}</th>
                <th className="px-10 py-6">{isHindi ? 'परामर्श शुल्क' : 'Clinical Fee'}</th>
                <th className="px-10 py-6">{isHindi ? 'स्थिति' : 'Status'}</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((doc) => (
                <tr key={doc.id} className={`hover:bg-slate-50/50 transition-colors ${doc.disabledInfo?.active ? 'opacity-40 bg-slate-50/30' : ''}`}>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner transition-all ${doc.disabledInfo?.active ? 'bg-slate-200 text-slate-400' : 'bg-blue-50 text-blue-600'}`}>
                        {doc.name.charAt(4)}
                      </div>
                      <div>
                        <button 
                          onClick={() => navigate(`/admin/doctor/${doc.id}`)}
                          className={`font-black text-slate-900 hover:text-blue-600 transition-colors text-left block ${doc.disabledInfo?.active ? 'line-through' : ''}`}
                        >
                          {doc.name}
                        </button>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">EXP: {doc.experience} • ID: {doc.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                      {t(`depts.${doc.department}`)}
                    </span>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-900 text-lg">₹{doc.consultationFee || 500}</td>
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${doc.status === 'AVAILABLE' && !doc.disabledInfo?.active ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <span className="text-xs font-black text-slate-600 uppercase tracking-tighter">{doc.disabledInfo?.active ? 'DISABLED' : doc.status}</span>
                     </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => { setEditingDoc(doc); setFormData(doc); setIsModalOpen(true); }} className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-sm active:scale-90"><Edit3 size={18} /></button>
                      <button onClick={() => setDisablingDoc(doc)} className={`p-3 bg-white border border-slate-100 rounded-xl transition-all shadow-sm active:scale-90 ${doc.disabledInfo?.active ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}>
                        {doc.disabledInfo?.active ? <Eye size={18}/> : <EyeOff size={18}/>}
                      </button>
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

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleSubmit} className="relative bg-white w-full max-w-4xl rounded-[3.5rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-300 flex flex-col gap-10 scrollbar-hide border border-white/20">
            <div className="flex justify-between items-center border-b border-slate-100 pb-8">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-blue-50 text-blue-600 rounded-3xl shadow-inner"><Stethoscope size={32} /></div>
                <div>
                   <h2 className="text-4xl font-black text-slate-900 tracking-tight">{editingDoc ? (isHindi ? 'प्रोफ़ाइल अपडेट करें' : 'Modify doctor Node') : (isHindi ? 'नया डॉक्टर' : 'Register New Doctor')}</h2>
                </div>
              </div>
              <button type="button" onClick={() => setIsModalOpen(false)} className="p-4 hover:bg-slate-50 rounded-2xl transition-colors"><X size={24} /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input name="name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                  <input name="email" type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 transition-all outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
                  <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value as Department})} className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none cursor-pointer">
                    {departments.map(d => <option key={d} value={d}>{t(`depts.${d}`)}</option>)}
                  </select>
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Experience</label>
                    <input value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} placeholder="e.g. 12 Years" className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Fee</label>
                    <input type="number" value={formData.consultationFee} onChange={e => setFormData({...formData, consultationFee: parseInt(e.target.value)})} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
               </div>
               <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                    <input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full pl-12 pr-6 py-5 bg-slate-50 rounded-2xl font-bold outline-none" />
                  </div>
               </div>
            </div>
            
            <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-4 group">
              <CheckCircle2 size={24} />
              {editingDoc ? 'Save Changes' : 'Authorize New Doctor'}
            </button>
          </form>
        </div>
      )}

      {disablingDoc && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingDoc(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-red-100">
                <AlertTriangle size={48} className="animate-bounce" />
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">{disablingDoc.disabledInfo?.active ? 'Enable doctor?' : 'Suspend doctor?'}</h3>
             <p className="text-sm font-bold text-slate-400 mb-10 leading-relaxed">Provide an official audit reason for changing account state.</p>
             <textarea 
               autoFocus
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-8 h-32 resize-none shadow-inner" 
               placeholder="Audit justification..."
             />
             <div className="flex gap-4">
                <button onClick={() => setDisablingDoc(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest">Abort</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleToggleDisable} 
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all disabled:opacity-50 ${disablingDoc.disabledInfo?.active ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-red-600 text-white shadow-red-100'}`}
                >
                  {disablingDoc.disabledInfo?.active ? 'Restore' : 'Suspend'}
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorManagement;
