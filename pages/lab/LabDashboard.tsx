
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  FlaskConical, Clock, CheckCircle, AlertCircle, ShieldAlert, Cpu, 
  TrendingUp, Activity, FlaskRound
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const LabDashboard: React.FC = () => {
  const { labReports, labMachines, samples } = useData();
  const { t, lang } = useLanguage();

  const isHindi = lang === 'hi';

  const todayStr = new Date().toISOString().split('T')[0];
  const todayTests = labReports.filter(l => l.date === todayStr).length;
  const pending = labReports.filter(l => l.status === 'PENDING' || l.status === 'ACCEPTED').length;
  const processing = labReports.filter(l => l.status === 'PROCESSING').length;
  const critical = labReports.filter(l => l.priority === 'CRITICAL' || l.priority === 'STAT').length;
  const samplesToday = samples.length;

  const stats = [
    { label: t('lab.dashboard.todayTests'), value: todayTests, icon: <FlaskConical />, color: 'bg-blue-600' },
    { label: t('lab.dashboard.pending'), value: pending, icon: <Clock />, color: 'bg-orange-500' },
    { label: t('lab.dashboard.processing'), value: processing, icon: <Activity />, color: 'bg-indigo-600' },
    { label: t('lab.dashboard.critical'), value: critical, icon: <ShieldAlert />, color: 'bg-red-600' },
  ];

  const chartData = [
    { name: '08 AM', count: 4 },
    { name: '10 AM', count: 12 },
    { name: '12 PM', count: 25 },
    { name: '02 PM', count: 18 },
    { name: '04 PM', count: 14 },
    { name: '06 PM', count: 8 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('lab.nav.dashboard')}</h1>
          <p className="text-slate-500 font-bold mt-1 tracking-wide">{isHindi ? 'लैब प्रबंधन में आपका स्वागत है' : 'Welcome to Laboratory Management'} • Real-time Sync Active</p>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Diagnostic Node: Healthy</span>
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
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-10 flex items-center gap-3">
            <TrendingUp className="text-blue-600" /> {isHindi ? 'टेस्ट लोड वितरण' : 'Test Load Distribution'}
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-10">
          <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8">
            <h3 className="text-xl font-black flex items-center gap-3"><Cpu className="text-blue-400" /> {isHindi ? 'मशीन स्थिति' : 'Machine Status'}</h3>
            <div className="space-y-4">
              {labMachines.slice(0, 4).map((m, idx) => (
                <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between">
                   <div>
                      <p className="font-bold text-sm">{m.name}</p>
                      <p className="text-[10px] text-white/40 uppercase font-black">{m.status}</p>
                   </div>
                   <div className={`w-2 h-2 rounded-full ${m.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
             <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><FlaskRound className="text-emerald-500" /> {t('lab.dashboard.samples')}</h3>
             <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                   <span className="text-sm font-bold text-slate-600">Collected Today</span>
                   <span className="font-black text-slate-900">{samplesToday}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-50">
                   <span className="text-sm font-bold text-slate-600">Rejected / Retake</span>
                   <span className="font-black text-red-600">2</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabDashboard;
