
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Users, Calendar, QrCode, UserPlus, Wallet, Bed, List, ShieldAlert, ArrowRightLeft,
  TrendingUp, Clock, Activity
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ReceptionistDashboard: React.FC = () => {
  const { patients, appointments, tokens, beds, billingRecords, referrals } = useData();
  const { t, lang } = useLanguage();

  const isHindi = lang === 'hi';

  const stats = [
    { label: t('reception.dashboard.todayPatients'), value: patients.length, icon: <Users />, color: 'bg-blue-600' },
    { label: t('reception.dashboard.todayApts'), value: appointments.length, icon: <Calendar />, color: 'bg-indigo-600' },
    { label: t('reception.dashboard.checkins'), value: tokens.filter(t => t.status === 'CHECKED').length, icon: <QrCode />, color: 'bg-emerald-600' },
    { label: t('reception.dashboard.walkins'), value: tokens.filter(t => t.type === 'WALK-IN').length, icon: <UserPlus />, color: 'bg-orange-500' },
    { label: t('reception.dashboard.pendingBills'), value: billingRecords.filter(b => b.status === 'PENDING').length, icon: <Wallet />, color: 'bg-red-500' },
    { label: t('reception.dashboard.beds'), value: beds.filter(b => b.status === 'AVAILABLE').length, icon: <Bed />, color: 'bg-purple-600' },
    { label: t('reception.dashboard.queue'), value: tokens.filter(t => t.status === 'WAITING').length, icon: <List />, color: 'bg-cyan-600' },
    { label: t('reception.dashboard.emergency'), value: 3, icon: <ShieldAlert />, color: 'bg-red-700' },
    { label: t('reception.dashboard.referral'), value: referrals.length, icon: <ArrowRightLeft />, color: 'bg-slate-700' },
  ];

  const flowData = [
    { name: '09 AM', count: 5 },
    { name: '11 AM', count: 25 },
    { name: '01 PM', count: 40 },
    { name: '03 PM', count: 15 },
    { name: '05 PM', count: 10 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('reception.nav.dashboard')}</h1>
          <p className="text-slate-500 font-bold mt-1 tracking-wide">{isHindi ? 'डिजिटल फ्रंट डेस्क प्रबंधन में आपका स्वागत है' : 'Welcome to Digital Front Desk Management'} • Sync: Live</p>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Node: Operational</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className={`w-12 h-12 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-3">
            <TrendingUp className="text-blue-600" /> {isHindi ? 'मरीज प्रवाह (Today)' : 'Patient Flow Analysis'}
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={flowData}>
                <defs>
                  <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorFlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Clock className="text-blue-400" /> {isHindi ? 'लाइव क्यू टोकन' : 'Live Queue Tokens'}</h3>
            <div className="space-y-4">
              {tokens.slice(0, 4).map((tk, idx) => (
                <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between">
                   <div>
                      <p className="font-bold text-sm">{tk.patientName}</p>
                      <p className="text-[10px] text-white/40 uppercase font-black">Dr. {tk.doctorName}</p>
                   </div>
                   <span className="text-blue-400 font-black text-xs">#{tk.id}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
             <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Activity className="text-red-500" /> {isHindi ? 'इमरजेंसी अलर्ट' : 'Urgent Alerts'}</h3>
             <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <p className="text-xs font-bold text-red-700 leading-relaxed">Casualty Gate #2: Incoming ambulance. 3 minutes ETA. Prep Triage Node.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceptionistDashboard;
