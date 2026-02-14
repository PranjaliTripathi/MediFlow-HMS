
import React, { useState, useMemo, useEffect } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { User, Patient, MedicalRecord, Medication, LabReport, HealthProfile, Notification, DisabledInfo, DataAuditRecord } from '../../types';
import { 
  Search, Users, Activity, FileText, Pill, Thermometer, ChevronRight, 
  ArrowLeft, Heart, Scale, History, Plus, Save, Trash2, CheckCircle2,
  AlertTriangle, Phone, MapPin, IdCard, Calendar, Droplets, HeartPulse, FlaskConical, ArrowRight, Edit3, X, Eye, EyeOff, ClipboardList, Stethoscope,
  ShieldAlert
} from 'lucide-react';

interface DoctorPatientsProps {
  currentUser: User;
  forcedPatientId?: string | null;
}

const DoctorPatients: React.FC<DoctorPatientsProps> = ({ currentUser, forcedPatientId = null }) => {
  const { patients, medicalRecords, medications, labReports, healthProfiles, auditLogs, addMedication, updateMedication, updateMedicalRecord, updateLabReport, addAuditLog, addLog, addNotification } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  const [activeTab, setActiveTab] = useState<'Vitals' | 'History' | 'Meds' | 'Labs' | 'NewRx' | 'Timeline' | 'Condition'>('Vitals');
  
  const [editingMed, setEditingMed] = useState<Medication | null>(null);
  const [editingVitals, setEditingVitals] = useState<{ type: string; value: string; id?: string } | null>(null);
  const [editingHistory, setEditingHistory] = useState<MedicalRecord | null>(null);
  const [editingLab, setEditingLab] = useState<LabReport | null>(null);
  const [disablingRecord, setDisablingRecord] = useState<{ type: 'HISTORY' | 'MED' | 'LAB' | 'VITAL'; id: string } | null>(null);
  const [disableReason, setDisableReason] = useState('');

  useEffect(() => {
    if (forcedPatientId) {
      const p = patients.find(pat => pat.id === forcedPatientId);
      if (p) setSelectedPatient(p);
    }
  }, [forcedPatientId, patients]);

  const filteredPatients = useMemo(() => 
    patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.includes(searchTerm)),
  [patients, searchTerm]);

  const patientVitals = useMemo(() => 
    selectedPatient ? auditLogs.filter(l => l.patientId === selectedPatient.id) : [],
  [selectedPatient, auditLogs]);

  const patientHistory = useMemo(() => 
    selectedPatient ? medicalRecords.filter(r => r.patientId === selectedPatient.id) : [],
  [selectedPatient, medicalRecords]);

  const patientMeds = useMemo(() => 
    selectedPatient ? medications.filter(m => m.patientId === selectedPatient.id) : [],
  [selectedPatient, medications]);

  const patientLabs = useMemo(() => 
    selectedPatient ? labReports.filter(l => l.patientId === selectedPatient.id) : [],
  [selectedPatient, labReports]);

  const patientProfile = useMemo(() => 
    selectedPatient ? healthProfiles?.[selectedPatient.id] : null,
  [selectedPatient, healthProfiles]);

  const handleUpdateMed = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingMed || !selectedPatient) return;
    const fd = new FormData(e.currentTarget);
    const updated: Medication = {
      ...editingMed,
      name: fd.get('medName') as string,
      dosage: fd.get('dosage') as string,
      duration: fd.get('duration') as string,
      instructions: fd.get('instructions') as string
    };
    updateMedication(updated);
    addLog(`Prescription for ${selectedPatient.name} updated by ${currentUser.name}`, 'Doctor Clinic');
    setEditingMed(null);
  };

  const handleUpdateHistory = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingHistory || !selectedPatient) return;
    const fd = new FormData(e.currentTarget);
    const updated: MedicalRecord = {
      ...editingHistory,
      diagnosis: fd.get('diagnosis') as string,
      treatment: fd.get('treatment') as string,
      notes: fd.get('notes') as string
    };
    updateMedicalRecord(updated);
    addLog(`History record updated for ${selectedPatient.name} by ${currentUser.name}`, 'Doctor Clinic');
    setEditingHistory(null);
  };

  const handleUpdateLab = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingLab || !selectedPatient) return;
    const fd = new FormData(e.currentTarget);
    const updated: LabReport = {
      ...editingLab,
      name: fd.get('name') as string,
      result: fd.get('result') as string,
      doctorComments: fd.get('comments') as string
    };
    updateLabReport(updated);
    addLog(`Lab report ${editingLab.id} updated for ${selectedPatient.name} by ${currentUser.name}`, 'Diagnostic Hub');
    setEditingLab(null);
  };

  const handleUpdateVital = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingVitals || !selectedPatient) return;
    const fd = new FormData(e.currentTarget);
    const newVal = fd.get('vitalValue') as string;
    
    if (addAuditLog) {
      addAuditLog({
        patientId: selectedPatient.id,
        dataType: editingVitals.type as any,
        oldValue: editingVitals.value,
        newValue: newVal,
        updatedBy: currentUser.name,
        role: 'Doctor',
        updateDate: new Date().toISOString().split('T')[0],
        updateTime: new Date().toLocaleTimeString(),
        notes: 'Updated manually by consultant'
      });
    }

    setEditingVitals(null);
  };

  const handleToggleDisable = () => {
    if (!disablingRecord || !selectedPatient) return;
    const { type, id } = disablingRecord;
    
    const dInfo: DisabledInfo = {
      disabledBy: currentUser.name,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: true
    };

    if (type === 'HISTORY') {
      const rec = medicalRecords.find(r => r.id === id);
      if (rec) updateMedicalRecord({ ...rec, disabledInfo: rec.disabledInfo?.active ? { ...rec.disabledInfo, active: false } : dInfo });
    } else if (type === 'MED') {
      const rec = medications.find(r => r.id === id);
      if (rec) updateMedication({ ...rec, disabledInfo: rec.disabledInfo?.active ? { ...rec.disabledInfo, active: false } : dInfo });
    } else if (type === 'LAB') {
      const rec = labReports.find(r => r.id === id);
      if (rec) updateLabReport({ ...rec, disabledInfo: rec.disabledInfo?.active ? { ...rec.disabledInfo, active: false } : dInfo });
    }

    setDisablingRecord(null);
    setDisableReason('');
  };

  const renderDisabledMessage = (info?: DisabledInfo) => {
    if (!info || !info.active) return null;
    return (
      <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl">
        <p className="text-xs font-bold text-red-700 leading-relaxed">
          {lang === 'hi' 
            ? `इस रिकॉर्ड को डॉ. ${info.disabledBy} द्वारा ${info.date} ${info.time} पर इस कारण से डिसेबल किया गया: ${info.reason}`
            : `This record was disabled by Dr. ${info.disabledBy} on ${info.date} at ${info.time} for reason: ${info.reason}`
          }
        </p>
      </div>
    );
  };

  const handleAddRx = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedPatient) return;
    const fd = new FormData(e.currentTarget);
    const newRx: Medication = {
      id: `RX-${Date.now()}`,
      patientId: selectedPatient.id,
      name: fd.get('medName') as string,
      dosage: fd.get('dosage') as string,
      frequency: fd.get('frequency') as string,
      timing: [fd.get('timing') as string || 'MORNING'],
      status: 'Ongoing',
      prescribedBy: currentUser.name,
      startDate: new Date().toISOString().split('T')[0],
      duration: fd.get('duration') as string,
      instructions: fd.get('instructions') as string
    };
    addMedication(newRx);
    addLog(`Prescription written by ${currentUser.name} for ${selectedPatient.id}`, 'Pharmacy System');
    setActiveTab('Meds');
  };

  if (selectedPatient) {
    return (
      <div className="space-y-10 animate-in slide-in-from-right-8 duration-500 pb-12">
         {!forcedPatientId && (
           <button onClick={() => setSelectedPatient(null)} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
              <ArrowLeft size={16} /> {t('common.back')}
           </button>
         )}

         <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-10">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] flex items-center justify-center text-white text-5xl font-black shadow-xl">
               {selectedPatient.name.charAt(0)}
            </div>
            <div className="flex-1 space-y-3 text-center md:text-left">
               <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">{selectedPatient.name}</h2>
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest w-fit mx-auto md:mx-0 border-2 ${
                     selectedPatient.status === 'CRITICAL' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                  }`}>
                    {selectedPatient.status} {lang === 'hi' ? 'मरीज' : 'Patient'}
                  </span>
               </div>
               <div className="flex flex-wrap justify-center md:justify-start items-center gap-6">
                  <p className="text-sm font-black text-slate-500 uppercase flex items-center gap-2 tracking-widest"><IdCard size={16} /> {t('doctor.patients.id')}: {selectedPatient.id}</p>
                  <p className="text-sm font-black text-slate-500 uppercase flex items-center gap-2 tracking-widest"><History size={16} /> {t('common.age')}: {selectedPatient.age}</p>
                  <p className="text-sm font-black text-slate-500 uppercase flex items-center gap-2 tracking-widest"><Droplets size={16} className="text-red-500" /> {t('common.bloodGroup')}: {selectedPatient.bloodGroup}</p>
               </div>
            </div>
         </div>

         <div className="flex bg-white p-2 rounded-3xl shadow-sm border border-slate-100 overflow-x-auto scrollbar-hide gap-2">
            {[
              { id: 'Vitals', label: t('doctor.patients.vitals') },
              { id: 'History', label: t('doctor.patients.history') },
              { id: 'Meds', label: t('doctor.patients.meds') },
              { id: 'Labs', label: t('doctor.patients.labs') },
              { id: 'Condition', label: lang === 'hi' ? 'स्थिति और एलर्जी' : 'Condition & Allergies' },
              { id: 'Timeline', label: t('doctor.patients.timeline') },
              { id: 'NewRx', label: lang === 'hi' ? 'नया पर्चा' : 'Create Rx' }
            ].map(tab => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={`px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap ${
                    activeTab === tab.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
                 }`}
               >
                 {tab.label}
               </button>
            ))}
         </div>

         <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm min-h-[500px]">
            {activeTab === 'Vitals' && (
               <div className="space-y-12 animate-in fade-in duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                     {[
                       { label: 'BP History', type: 'BP', val: auditLogs.find(l => l.patientId === selectedPatient.id && l.dataType === 'BP')?.newValue || '120/80', icon: <HeartPulse className="text-red-500" />, unit: 'mmHg' },
                       { label: 'Sugar History', type: 'Sugar', val: auditLogs.find(l => l.patientId === selectedPatient.id && l.dataType === 'Sugar')?.newValue || '100', icon: <Activity className="text-orange-500" />, unit: 'mg/dL' },
                       { label: 'Pulse Rate', type: 'Heart Rate', val: auditLogs.find(l => l.patientId === selectedPatient.id && l.dataType === 'Heart Rate')?.newValue || '72', icon: <Heart className="text-rose-500" />, unit: 'BPM' },
                       { label: 'Weight / Height', type: 'Weight', val: `${auditLogs.find(l => l.patientId === selectedPatient.id && l.dataType === 'Weight')?.newValue || '68'}kg / 175cm`, icon: <Scale className="text-blue-500" />, unit: '' }
                     ].map((v, i) => (
                        <div key={i} className="p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 text-center space-y-4 group relative">
                           <button 
                             onClick={() => setEditingVitals({ type: v.type, value: v.val })}
                             className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-sm border opacity-0 group-hover:opacity-100 transition-opacity"
                           >
                             <Edit3 size={14} className="text-blue-600" />
                           </button>
                           <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">{v.icon}</div>
                           <div>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{v.label}</p>
                              <p className="text-2xl font-black text-slate-900">{v.val} <span className="text-[10px] text-slate-400">{v.unit}</span></p>
                           </div>
                        </div>
                     ))}
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-lg font-black text-slate-900 flex items-center gap-3"><History size={20} className="text-blue-600" /> {lang === 'hi' ? 'पिछले डेटा ऑडिट' : 'Vitals Audit Logs'}</h3>
                    <div className="space-y-3">
                      {patientVitals.map(log => (
                        <div key={log.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-4">
                            <span className="px-3 py-1 bg-white rounded-lg text-[9px] font-black uppercase text-blue-600 shadow-sm">{log.dataType}</span>
                            <p className="font-bold text-slate-700">{log.oldValue} <span className="text-slate-300 mx-2">→</span> <span className="font-black text-slate-900">{log.newValue}</span></p>
                          </div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{log.updateDate} • {log.updateTime}</p>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
            )}

            {activeTab === 'History' && (
              <div className="space-y-10 animate-in fade-in duration-500">
                 {patientHistory.map(record => (
                    <div key={record.id} className={`p-10 rounded-[3rem] border border-slate-100 space-y-6 hover:shadow-xl transition-all relative ${record.disabledInfo?.active ? 'bg-slate-50 opacity-60' : 'bg-white'}`}>
                       <div className="flex justify-between items-start">
                          <div className="flex items-center gap-6">
                             <div className="p-4 bg-blue-50 rounded-2xl shadow-sm text-blue-600"><FileText /></div>
                             <div>
                                <p className={`text-2xl font-black text-slate-900 ${record.disabledInfo?.active ? 'line-through opacity-50' : ''}`}>{record.diagnosis}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{record.date} • {record.doctorName}</p>
                             </div>
                          </div>
                          <div className="flex gap-2">
                             {!record.disabledInfo?.active && (
                               <button onClick={() => setEditingHistory(record)} className="p-3 bg-white border rounded-xl shadow-sm text-blue-600 hover:bg-blue-50 transition-all"><Edit3 size={20}/></button>
                             )}
                             <button onClick={() => setDisablingRecord({ type: 'HISTORY', id: record.id })} className="p-3 bg-white border rounded-xl shadow-sm text-slate-400 hover:text-red-500 hover:border-red-200 transition-all">
                                {record.disabledInfo?.active ? <Eye size={20}/> : <EyeOff size={20}/>}
                             </button>
                          </div>
                       </div>
                       {!record.disabledInfo?.active && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{lang === 'hi' ? 'दिया गया उपचार' : 'Treatment Plan'}</p>
                                <p className="text-sm font-bold text-slate-700 leading-relaxed italic">{record.treatment}</p>
                            </div>
                            <div className="p-6 bg-blue-50/30 rounded-[2rem] border border-blue-50">
                                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">{lang === 'hi' ? 'क्लीनिकल नोट्स' : 'Clinical Notes'}</p>
                                <p className="text-sm font-bold text-slate-700 leading-relaxed">{record.notes || 'No specific notes entered.'}</p>
                            </div>
                        </div>
                       )}
                       {renderDisabledMessage(record.disabledInfo)}
                    </div>
                 ))}
                 {patientHistory.length === 0 && <div className="py-20 text-center text-slate-300 font-black uppercase tracking-widest">Medical history node is empty</div>}
              </div>
            )}

            {activeTab === 'Condition' && (
              <div className="space-y-12 animate-in fade-in duration-500">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-10 bg-orange-50 rounded-[3rem] border border-orange-100 space-y-6">
                       <h3 className="text-xl font-black text-orange-900 flex items-center gap-3"><AlertTriangle className="text-orange-600" /> {lang === 'hi' ? 'एलर्जी रिकॉर्ड' : 'Known Allergies'}</h3>
                       <div className="flex flex-wrap gap-3">
                          {patientProfile?.allergies?.map(a => (
                             <span key={a} className="px-5 py-2 bg-white border border-orange-200 text-orange-600 rounded-xl font-black text-xs uppercase shadow-sm">{a}</span>
                          )) || <p className="text-orange-400 font-bold italic">No allergies registered.</p>}
                       </div>
                    </div>
                    <div className="p-10 bg-indigo-50 rounded-[3rem] border border-indigo-100 space-y-6">
                       <h3 className="text-xl font-black text-indigo-900 flex items-center gap-3"><ShieldAlert className="text-indigo-600" /> {lang === 'hi' ? 'पुरानी बीमारियां' : 'Chronic Diseases'}</h3>
                       <div className="flex flex-wrap gap-3">
                          {patientProfile?.chronicDiseases?.map(c => (
                             <span key={c} className="px-5 py-2 bg-white border border-indigo-200 text-indigo-600 rounded-xl font-black text-xs uppercase shadow-sm">{c}</span>
                          )) || <p className="text-indigo-400 font-bold italic">No chronic diseases registered.</p>}
                       </div>
                    </div>
                 </div>
                 
                 <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl space-y-8">
                    <div className="flex items-center justify-between">
                       <h3 className="text-2xl font-black flex items-center gap-4"><Activity className="text-blue-400" /> {lang === 'hi' ? 'वर्तमान स्थिति सारांश' : 'Current Physiological State'}</h3>
                       <span className="px-4 py-1.5 bg-blue-500 rounded-xl text-[10px] font-black uppercase tracking-widest">Node Health: Optimal</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase text-white/40 tracking-widest">Immunization</p>
                          <p className="text-lg font-bold">Up to date with national protocol</p>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase text-white/40 tracking-widest">Lifestyle Node</p>
                          <p className="text-lg font-bold">Non-smoker, Regular Exercise</p>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase text-white/40 tracking-widest">Surgical History</p>
                          <p className="text-lg font-bold">No major operations recorded</p>
                       </div>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'Timeline' && (
              <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-500 relative before:absolute before:left-8 before:top-2 before:bottom-2 before:w-1 before:bg-slate-100">
                 {patientHistory.map((record, idx) => (
                    <div key={record.id} className="relative pl-24 group">
                       <div className="absolute left-6 top-0 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10 group-hover:scale-125 transition-transform" />
                       <div className={`p-8 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all ${record.disabledInfo?.active ? 'bg-slate-100 opacity-50' : 'bg-slate-50'}`}>
                          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                             <div>
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-md">{record.date}</span>
                                <h4 className={`text-2xl font-black text-slate-900 mt-2 ${record.disabledInfo?.active ? 'line-through' : ''}`}>{record.diagnosis}</h4>
                                <p className="text-xs font-bold text-slate-400 flex items-center gap-2 mt-1"><Stethoscope size={12}/> Seen by {record.doctorName}</p>
                             </div>
                             <div className="text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase">{t('common.status')}</p>
                                <p className={`font-black uppercase text-xs ${record.disabledInfo?.active ? 'text-red-500' : 'text-emerald-600'}`}>{record.disabledInfo?.active ? 'Disabled' : 'Consulted'}</p>
                             </div>
                          </div>
                          {!record.disabledInfo?.active && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'hi' ? 'दिया गया उपचार' : 'Treatment Provided'}</p>
                                    <p className="text-sm font-bold text-slate-700">{record.treatment}</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'hi' ? 'प्रिस्क्रिप्शन' : 'Medicines Prescribed'}</p>
                                    <p className="text-sm font-bold text-slate-600 italic">{record.medicines || 'No oral meds'}</p>
                                </div>
                            </div>
                          )}
                          {renderDisabledMessage(record.disabledInfo)}
                       </div>
                    </div>
                 ))}
              </div>
            )}

            {activeTab === 'Meds' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
                 {patientMeds.map(med => (
                    <div key={med.id} className={`p-8 rounded-[3rem] border border-slate-100 flex flex-col justify-between hover:shadow-xl transition-all group relative ${med.disabledInfo?.active ? 'bg-slate-50 opacity-60' : 'bg-white'}`}>
                       <div className="absolute top-6 right-6 flex gap-2">
                          {!med.disabledInfo?.active && (
                            <button onClick={() => setEditingMed(med)} className="p-3 bg-white text-blue-600 rounded-xl shadow-sm border border-slate-100 hover:bg-blue-600 hover:text-white transition-all active:scale-90 opacity-0 group-hover:opacity-100"><Edit3 size={18} /></button>
                          )}
                          <button onClick={() => setDisablingRecord({ type: 'MED', id: med.id })} className="p-3 bg-white text-slate-400 rounded-xl shadow-sm border border-slate-100 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                            {med.disabledInfo?.active ? <Eye size={18}/> : <EyeOff size={18}/>}
                          </button>
                       </div>
                       <div className="space-y-6">
                          <div className="flex items-center gap-4">
                             <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm"><Pill /></div>
                             <div>
                                <p className={`text-xl font-black text-slate-900 ${med.disabledInfo?.active ? 'line-through opacity-50' : ''}`}>{med.name}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">RX Path: {med.prescribedBy}</p>
                             </div>
                          </div>
                          {!med.disabledInfo?.active && (
                            <>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">Dosage Scheme</p>
                                    <p className="text-xs font-black text-slate-700 uppercase">{med.dosage}</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">Course Duration</p>
                                    <p className="text-xs font-black text-slate-700 uppercase">{med.duration}</p>
                                </div>
                              </div>
                              <p className="text-[11px] font-bold text-slate-500 italic bg-blue-50/50 p-4 rounded-xl">Clinical Instructions: {med.instructions || 'N/A'}</p>
                            </>
                          )}
                          {renderDisabledMessage(med.disabledInfo)}
                       </div>
                    </div>
                 ))}
                 {patientMeds.length === 0 && <div className="col-span-full py-20 text-center text-slate-300 font-black uppercase tracking-widest">No active pharmacological protocols</div>}
              </div>
            )}

            {activeTab === 'Labs' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                 {patientLabs.map(lab => (
                    <div key={lab.id} className={`flex flex-col p-8 rounded-[3rem] border border-slate-100 hover:shadow-xl transition-all ${lab.disabledInfo?.active ? 'bg-slate-50 opacity-60' : 'bg-white'}`}>
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6">
                             <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl"><FlaskConical /></div>
                             <div>
                                <p className={`text-xl font-black text-slate-900 ${lab.disabledInfo?.active ? 'line-through opacity-50' : ''}`}>{lab.name}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lab.date} • {lab.labName}</p>
                             </div>
                          </div>
                          <div className="flex items-center gap-4">
                             {!lab.disabledInfo?.active && (
                               <button onClick={() => setEditingLab(lab)} className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all"><Edit3 size={20}/></button>
                             )}
                             <div className="text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Measured Value</p>
                                <p className={`text-2xl font-black ${lab.status === 'High' ? 'text-red-500' : lab.status === 'Low' ? 'text-blue-500' : 'text-emerald-600'}`}>{lab.result || 'Pending'}</p>
                             </div>
                             <button onClick={() => setDisablingRecord({ type: 'LAB', id: lab.id })} className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-red-500 rounded-xl transition-all">
                                {lab.disabledInfo?.active ? <Eye size={20}/> : <EyeOff size={20}/>}
                             </button>
                          </div>
                       </div>
                       {renderDisabledMessage(lab.disabledInfo)}
                    </div>
                 ))}
              </div>
            )}

            {activeTab === 'NewRx' && (
              <div className="animate-in slide-in-from-bottom-8 duration-500">
                 <div className="flex items-center gap-5 mb-10 pb-10 border-b border-slate-50">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Pill size={32} /></div>
                    <div>
                       <h3 className="text-2xl font-black text-slate-900 leading-none mb-1">New Clinical Order</h3>
                       <p className="text-sm font-bold text-slate-400">Authenticated script for {selectedPatient.name}</p>
                    </div>
                 </div>
                 <form onSubmit={handleAddRx} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('doctor.patients.medName')}</label>
                          <input name="medName" required placeholder="e.g. Amlodipine 5mg" className="w-full p-6 bg-slate-50 rounded-[1.5rem] font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('doctor.patients.dosage')}</label>
                          <input name="dosage" required placeholder="e.g. 1-0-1 (Morning-Afternoon-Night)" className="w-full p-6 bg-slate-50 rounded-[1.5rem] font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('doctor.patients.duration')}</label>
                          <input name="duration" required placeholder="e.g. 30 Days" className="w-full p-6 bg-slate-50 rounded-[1.5rem] font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Frequency</label>
                          <select name="frequency" className="w-full p-6 bg-slate-50 rounded-[1.5rem] font-black outline-none shadow-inner cursor-pointer">
                             <option value="Daily">Daily / दैनिक</option>
                             <option value="Weekly">Weekly / साप्ताहिक</option>
                             <option value="Alternate">Alternate Days</option>
                          </select>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('doctor.patients.instructions')}</label>
                       <textarea name="instructions" rows={4} placeholder="e.g. After meal, avoid salt..." className="w-full p-8 bg-slate-50 rounded-[2.5rem] font-bold outline-none shadow-inner resize-none" />
                    </div>
                    <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all">Authorize & Post Prescription</button>
                 </form>
              </div>
            )}
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('doctor.patients.title')}</h1>
          <p className="text-slate-500 font-bold">{t('doctor.patients.subtitle')}</p>
        </div>
        <div className="relative group max-w-md w-full">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPatients.map(p => (
           <div key={p.id} onClick={() => setSelectedPatient(p)} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group cursor-pointer relative overflow-hidden flex flex-col justify-between h-80">
              <div className="absolute top-0 right-0 p-8 text-blue-50 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                 <ArrowRight size={48} />
              </div>
              <div>
                 <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl font-black text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">
                       {p.name.charAt(0)}
                    </div>
                    <div>
                       <h4 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{p.name}</h4>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('doctor.patients.id')}: {p.id}</p>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <p className="text-[9px] font-black text-slate-300 uppercase">{t('common.age')} / {t('common.gender')}</p>
                       <p className="text-sm font-black text-slate-700">{p.age} • {p.gender.charAt(0)}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[9px] font-black text-slate-300 uppercase">{t('common.bloodGroup')}</p>
                       <p className="text-sm font-black text-red-600">{p.bloodGroup}</p>
                    </div>
                 </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-50 pt-6 mt-4">
                 <div className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                    p.status === 'CRITICAL' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                 }`}>
                    {p.status}
                 </div>
                 <p className="text-[10px] font-bold text-slate-300">Last visit: {p.lastVisit}</p>
              </div>
           </div>
        ))}
      </div>

      {/* Editing History Modal */}
      {editingHistory && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in" onClick={() => setEditingHistory(null)} />
          <form onSubmit={handleUpdateHistory} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300 space-y-6">
            <h3 className="text-2xl font-black text-slate-900">{lang === 'hi' ? 'मेडिकल रिकॉर्ड संपादित करें' : 'Edit Medical Record'}</h3>
            <div className="space-y-4">
              <input name="diagnosis" defaultValue={editingHistory.diagnosis} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" placeholder="Diagnosis" />
              <textarea name="treatment" defaultValue={editingHistory.treatment} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 h-24 outline-none" placeholder="Treatment Plan" />
              <textarea name="notes" defaultValue={editingHistory.notes} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 h-24 outline-none" placeholder="Clinical Notes" />
            </div>
            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg">Save Record</button>
          </form>
        </div>
      )}

      {/* Editing Lab Modal */}
      {editingLab && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in" onClick={() => setEditingLab(null)} />
          <form onSubmit={handleUpdateLab} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300 space-y-6">
            <h3 className="text-2xl font-black text-slate-900">{lang === 'hi' ? 'लैब रिपोर्ट संपादित करें' : 'Edit Lab Result'}</h3>
            <div className="space-y-4">
              <input name="name" defaultValue={editingLab.name} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" placeholder="Test Name" />
              <input name="result" defaultValue={editingLab.result} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" placeholder="Measured Value" />
              <textarea name="comments" defaultValue={editingLab.doctorComments} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 h-24 outline-none" placeholder="Clinical Evaluation" />
            </div>
            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg">Save Changes</button>
          </form>
        </div>
      )}

      {/* Editing Med Modal */}
      {editingMed && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in" onClick={() => setEditingMed(null)} />
          <form onSubmit={handleUpdateMed} className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300 space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-black text-slate-900">{t('doctor.patients.editMedicine')}</h3>
              <button type="button" onClick={() => setEditingMed(null)}><X /></button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">{t('doctor.patients.medName')}</label>
                <input name="medName" defaultValue={editingMed.name} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">{t('doctor.patients.dosage')}</label>
                <input name="dosage" defaultValue={editingMed.dosage} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">{t('doctor.patients.duration')}</label>
                <input name="duration" defaultValue={editingMed.duration} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">{t('doctor.patients.instructions')}</label>
                <textarea name="instructions" defaultValue={editingMed.instructions} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 h-24 outline-none" />
              </div>
            </div>
            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg">Save Changes</button>
          </form>
        </div>
      )}

      {/* Editing Vital Modal */}
      {editingVitals && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in" onClick={() => setEditingVitals(null)} />
          <form onSubmit={handleUpdateVital} className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black text-slate-900">Update {editingVitals.type}</h3>
              <button type="button" onClick={() => setEditingVitals(null)}><X /></button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Current Value: {editingVitals.value}</label>
                <input name="vitalValue" autoFocus placeholder="Enter new value" className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none" />
              </div>
            </div>
            <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg">Update Metric</button>
          </form>
        </div>
      )}

      {/* Disable Reason Modal */}
      {disablingRecord && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in" onClick={() => setDisablingRecord(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 duration-300 space-y-8">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <AlertTriangle size={40}/>
              </div>
              <h3 className="text-2xl font-black text-slate-900">{t('common.disable')} Record?</h3>
              <p className="text-sm text-slate-500 font-bold">{t('doctor.patients.disableReason')}</p>
            </div>
            <textarea 
              autoFocus 
              value={disableReason}
              onChange={(e) => setDisableReason(e.target.value)}
              className="w-full p-5 bg-slate-50 border-2 rounded-2xl outline-none focus:border-red-500 font-bold h-32"
              placeholder="e.g. Data entry error, replaced by new tests..."
            />
            <div className="flex gap-4">
              <button onClick={() => setDisablingRecord(null)} className="flex-1 py-4 bg-slate-100 rounded-2xl font-black text-slate-600">Cancel</button>
              <button 
                onClick={handleToggleDisable}
                disabled={!disableReason.trim()}
                className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-100 disabled:opacity-50"
              >
                Disable Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorPatients;
