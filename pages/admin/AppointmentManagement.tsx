
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Calendar, Clock, CheckCircle2, XCircle, Trash2, AlertTriangle, Check, X, Download, ArrowLeft, Table, FileSpreadsheet, FileText, FileJson, ChevronRight } from 'lucide-react';
import { Appointment } from '../../types';

const AppointmentManagement: React.FC = () => {
  const { appointments, updateAppointment, deleteAppointment, addLog } = useData();
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [confirmAction, setConfirmAction] = useState<{ type: 'ACCEPT' | 'REJECT' | 'DELETE', apt: Appointment } | null>(null);
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const isHindi = lang === 'hi';

  const handleStatusUpdate = (apt: Appointment, status: 'SCHEDULED' | 'REJECTED') => {
    updateAppointment({ ...apt, status });
    addLog(`Appointment ${status === 'SCHEDULED' ? 'Confirmed' : 'Rejected'} for Patient ${apt.patientId}`, 'Administrator');
    setConfirmAction(null);
  };

  const executeDownload = (format: 'PDF' | 'XLSX' | 'CSV' | 'JSON') => {
    if (appointments.length === 0) {
      alert(isHindi ? 'निर्यात करने के लिए कोई डेटा नहीं है' : 'No data to export');
      return;
    }

    const dataToExport = appointments.map(a => ({
      ID: a.id,
      Patient: a.patientId,
      Doctor: a.doctorName,
      Date: a.date,
      Time: a.time,
      Status: a.status
    }));

    let blob: Blob;
    let fileName = `Appointment_Registry.${format.toLowerCase()}`;

    if (format === 'JSON') {
      blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    } else if (format === 'CSV' || format === 'XLSX' || format === 'PDF') {
      const headers = Object.keys(dataToExport[0] || {}).join(',');
      const rows = dataToExport.map(row => Object.values(row).join(',')).join('\n');
      blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
      if (format === 'PDF') fileName = `Appointment_Registry.csv`;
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
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-slate-50 border border-slate-100 text-slate-400 hover:text-blue-600 hover:bg-white rounded-2xl transition-all shadow-sm group"
          >
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">{t('admin.manageApts')}</h2>
            <p className="text-slate-500 font-bold">Review and authorize pending booking requests</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowDownloadModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-black hover:bg-slate-50 transition-all shadow-sm"
          >
            <Download size={20} /> {isHindi ? 'डाउनलोड' : 'Download'}
          </button>
          <div className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-black text-xs uppercase tracking-widest border border-blue-100">
            {appointments.filter(a => a.status === 'PENDING').length} Pending
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-8 py-5">{t('dashboard.stats.appointments')}</th>
                <th className="px-8 py-5">{t('common.details')}</th>
                <th className="px-8 py-5">{t('common.status')}</th>
                <th className="px-8 py-5 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <p className="font-black text-slate-900">{apt.date}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{apt.time}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => navigate(`/admin/appointment/${apt.id}`)}
                      className="font-black text-slate-700 hover:text-blue-600 transition-colors text-left"
                    >
                      {apt.doctorName}
                    </button>
                    <p className="text-xs text-slate-400 font-bold">Patient: {apt.patientId}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 w-fit border-2 ${
                      apt.status === 'SCHEDULED' || apt.status === 'ACCEPTED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      apt.status === 'PENDING' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-red-50 text-red-600 border-red-100'
                    }`}>
                      {apt.status === 'PENDING' ? <Clock size={12} /> : (apt.status === 'SCHEDULED' || apt.status === 'ACCEPTED') ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => navigate(`/admin/appointment/${apt.id}/edit`)} className="p-3 bg-white border border-slate-100 text-blue-600 rounded-2xl hover:bg-blue-50 transition-all"><X size={20}/></button>
                      <button 
                        onClick={() => setConfirmAction({ type: 'DELETE', apt })}
                        className="p-3 bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all"
                      >
                        <Trash2 size={20} />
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

      {confirmAction && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setConfirmAction(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 text-center animate-in zoom-in-95 border border-slate-100">
            <div className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-xl ${confirmAction.type === 'DELETE' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
              <AlertTriangle size={48} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4">Are you sure?</h3>
            <p className="text-sm font-bold text-slate-400 mb-10 leading-relaxed">This action cannot be undone.</p>
            <div className="flex gap-4">
              <button onClick={() => setConfirmAction(null)} className="flex-1 py-5 bg-slate-100 rounded-2xl font-black text-slate-600">Cancel</button>
              <button 
                onClick={() => {
                  if (confirmAction.type === 'DELETE') deleteAppointment(confirmAction.apt.id);
                  setConfirmAction(null);
                }} 
                className="flex-1 py-5 rounded-2xl font-black text-white bg-red-600 shadow-xl"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentManagement;
