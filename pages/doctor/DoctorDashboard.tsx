
import React, { useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { User, Appointment, UserRole } from '../../types';
import { 
  Calendar, Users, Bell, Activity, Clock, ShieldAlert, HeartPulse, 
  ChevronRight, TrendingUp, CheckCircle2, FlaskConical, Stethoscope 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const DoctorDashboard: React.FC<{ currentUser: User }> = ({ currentUser }) => {
  const { appointments, patients, labReports, auditLogs } = useData();
  const { t, lang } = useLanguage();

  const doctorApts = useMemo(() => 
    appointments.filter(a => a.doctorId === currentUser.id || a.doctorId === 'SYSTEM_POOL'), 
  [appointments, currentUser.id]);

  const todayApts = useMemo(() => 
    doctorApts.filter(a => a.date === new Date().toISOString().split('T')[0]), 
  [doctorApts]);

  const pendingRequests = useMemo(() => 
    doctorApts.filter(a => a.status === 'PENDING'), 
  [doctorApts]);

  const stats = [
    { label: t('doctor.dashboard.todayQueue'), value: todayApts.length, icon: <Calendar />, color: 'bg-blue-600' },
    { label: t('doctor.dashboard.pendingRequests'), value: pendingRequests.length, icon: <Clock />, color: 'bg-orange-500' },
    { label: t('doctor.dashboard.labReviews'), value: labReports.filter(l => l.status === 'READY').length, icon: <FlaskConical />, color: 'bg-purple-600' },
    { label: t('doctor.dashboard.criticalPatients'), value: patients.filter(p => p.status === 'CRITICAL').length, icon: <ShieldAlert />, color: 'bg-red-600' },
  ];

  const workloadData = [
    { name: 'Mon', count: 12 },
    { name: 'Tue', count: 18 },
    { name: 'Wed', count: 15 },
    { name: 'Thu', count: 22 },
    { name: 'Fri', count: 19 },
    { name: 'Sat', count: 8 },
    { name: 'Sun', count: 4 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('doctor.dashboard.title')}</h1>
          <p className="text-slate-500 font-bold mt-1 tracking-wide">{lang === 'hi' ? 'वापसी पर स्वागत है' : 'Welcome back'}, {currentUser.name}. {t('doctor.dashboard.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
           <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
           <span className="text-xs font-black uppercase text-slate-400 tracking-widest">System Sync: Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className={`w-14 h-14 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <TrendingUp className="text-blue-600" /> {t('doctor.dashboard.workload')}
              </h3>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={workloadData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <Tooltip contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                  <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8">{t('doctor.dashboard.liveQueue')}</h3>
            <div className="space-y-4">
              {todayApts.slice(0, 5).map(apt => (
                <div key={apt.id} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-[2rem] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all group">
                   <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-black text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                        {apt.patientId.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900">Rahul Sharma (Mock)</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{apt.time} • {apt.type}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-blue-700 active:scale-95 transition-all">{lang === 'hi' ? 'परामर्श शुरू करें' : 'Initialize Consult'}</button>
                   </div>
                </div>
              ))}
              {todayApts.length === 0 && <div className="py-20 text-center text-slate-300 font-black uppercase tracking-widest opacity-40">{lang === 'hi' ? 'कतार में कोई और मरीज नहीं' : 'No more patients in queue'}</div>}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-red-600 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <ShieldAlert size={120} className="absolute -right-4 -bottom-4 text-white/10 rotate-12 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10 space-y-6">
              <h3 className="text-2xl font-black tracking-tight flex items-center gap-3"><Bell className="animate-bounce" /> {t('doctor.dashboard.alerts')}</h3>
              <div className="space-y-4">
                <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10">
                   <p className="text-[10px] font-black uppercase text-red-200 mb-1">ICU Call</p>
                   <p className="text-sm font-bold">Patient P001 BP spikes detected. Review vitals immediately.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Clock className="text-blue-400" /> {t('doctor.dashboard.tasks')}</h3>
            <div className="space-y-3">
              {[
                "Sign 8 pending discharge summaries",
                "Approve 3 critical nursing requests",
                "Upload radiology comments",
                "Sync weekly OPD availability"
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 cursor-pointer transition-all border border-transparent hover:border-white/5">
                  <div className="w-5 h-5 border-2 border-blue-400 rounded-lg shrink-0" />
                  <p className="text-xs font-bold text-slate-300">{task}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
