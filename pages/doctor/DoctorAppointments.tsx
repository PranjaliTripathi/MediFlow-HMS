
import React, { useState, useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { User, Appointment, Patient, UserRole } from '../../types';
import { 
  Calendar, Clock, Check, X, Search, Filter, 
  ChevronRight, ArrowRight, User as UserIcon, AlertCircle,
  Stethoscope, FlaskConical, Monitor, Baby, Cross, HeartPulse,
  MapPin, UserCheck, ShieldAlert, ArrowLeft, Send, History, ClipboardList, Info,
  RefreshCw, Edit3
} from 'lucide-react';
import DoctorPatients from './DoctorPatients';

const DoctorAppointments: React.FC<{ currentUser: User }> = ({ currentUser }) => {
  const { appointments, patients, doctors, updateAppointment, addLog, addNotification } = useData();
  const { t, lang } = useLanguage();
  
  const [filter, setFilter] = useState<'ACCEPTED' | 'PENDING' | 'SERVICES'>('ACCEPTED');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [selectedPatientForDetail, setSelectedPatientForDetail] = useState<string | null>(null);
  const [confirmingApt, setConfirmingApt] = useState<Appointment | null>(null);
  const [rejectingApt, setRejectingApt] = useState<Appointment | null>(null);
  
  const [confirmData, setConfirmData] = useState({
    location: 'Consultation Room 102',
    date: '',
    time: '',
    transferTo: ''
  });
  
  const [rejectReason, setRejectReason] = useState('');

  const doctorApts = useMemo(() => 
    appointments.filter(a => a.doctorId === currentUser.id || a.doctorId === 'SYSTEM_POOL'), 
  [appointments, currentUser.id]);

  const filtered = useMemo(() => {
    return doctorApts.filter(a => {
      const matchesSearch = (a.patientId || '').toLowerCase().includes(searchTerm.toLowerCase()) || (a.type || '').toLowerCase().includes(searchTerm.toLowerCase());
      if (filter === 'PENDING') return a.status === 'PENDING' && matchesSearch;
      if (filter === 'ACCEPTED') return (a.status === 'ACCEPTED' || a.status === 'SCHEDULED') && matchesSearch;
      if (filter === 'SERVICES') return a.serviceCategory !== 'DOCTOR' && matchesSearch;
      return matchesSearch;
    });
  }, [doctorApts, filter, searchTerm]);

  const handleFinalConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmingApt) return;

    const updatedApt: Appointment = {
      ...confirmingApt,
      status: 'ACCEPTED',
      location: confirmData.location,
      date: confirmData.date || confirmingApt.date,
      time: confirmData.time || confirmingApt.time,
      doctorId: confirmData.transferTo || confirmingApt.doctorId
    };

    updateAppointment(updatedApt);
    addLog(`Appointment ${confirmingApt.id} accepted by ${currentUser.name}`, 'Clinical Node');
    
    addNotification({
      id: `N-${Date.now()}`,
      userId: confirmingApt.patientId,
      title: lang === 'hi' ? 'अपॉइंटमेंट कन्फर्म' : 'Appointment Confirmed',
      message: lang === 'hi' 
        ? `डॉ. ${currentUser.name} ने आपका अपॉइंटमेंट कन्फर्म कर दिया है। स्थान: ${confirmData.location}` 
        : `Dr. ${currentUser.name} confirmed your appointment. Location: ${confirmData.location}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'SUCCESS'
    });

    setConfirmingApt(null);
    setSelectedPatientForDetail(null);
    setConfirmData({ location: 'Consultation Room 102', date: '', time: '', transferTo: '' });
  };

  const handleFinalReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingApt || !rejectReason.trim()) return;

    const updatedApt: Appointment = {
      ...rejectingApt,
      status: 'REJECTED',
      rejectReason: rejectReason
    };

    updateAppointment(updatedApt);
    addLog(`Appointment ${rejectingApt.id} rejected. Reason: ${rejectReason}`, 'Clinical Node');
    
    addNotification({
      id: `N-REJ-${Date.now()}`,
      userId: rejectingApt.patientId,
      title: lang === 'hi' ? 'अपॉइंटमेंट अस्वीकार' : 'Appointment Rejected',
      message: `${lang === 'hi' ? 'कारण' : 'Reason'}: ${rejectReason}`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'ALERT'
    });

    setRejectingApt(null);
    setSelectedPatientForDetail(null);
    setRejectReason('');
  };

  const ServiceIcon = ({ category }: { category?: string }) => {
    switch(category) {
      case 'CHECKUP': return <HeartPulse className="text-blue-500" />;
      case 'LABTEST': return <FlaskConical className="text-purple-500" />;
      case 'RADIOLOGY': return <Monitor className="text-indigo-500" />;
      case 'MOTHERCHILD': return <Baby className="text-rose-500" />;
      case 'NURSING': return <Stethoscope className="text-emerald-500" />;
      case 'CRITICAL': return <Cross className="text-red-500" />;
      default: return <Calendar className="text-blue-500" />;
    }
  };

  if (selectedPatientForDetail) {
    return (
      <div className="space-y-6">
        <button 
          onClick={() => setSelectedPatientForDetail(null)}
          className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all mb-4"
        >
          <ArrowLeft size={16} /> {lang === 'hi' ? 'वापस कतार में जाएं' : 'Back to Queue'}
        </button>
        <div className="bg-white rounded-[3rem] p-1 shadow-sm border border-slate-100 overflow-hidden">
           <DoctorPatients currentUser={currentUser} forcedPatientId={selectedPatientForDetail} />
        </div>
        
        {/* Action Panel for Detail View */}
        <div className="mt-10 p-8 bg-slate-900 rounded-[3rem] text-white shadow-2xl space-y-6 animate-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black flex items-center gap-3"><ShieldAlert className="text-blue-400" /> Action Node</h3>
          </div>
          <div className="flex flex-wrap gap-4">
             {filter === 'PENDING' ? (
               <>
                 <button onClick={() => setConfirmingApt(appointments.find(a => a.patientId === selectedPatientForDetail && a.status === 'PENDING') || null)} className="flex-1 min-w-[200px] py-4 bg-emerald-600 rounded-2xl font-black">Accept</button>
                 <button onClick={() => setRejectingApt(appointments.find(a => a.patientId === selectedPatientForDetail && a.status === 'PENDING') || null)} className="flex-1 min-w-[200px] py-4 bg-red-600 rounded-2xl font-black">Reject</button>
               </>
             ) : (
               <button onClick={() => setSelectedPatientForDetail(null)} className="w-full py-4 bg-white/10 rounded-2xl font-black">Back to List</button>
             )}
          </div>
        </div>

        {confirmingApt && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setConfirmingApt(null)} />
            <form onSubmit={handleFinalConfirm} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 space-y-6">
              <h3 className="text-2xl font-black">Verify Node Allocation</h3>
              <div className="space-y-4">
                <select 
                  value={confirmData.location}
                  onChange={e => setConfirmData({...confirmData, location: e.target.value})}
                  className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-none outline-none"
                >
                  <option value="Consultation Room 102">Room 102</option>
                  <option value="Teleconsult">Online Teleconsult</option>
                </select>
                <div className="grid grid-cols-2 gap-4">
                  <input type="date" className="p-4 bg-slate-50 rounded-2xl" onChange={e => setConfirmData({...confirmData, date: e.target.value})} />
                  <input type="time" className="p-4 bg-slate-50 rounded-2xl" onChange={e => setConfirmData({...confirmData, time: e.target.value})} />
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black">Sync Schedule</button>
            </form>
          </div>
        )}

        {rejectingApt && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setRejectingApt(null)} />
            <form onSubmit={handleFinalReject} className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 space-y-6">
              <h3 className="text-2xl font-black">Audit Reject</h3>
              <textarea required value={rejectReason} onChange={e => setRejectReason(e.target.value)} className="w-full p-4 bg-slate-50 rounded-2xl h-32" placeholder="Reason..." />
              <button type="submit" className="w-full py-4 bg-red-600 text-white rounded-2xl font-black">Reject Node</button>
            </form>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('doctor.appointments.title')}</h1>
          <p className="text-slate-500 font-bold">{t('doctor.appointments.subtitle')}</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm shrink-0">
          {[
            { id: 'ACCEPTED', label: t('doctor.appointments.confirmed') },
            { id: 'PENDING', label: t('doctor.appointments.pending') },
            { id: 'SERVICES', label: t('doctor.appointments.services') }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center gap-4">
           <div className="relative flex-1 max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder={t('common.search')} 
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
                    <th className="px-10 py-6">{lang === 'hi' ? 'मरीज और सेवा' : 'Patient & Service'}</th>
                    <th className="px-10 py-6">{lang === 'hi' ? 'समय' : 'Schedule'}</th>
                    <th className="px-10 py-6 text-center">Status</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                 {filtered.map(apt => (
                    <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-10 py-8">
                          <div className="flex items-center gap-5">
                             <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shadow-inner">
                                <ServiceIcon category={apt.serviceCategory} />
                             </div>
                             <div>
                                <button 
                                  onClick={() => setSelectedPatientForDetail(apt.patientId)}
                                  className="font-black text-slate-900 hover:text-blue-600 transition-colors text-left block underline decoration-dotted underline-offset-4"
                                >
                                  {patients.find(p => p.id === apt.patientId)?.name || `ID: ${apt.patientId}`}
                                </button>
                                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{apt.type}</p>
                             </div>
                          </div>
                       </td>
                       <td className="px-10 py-8">
                          <p className="font-black text-slate-700">{apt.date}</p>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                             <Clock size={14} /> {apt.time}
                          </div>
                       </td>
                       <td className="px-10 py-8 text-center">
                          <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase border-2 ${
                               apt.status === 'ACCEPTED' || apt.status === 'SCHEDULED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                               apt.status === 'PENDING' ? 'bg-blue-50 text-blue-600 border-blue-100 animate-pulse' :
                               'bg-slate-50 text-slate-400 border-slate-100'
                             }`}>
                                {apt.status}
                             </span>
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

export default DoctorAppointments;
