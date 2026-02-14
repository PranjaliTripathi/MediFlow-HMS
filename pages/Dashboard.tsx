
import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  Stethoscope, 
  TrendingUp, 
  Clock,
  HeartPulse,
  Activity,
  Scale,
  Bell,
  ChevronRight,
  Heart,
  X,
  History,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  Zap,
  Thermometer,
  Layout as LucideLayout,
  AlertCircle,
  Search,
  Filter,
  MapPin,
  ArrowLeft
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useSystemConfig } from '../contexts/SystemConfigContext';
import { useData } from '../contexts/DataContext';
import { UserRole, User, DataAuditRecord } from '../types';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from 'recharts';

interface DashboardProps {
  currentUser: User;
}

const StatCard = ({ icon, title, value, unit, color, lastUpdate, history, onClick, lang }: any) => {
  // Convert history newValue strings to numbers for chart
  const chartData = useMemo(() => {
    const validHistory = Array.isArray(history) ? history.filter(Boolean) : [];
    return [...validHistory].reverse().slice(-5).map(h => {
      const rawVal = h?.newValue?.toString() || '';
      const splitVal = rawVal.split('/')[0] || '0';
      return {
        date: h?.updateDate || '',
        val: parseFloat(splitVal) || 0
      };
    });
  }, [history]);

  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-50/50 transition-all group cursor-pointer active:scale-95 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-2xl ${color || 'bg-slate-50'} shadow-sm group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
          <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
        </div>
        <h3 className="text-slate-400 text-xs font-black uppercase tracking-tight mb-1">{title}</h3>
        <p className="text-2xl font-black text-slate-900 leading-none">{value} <span className="text-sm font-bold text-slate-400 ml-1">{unit}</span></p>
      </div>

      {/* Mini Trend Chart */}
      <div className="h-16 w-full mt-4 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="val" stroke={color?.includes('red') ? '#ef4444' : color?.includes('orange') ? '#f97316' : color?.includes('rose') ? '#e11d48' : color?.includes('blue') ? '#3b82f6' : '#f59e0b'} strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {lastUpdate && (
        <div className="mt-4 pt-4 border-t border-slate-50 space-y-1">
          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <UserCheck size={10} className="text-blue-500" />
            {lang === 'hi' ? 'अपडेट किया' : 'Updated by'}: {lastUpdate.updatedBy}
          </p>
          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Clock size={10} />
            {lastUpdate.updateDate} • {lastUpdate.updateTime}
          </p>
        </div>
      )}
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ currentUser }) => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const { config } = useSystemConfig();
  const { appointments, auditLogs, doctors, departments, patients } = useData();
  const [selectedAuditType, setSelectedAuditType] = useState<string | null>(null);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  const isPatient = currentUser?.role === UserRole.PATIENT;
  const patientId = currentUser?.id;

  const myAppointments = useMemo(() => (appointments || []).filter(a => a?.patientId === patientId).sort((a,b) => {
    const dateA = a?.date ? new Date(a.date).getTime() : 0;
    const dateB = b?.date ? new Date(b.date).getTime() : 0;
    return dateB - dateA;
  }) || [], [appointments, patientId]);
  
  const getLatestAudit = (type: string) => {
    return (auditLogs || []).filter(l => l?.patientId === patientId && l?.dataType === type)[0] || null;
  };

  const getFullAuditHistory = (type: string) => {
    return (auditLogs || []).filter(l => l?.patientId === patientId && l?.dataType === type);
  };

  const METRICS_CONFIG = {
    'BP': { 
      label: lang === 'hi' ? 'रक्तचाप (Blood Pressure)' : 'Blood Pressure', 
      unit: 'mmHg', 
      icon: <HeartPulse className="text-red-600" size={24} />, 
      color: 'bg-red-50',
      normal: '< 120/80'
    },
    'Sugar': { 
      label: lang === 'hi' ? 'ब्लड शुगर (Blood Sugar)' : 'Blood Sugar', 
      unit: 'mg/dL', 
      icon: <Activity className="text-orange-600" size={24} />, 
      color: 'bg-orange-50',
      normal: '70-110'
    },
    'Heart Rate': { 
      label: lang === 'hi' ? 'हार्ट रेट (Heart Rate)' : 'Heart Rate', 
      unit: 'BPM', 
      icon: <Heart className="text-rose-600" size={24} />, 
      color: 'bg-rose-50',
      normal: '60-100'
    },
    'Weight': { 
      label: lang === 'hi' ? 'वजन (Weight)' : 'Weight', 
      unit: 'kg', 
      icon: <Scale className="text-blue-600" size={24} />, 
      color: 'bg-blue-50',
      normal: 'BMI dependent'
    },
    'Temperature': { 
      label: lang === 'hi' ? 'तापमान (Temperature)' : 'Temperature', 
      unit: '°C', 
      icon: <Thermometer className="text-amber-600" size={24} />, 
      color: 'bg-amber-50',
      normal: '36.5-37.5'
    }
  };

  const renderExpandedHistory = (type: string) => {
    const history = getFullAuditHistory(type);
    const mConfig = (METRICS_CONFIG as any)[type];
    const chartData = [...history].reverse().map(h => {
      const rawVal = h?.newValue?.toString() || '';
      const splitVal = rawVal.split('/')[0] || '0';
      return {
        name: `${h?.updateDate || ''} ${h?.updateTime || ''}`,
        val: parseFloat(splitVal) || 0
      };
    });

    return (
      <div className="space-y-8 animate-in slide-in-from-right duration-500">
        <button 
          onClick={() => setSelectedAuditType(null)} 
          className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"
        >
          <ArrowLeft size={16} /> {t('common.back')} {lang === 'hi' ? 'अवलोकन' : 'Overview'}
        </button>

        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className={`p-5 rounded-2xl ${mConfig?.color || 'bg-slate-50'} text-slate-900 shadow-sm`}>
                {mConfig?.icon || <Activity />}
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{mConfig?.label || type}</h2>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{lang === 'hi' ? 'पूर्ण इतिहास और रुझान' : 'Full History & Trends'}</p>
              </div>
            </div>
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 text-center min-w-[180px]">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{lang === 'hi' ? 'सामान्य सीमा' : 'Normal Range'}</p>
               <p className="text-xl font-black text-slate-900">{mConfig?.normal || 'N/A'} <span className="text-xs text-slate-400">{mConfig?.unit}</span></p>
            </div>
          </div>

          {/* Large Trend Chart */}
          <div className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-500" />
              {lang === 'hi' ? 'समय के साथ रुझान' : 'Trend Analysis over Time'}
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" hide />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <Tooltip contentStyle={{ borderRadius: '1.25rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" name={type} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* History Table */}
          <div className="space-y-6">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest px-2">{lang === 'hi' ? 'डेटा रिकॉर्ड' : 'Data Audit Records'}</h3>
            <div className="overflow-hidden rounded-[2.5rem] border border-slate-100 shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                    <th className="px-8 py-5">{t('common.date')} & {t('common.time')}</th>
                    <th className="px-8 py-5">{lang === 'hi' ? 'मान' : 'Value'} ({mConfig?.unit || ''})</th>
                    <th className="px-8 py-5">{lang === 'hi' ? 'अपडेट किया' : 'Updated By'}</th>
                    <th className="px-8 py-5">{lang === 'hi' ? 'टिप्पणियाँ' : 'Notes'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {history.map((log: DataAuditRecord) => {
                    // Simple status logic
                    let status = 'Normal';
                    const rawVal = log?.newValue?.toString() || '';
                    if (type === 'BP') {
                      const sys = parseInt(rawVal.split('/')[0] || '0');
                      if (sys > 135) status = 'High';
                    } else if (type === 'Sugar') {
                      if (parseInt(rawVal || '0') > 120) status = 'High';
                    }

                    return (
                      <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <p className="font-black text-slate-900">{log.updateDate}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{log.updateTime}</p>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <span className="text-lg font-black text-slate-900">{log.newValue}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                              status === 'Normal' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                            }`}>
                              {status}
                            </span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xs uppercase">{(log.updatedBy || 'U').charAt(0)}</div>
                             <p className="text-xs font-black text-slate-700">{log.updatedBy}</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-sm text-slate-500 font-bold italic">{log.notes || '-'}</p>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const filteredDoctors = useMemo(() => {
    return (doctors || []).filter(doc => {
      if (!doc) return false;
      const matchesSearch = (doc.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                           (doc.department || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'ALL' || doc.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [doctors, searchQuery, selectedDept]);

  if (isPatient && selectedAuditType) {
    return renderExpandedHistory(selectedAuditType);
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {isPatient ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <StatCard 
              icon={METRICS_CONFIG.BP.icon} 
              title={METRICS_CONFIG.BP.label} 
              value={getLatestAudit('BP')?.newValue || "120/80"} 
              unit={METRICS_CONFIG.BP.unit}
              color="bg-red-50" 
              lastUpdate={getLatestAudit('BP')}
              history={getFullAuditHistory('BP')}
              onClick={() => setSelectedAuditType('BP')}
              lang={lang}
            />
            <StatCard 
              icon={METRICS_CONFIG.Sugar.icon} 
              title={METRICS_CONFIG.Sugar.label} 
              value={getLatestAudit('Sugar')?.newValue || "110"} 
              unit={METRICS_CONFIG.Sugar.unit}
              color="bg-orange-50" 
              lastUpdate={getLatestAudit('Sugar')}
              history={getFullAuditHistory('Sugar')}
              onClick={() => setSelectedAuditType('Sugar')}
              lang={lang}
            />
            <StatCard 
              icon={METRICS_CONFIG['Heart Rate'].icon} 
              title={METRICS_CONFIG['Heart Rate'].label} 
              value={getLatestAudit('Heart Rate')?.newValue || "72"} 
              unit={METRICS_CONFIG['Heart Rate'].unit}
              color="bg-rose-50" 
              lastUpdate={getLatestAudit('Heart Rate')}
              history={getFullAuditHistory('Heart Rate')}
              onClick={() => setSelectedAuditType('Heart Rate')}
              lang={lang}
            />
            <StatCard 
              icon={METRICS_CONFIG.Weight.icon} 
              title={METRICS_CONFIG.Weight.label} 
              value={getLatestAudit('Weight')?.newValue || "68"} 
              unit={METRICS_CONFIG.Weight.unit}
              color="bg-blue-50" 
              lastUpdate={getLatestAudit('Weight')}
              history={getFullAuditHistory('Weight')}
              onClick={() => setSelectedAuditType('Weight')}
              lang={lang}
            />
            <StatCard 
              icon={METRICS_CONFIG.Temperature.icon} 
              title={METRICS_CONFIG.Temperature.label} 
              value={getLatestAudit('Temperature')?.newValue || "36.7"} 
              unit={METRICS_CONFIG.Temperature.unit}
              color="bg-amber-50" 
              lastUpdate={getLatestAudit('Temperature')}
              history={getFullAuditHistory('Temperature')}
              onClick={() => setSelectedAuditType('Temperature')}
              lang={lang}
            />
          </div>

          {/* DOCTOR SEARCH INTEGRATION */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                   <Search className="text-blue-600" size={24} />
                   Find a Doctor
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl">
                   <div className="relative flex-1">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search name or specialty..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-2xl font-bold focus:border-blue-500 outline-none transition-all"
                      />
                   </div>
                   <div className="relative min-w-[200px]">
                      <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <select 
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="w-full pl-12 pr-10 py-3.5 bg-slate-50 border-2 border-transparent rounded-2xl font-black text-sm uppercase tracking-widest outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer"
                      >
                         <option value="ALL">All Departments</option>
                         {(departments || []).map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.length > 0 ? filteredDoctors.slice(0, 3).map(doc => (
                   <div key={doc.id} className="p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 hover:border-blue-300 hover:bg-white hover:shadow-xl transition-all group">
                      <div className="flex items-center gap-4 mb-6">
                         <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-xl font-black text-blue-600 shadow-sm border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            {doc.name?.charAt(0) || 'D'}
                         </div>
                         <div>
                            <h4 className="font-black text-slate-900 leading-tight">{doc.name}</h4>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.department}</p>
                         </div>
                      </div>
                      <div className="space-y-3 mb-6">
                         <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                            <Clock size={14} className="text-blue-400" /> {doc.experience} Experience
                         </div>
                         <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                            <MapPin size={14} className="text-red-400" /> {doc.city}
                         </div>
                      </div>
                      <button 
                        onClick={() => navigate(`/doctor/${doc.id}`)}
                        className="w-full py-3 bg-white border-2 border-blue-100 text-blue-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
                      >
                         Book Appointment
                      </button>
                   </div>
                )) : (
                   <div className="col-span-full py-10 flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                      <AlertCircle size={48} className="text-slate-300" />
                      <p className="font-black text-slate-400 uppercase tracking-widest text-sm">No Matching Doctors Found</p>
                   </div>
                )}
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h3 className="text-lg font-black text-slate-900 mb-8">{t('dashboard.vitalsOverview')}</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={(auditLogs || []).filter(l => l?.patientId === patientId && l?.dataType === 'Sugar').slice(0, 5).reverse().map(h => {
                    const splitVal = (h?.newValue?.toString() || '').split('/')[0] || '0';
                    return { name: h.updateDate, val: parseFloat(splitVal) || 0 };
                  })}>
                    <defs>
                      <linearGradient id="colorSugar" x1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                    <Tooltip contentStyle={{ borderRadius: '1.25rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorSugar)" name="Blood Sugar" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-black text-slate-900">{t('dashboard.upcoming')}</h3>
                <Link to="/patient/appointments" className="text-blue-600 font-black text-xs uppercase tracking-widest flex items-center hover:underline">
                  {t('dashboard.viewAll')} <ChevronRight size={14} />
                </Link>
              </div>
              <div className="space-y-4">
                {myAppointments.length > 0 ? myAppointments.slice(0, 4).map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-5 rounded-3xl border border-slate-50 hover:bg-slate-50 transition-all group cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 text-xl font-black group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                        {apt.doctorName?.charAt(0) || 'D'}
                      </div>
                      <div>
                        <h4 className="font-black text-slate-900">{apt.doctorName}</h4>
                        <p className="text-sm text-slate-500 flex items-center font-bold">
                          <Clock size={14} className="mr-1.5" /> {apt.date} • {apt.time}
                        </p>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                      apt.status === 'SCHEDULED' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {t(`aptStatus.${apt.status}`)}
                    </span>
                  </div>
                )) : (
                   <div className="py-10 text-center space-y-3">
                      <Calendar className="mx-auto text-slate-200" size={48} />
                      <p className="text-slate-400 font-bold">{t('dashboard.noApts')}</p>
                   </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg"><Users /></div>
              <div><p className="text-xs font-black text-slate-400 uppercase">{t('admin.totalPats')}</p><p className="text-2xl font-black text-slate-900">{(patients || []).length}</p></div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shadow-lg"><Calendar /></div>
              <div><p className="text-xs font-black text-slate-400 uppercase">{t('admin.totalApts')}</p><p className="text-2xl font-black text-slate-900">{(appointments || []).length}</p></div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-lg"><Stethoscope /></div>
              <div><p className="text-xs font-black text-slate-400 uppercase">{t('admin.totalDocs')}</p><p className="text-2xl font-black text-slate-900">{(doctors || []).length}</p></div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shadow-lg"><TrendingUp /></div>
              <div><p className="text-xs font-black text-slate-400 uppercase">{t('dashboard.stats.waitTime')}</p><p className="text-2xl font-black text-slate-900">18 min</p></div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
