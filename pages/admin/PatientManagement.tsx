
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Search, Edit3, EyeOff, Eye, UserPlus, AlertTriangle, CheckCircle2, Download, ArrowLeft, Table, FileSpreadsheet, FileText, FileJson, ChevronRight } from 'lucide-react';
import { Patient, DisabledInfo } from '../../types';

const PatientManagement: React.FC = () => {
  const { patients, addPatient, updatePatient, addLog } = useData();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [disablingPat, setDisablingPat] = useState<Patient | null>(null);
  const [disableReason, setDisableReason] = useState('');
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const isHindi = lang === 'hi';

  const [formData, setFormData] = useState<Partial<Patient>>({
    name: '', age: 0, gender: 'MALE', bloodGroup: 'A+', phone: '', address: '', status: 'OUTPATIENT'
  });

  const filtered = patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.includes(searchTerm));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPatient) {
      updatePatient({ ...editingPatient, ...formData } as Patient);
      addLog(`Patient ${editingPatient.name} records modified by Admin`, 'System Admin');
    } else {
      const newPat = { id: `P${Date.now().toString().slice(-3)}`, ...formData, lastVisit: new Date().toISOString().split('T')[0] } as Patient;
      addPatient(newPat);
      addLog(`New Patient Profile Provisioned: ${newPat.name}`, 'System Admin');
    }
    setIsModalOpen(false);
    setEditingPatient(null);
  };

  const handleToggleDisable = () => {
    if (!disablingPat) return;
    const isCurrentlyDisabled = disablingPat.disabledInfo?.active;
    const dInfo: DisabledInfo = {
      disabledBy: "Administrator Principal",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: !isCurrentlyDisabled
    };
    updatePatient({ ...disablingPat, disabledInfo: dInfo });
    addLog(`Patient Account ${disablingPat.id} ${isCurrentlyDisabled ? 'Enabled' : 'Disabled'} by Admin`, 'System Auth');
    setDisablingPat(null);
    setDisableReason('');
  };

  const executeDownload = (format: 'PDF' | 'XLSX' | 'CSV' | 'JSON') => {
    if (filtered.length === 0) {
      alert(isHindi ? 'निर्यात करने के लिए कोई डेटा नहीं है' : 'No data to export');
      return;
    }

    const dataToExport = filtered.map(p => ({
      ID: p.id,
      Name: p.name,
      Age: p.age,
      Gender: p.gender,
      Blood: p.bloodGroup,
      Phone: p.phone,
      Status: p.status,
      LastVisit: p.lastVisit
    }));

    let blob: Blob;
    let fileName = `Patient_Registry.${format.toLowerCase()}`;

    if (format === 'JSON') {
      blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    } else if (format === 'CSV' || format === 'XLSX' || format === 'PDF') {
      const headers = Object.keys(dataToExport[0] || {}).join(',');
      const rows = dataToExport.map(row => Object.values(row).join(',')).join('\n');
      blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
      if (format === 'PDF') fileName = `Patient_Registry.csv`;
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
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('admin.managePatients')}</h1>
            <p className="text-slate-500 font-bold">{isHindi ? 'सभी मरीजों के रिकॉर्ड को प्रबंधित करें' : 'Coordinate patient lifecycle and health record nodes'}</p>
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
            onClick={() => { setEditingPatient(null); setFormData({ name: '', age: 0, gender: 'MALE', phone: '', status: 'OUTPATIENT', bloodGroup: 'A+', address: '' }); setIsModalOpen(true); }}
            className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
          >
            <UserPlus size={20} />
            <span>{t('admin.addPatient')}</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
          <div className="relative max-w-md w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'नाम या आईडी से खोजें...' : 'Search clinical residents...'}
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
                <th className="px-10 py-6">{isHindi ? 'मरीज' : 'Resident Node'}</th>
                <th className="px-10 py-6">{isHindi ? 'संपर्क' : 'Contact Link'}</th>
                <th className="px-10 py-6">{isHindi ? 'स्थिति' : 'Clinical Status'}</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className={`hover:bg-slate-50/50 transition-colors ${p.disabledInfo?.active ? 'opacity-40 bg-slate-50/30' : ''}`}>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner ${p.disabledInfo?.active ? 'bg-slate-200 text-slate-400' : 'bg-indigo-50 text-indigo-600'}`}>
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <button 
                          onClick={() => navigate(`/admin/patient/${p.id}`)}
                          className={`font-black text-slate-900 hover:text-blue-600 transition-colors text-left block ${p.disabledInfo?.active ? 'line-through' : ''}`}
                        >
                          {p.name}
                        </button>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {p.id} • {p.age} Y • {p.bloodGroup}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-600">{p.phone}</td>
                  <td className="px-10 py-8">
                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${p.status === 'CRITICAL' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => { setEditingPatient(p); setFormData(p); setIsModalOpen(true); }} className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-sm active:scale-90"><Edit3 size={18} /></button>
                      <button onClick={() => setDisablingPat(p)} className={`p-3 bg-white border border-slate-100 rounded-xl transition-all shadow-sm active:scale-90 ${p.disabledInfo?.active ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}>
                        {p.disabledInfo?.active ? <Eye size={18}/> : <EyeOff size={18}/>}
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
          <form onSubmit={handleSubmit} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-300 space-y-8">
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{editingPatient ? 'Update Profile' : 'Provision Resident'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" required />
                <input type="text" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" required />
                <input type="number" placeholder="Age" value={formData.age || ''} onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" required />
                <select value={formData.bloodGroup} onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-black outline-none cursor-pointer">
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
                <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as any})} className="w-full p-4 bg-slate-50 rounded-2xl font-black outline-none cursor-pointer">
                    <option value="OUTPATIENT">OUTPATIENT</option>
                    <option value="INPATIENT">INPATIENT</option>
                    <option value="CRITICAL">CRITICAL (TRIAGE)</option>
                </select>
                <textarea placeholder="Home Address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="md:col-span-2 w-full p-5 bg-slate-50 rounded-[1.5rem] font-bold outline-none h-24 resize-none" />
            </div>
            <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3">
              <CheckCircle2 size={24}/> {editingPatient ? 'Save Data' : 'Authorize Node'}
            </button>
          </form>
        </div>
      )}

      {disablingPat && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingPat(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-red-100">
                <AlertTriangle size={48} className="animate-bounce" />
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">{disablingPat.disabledInfo?.active ? 'Restore?' : 'Archive?'}</h3>
             <p className="text-sm font-bold text-slate-400 mb-10 leading-relaxed">Provide an official justification for state change.</p>
             <textarea autoFocus value={disableReason} onChange={(e) => setDisableReason(e.target.value)} className="w-full p-5 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-8 h-32 resize-none" placeholder="Audit notes..." />
             <div className="flex gap-4">
                <button onClick={() => setDisablingPat(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">Abort</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleToggleDisable} 
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all ${disablingPat.disabledInfo?.active ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-red-600 text-white shadow-red-100'}`}
                >
                  Confirm Change
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientManagement;
