
import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added missing ClipboardList and Stethoscope icons to fix reference errors
import { 
  ArrowLeft, HeartPulse, Activity, Scale, Thermometer, User as UserIcon, 
  Droplet, ShieldAlert, Clock, History, FileText, Pill, FlaskConical, Monitor, 
  ShieldCheck, ArrowRight, Download, Eye, Layers, DollarSign, Edit3, Trash2,
  ClipboardList, Stethoscope
} from 'lucide-react';

const AdminPatientMedicalProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const { 
    patients, medicalRecords, medications, labReports, radiologyEntries, 
    auditLogs, billingRecords 
  } = useData();

  const isHindi = lang === 'hi';
  const patient = useMemo(() => patients.find(p => p.id === id), [patients, id]);

  const pRecords = useMemo(() => medicalRecords.filter(r => r.patientId === id).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()), [medicalRecords, id]);
  const pMeds = useMemo(() => medications.filter(m => m.patientId === id), [medications, id]);
  const pLabs = useMemo(() => labReports.filter(l => l.patientId === id), [labReports, id]);
  const pRad = useMemo(() => radiologyEntries.filter(r => r.patientId === id), [radiologyEntries, id]);
  const pVitals = useMemo(() => auditLogs.filter(l => l.patientId === id), [auditLogs, id]);
  const pBills = useMemo(() => billingRecords.filter(b => b.patientId === id), [billingRecords, id]);

  if (!patient) return <div className="p-20 text-center font-black">Patient Node Not Found</div>;

  const SectionHeader = ({ title, icon, color }: any) => (
    <div className="flex items-center gap-4 border-b border-slate-50 pb-6 mb-8">
      <div className={`p-3 rounded-2xl ${color} shadow-inner`}>{icon}</div>
      <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> Back to Master Registry
        </button>
        <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-black transition-all">
          <Download size={16}/> Export Clinical Case
        </button>
      </div>

      <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"><FileText size={180}/></div>
        <div className="w-48 h-48 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3.5rem] flex items-center justify-center text-white text-7xl font-black shadow-2xl relative z-10">
          {patient.name?.charAt(0) || 'P'}
        </div>
        <div className="flex-1 space-y-6 relative z-10">
           <div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">{patient.name}</h2>
              <div className="flex flex-wrap gap-3">
                 <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase border border-blue-100">ID: {patient.id}</span>
                 <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase border border-emerald-100">{patient.status}</span>
                 <span className="px-4 py-1.5 bg-red-50 text-red-600 rounded-xl text-[10px] font-black uppercase border border-red-100">Blood: {patient.bloodGroup}</span>
              </div>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6 border-t border-slate-50">
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Age / Gender</p><p className="text-lg font-black text-slate-700">{patient.age}Y • {patient.gender}</p></div>
              <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Node</p><p className="text-lg font-black text-slate-700">{patient.phone}</p></div>
              <div className="col-span-2"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Address Node</p><p className="text-lg font-black text-slate-700 truncate">{patient.address}</p></div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-12">
          {/* Vitals History */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <SectionHeader title="Physiological Vitals History" icon={<HeartPulse size={24} className="text-red-500"/>} color="bg-red-50" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['BP', 'Sugar', 'Heart Rate', 'Temperature', 'Oxygen', 'Weight'].map(type => {
                const latest = pVitals.filter(l => l.dataType === type)[0];
                return (
                  <div key={type} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-blue-500 transition-all">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">{type}</p>
                    <p className="text-2xl font-black text-slate-900 leading-none mb-4">{latest?.newValue || 'N/A'}</p>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                       <span className="text-[8px] font-black text-slate-300 uppercase">Last: {latest?.updateDate || 'None'}</span>
                       <button className="p-1.5 bg-white text-blue-600 rounded-lg shadow-sm"><History size={12}/></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Treatment & Diagnosis Timeline */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <SectionHeader title="Consultation & Treatment Timeline" icon={<ClipboardList size={24} className="text-indigo-600"/>} color="bg-indigo-50" />
            <div className="space-y-6 relative before:absolute before:left-8 before:top-4 before:bottom-4 before:w-1 before:bg-slate-50">
              {pRecords.map(record => (
                <div key={record.id} className="relative pl-20">
                  <div className="absolute left-6 top-0 w-5 h-5 bg-indigo-600 rounded-full border-4 border-white shadow-lg" />
                  <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{record.date} • {record.hospital}</p>
                        <h4 className="text-2xl font-black text-slate-900 mt-1">{record.diagnosis}</h4>
                      </div>
                      <span className="px-3 py-1 bg-white text-indigo-600 rounded-lg text-[9px] font-black uppercase border border-indigo-100 shadow-sm">Verified Node</span>
                    </div>
                    <p className="text-sm font-bold text-slate-600 mb-6 leading-relaxed italic">{record.treatment}</p>
                    <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
                       <div className="flex items-center gap-3"><Stethoscope size={16} className="text-slate-400"/><p className="text-xs font-black">{record.doctorName}</p></div>
                       <div className="flex items-center gap-3 justify-end"><Clock size={16} className="text-slate-400"/><p className="text-xs font-black">{record.duration}</p></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lab Reports Hub */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <SectionHeader title="Diagnostic Lab Archives" icon={<FlaskConical size={24} className="text-purple-600"/>} color="bg-purple-50" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pLabs.map(lab => (
                <div key={lab.id} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between hover:bg-white hover:shadow-xl transition-all group">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                       <span className="px-3 py-1 bg-white text-purple-600 rounded-lg text-[9px] font-black uppercase shadow-sm border">{lab.id}</span>
                       <p className="text-[10px] font-black text-slate-400 uppercase">{lab.date}</p>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 mb-2">{lab.name}</h4>
                    <div className="flex items-center gap-3 mb-6">
                       <p className={`text-2xl font-black ${lab.isAbnormal ? 'text-red-600' : 'text-emerald-600'}`}>{lab.result}</p>
                       <span className="text-xs font-bold text-slate-400">Ref: {lab.normalRange}</span>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all">
                     <Download size={14}/> Download Report
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* Medications Active */}
          <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-8">
             <SectionHeader title="Active Rx Stream" icon={<Pill size={24} className="text-blue-400"/>} color="bg-white/5" />
             <div className="space-y-4">
                {pMeds.map(med => (
                   <div key={med.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                      <div className="flex justify-between items-center">
                         <p className="font-black text-blue-400">{med.name}</p>
                         <span className="text-[8px] font-black bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">ONGOING</span>
                      </div>
                      <div className="flex justify-between text-xs opacity-60">
                         <span>Dose: {med.dosage}</span>
                         <span>Dur: {med.duration}</span>
                      </div>
                      <p className="text-[9px] font-bold text-white/30 uppercase">DR. {med.prescribedBy}</p>
                   </div>
                ))}
             </div>
          </div>

          {/* Radiology Imaging */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
             <SectionHeader title="Radiology Nodes" icon={<Monitor size={24} className="text-indigo-600"/>} color="bg-indigo-50" />
             {pRad.map(rad => (
                <div key={rad.id} className="p-6 bg-slate-50 rounded-2xl space-y-3">
                   <div className="flex justify-between items-center"><p className="font-black text-slate-900">{rad.scanType}</p><p className="text-[9px] font-black text-slate-400">{rad.date}</p></div>
                   <p className="text-xs font-bold text-slate-600 line-clamp-2 italic">"{rad.reportText}"</p>
                   <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-1 hover:underline">Open Imagery <ArrowRight size={10}/></button>
                </div>
              ))}
          </div>

          {/* Clinical Activity Log (AUDIT TRAIL) */}
          <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-200 shadow-inner space-y-8">
             <SectionHeader title="Clinical Audit Log" icon={<ShieldCheck size={24} className="text-emerald-600"/>} color="bg-white" />
             <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide">
                {pVitals.map(log => (
                   <div key={log.id} className="p-5 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-2">
                      <div className="flex justify-between items-center">
                         <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[8px] font-black uppercase tracking-tighter">{log.dataType}</span>
                         <span className="text-[8px] font-black text-slate-400 uppercase">{log.updateDate}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-700">
                         <span className="opacity-40">{log.oldValue}</span>
                         <ArrowRight size={10} className="inline mx-2 text-slate-300"/>
                         <span className="font-black text-blue-600">{log.newValue}</span>
                      </p>
                      <p className="text-[9px] font-black text-slate-400 uppercase mt-1">Edited by: {log.updatedBy} ({log.role})</p>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPatientMedicalProfile;
