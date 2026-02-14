
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Stethoscope, Users, Calendar, Activity, Clock, ShieldCheck, 
  FlaskConical, ShoppingCart, Bed, AlertCircle, TrendingUp, DollarSign, Zap,
  UserCheck, ShieldAlert, Bell, Layers, History, UserPlus2
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const AdminDashboard: React.FC = () => {
  const { 
    doctors = [], 
    patients = [], 
    appointments = [], 
    logs = [], 
    billingRecords = [], 
    notifications = [],
    labReports = [],
    registrationRequests = [],
    departments = [],
    users = []
  } = useData();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const isHindi = lang === 'hi';

  const todayStr = new Date().toISOString().split('T')[0] || '';

  const stats = [
    { label: isHindi ? 'कुल यूजर' : 'Total Users', value: (users || []).length, icon: <UserCheck />, color: 'bg-slate-900', path: '/admin/users' },
    { label: isHindi ? 'कुल डॉक्टर' : 'Total Doctors', value: (doctors || []).length, icon: <Stethoscope />, color: 'bg-emerald-600', path: '/admin/doctors' },
    { label: isHindi ? 'कुल मरीज' : 'Total Patients', value: (patients || []).length, icon: <Users />, color: 'bg-blue-600', path: '/admin/patients' },
    { label: isHindi ? 'कुल अपॉइंटमेंट' : 'Total Appointments', value: (appointments || []).length, icon: <Calendar />, color: 'bg-indigo-600', path: '/admin/appointments' },
    { label: isHindi ? 'लंबित अप्रूवल' : 'Pending Approvals', value: (registrationRequests || []).filter(r => r.status === 'PENDING').length, icon: <UserPlus2 />, color: 'bg-orange-500', path: '/admin/approvals' },
    { label: isHindi ? 'कुल राजस्व' : 'Total Revenue', value: `₹${(billingRecords || []).reduce((acc, curr) => acc + (curr.amount || 0), 0)}`, icon: <DollarSign />, color: 'bg-green-600', path: '/admin/billing' },
    { label: isHindi ? 'लैब रिपोर्ट्स' : 'Lab Reports', value: (labReports || []).length, icon: <FlaskConical />, color: 'bg-purple-600', path: '/admin/lab-control' },
    { label: isHindi ? 'सिस्टम अलर्ट' : 'System Alerts', value: (notifications || []).length, icon: <Bell />, color: 'bg-red-600', path: '/admin/notifications' },
    { label: isHindi ? 'सक्रिय विभाग' : 'Active Departments', value: (departments || []).length, icon: <Layers />, color: 'bg-cyan-600', path: '/admin/departments' },
    { label: isHindi ? 'स्टाफ गतिविधि' : 'Staff Activity', value: (logs || []).length, icon: <History />, color: 'bg-slate-700', path: '/admin/audit-logs' },
  ];

  const chartData = [
    { name: 'Mon', revenue: 4000, patients: 24 },
    { name: 'Tue', revenue: 3000, patients: 18 },
    { name: 'Wed', revenue: 5000, patients: 35 },
    { name: 'Thu', revenue: 2780, patients: 28 },
    { name: 'Fri', revenue: 1890, patients: 42 },
    { name: 'Sat', revenue: 2390, patients: 15 },
    { name: 'Sun', revenue: 3490, patients: 10 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'डिजिटल हॉस्पिटल ओवरव्यू' : 'Digital Hospital Overview'}</h1>
          <p className="text-slate-500 font-bold mt-1 uppercase tracking-widest text-xs">Root Node Console • Real-time Data Sync</p>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Network Status: Operational</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            onClick={() => navigate(stat.path)}
            className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative cursor-pointer active:scale-95"
          >
            <div className={`w-12 h-12 ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform relative z-10`}>
              {stat.icon}
            </div>
            <div className="relative z-10">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900 leading-none">{stat.value}</p>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-slate-900 group-hover:scale-150 transition-transform duration-700 pointer-events-none">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
              <TrendingUp className="text-blue-600" /> {isHindi ? 'राजस्व और मरीज विकास' : 'Revenue & Patient Growth'}
            </h3>
            <div className="flex gap-2">
               <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-400"><div className="w-2 h-2 bg-blue-500 rounded-full" /> Revenue</span>
               <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-400"><div className="w-2 h-2 bg-emerald-500 rounded-full" /> Patients</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                <Tooltip contentStyle={{borderRadius: '1.25rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="patients" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorPat)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl space-y-10">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Activity className="text-blue-400" />
            {isHindi ? 'हाल की सिस्टम गतिविधि' : 'Recent System Activity'}
          </h2>
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
            {(logs || []).slice(0, 10).map((log) => (
              <div key={log.id} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-1 group hover:bg-white/10 transition-all cursor-default">
                <p className="text-sm font-black text-blue-400 group-hover:text-blue-300 transition-colors">{log.action}</p>
                <div className="flex items-center justify-between text-[10px] font-bold text-white/40 uppercase tracking-tighter">
                  <span>{log.user}</span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            ))}
            {(!logs || logs.length === 0) && <div className="py-20 text-center text-white/20 font-black uppercase tracking-widest italic">Log buffer empty</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
