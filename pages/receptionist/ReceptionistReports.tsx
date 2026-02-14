
import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { BarChart2, PieChart, TrendingUp, Download, Calendar, Activity, Users, Bed, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ReceptionistReports: React.FC = () => {
  const { patients, appointments, billingRecords, beds, tokens } = useData();
  const { lang, t } = useLanguage();
  const isHindi = lang === 'hi';

  const chartData = [
    { name: 'Mon', patients: 24, billing: 12000 },
    { name: 'Tue', patients: 32, billing: 18500 },
    { name: 'Wed', patients: 45, billing: 22000 },
    { name: 'Thu', patients: 28, billing: 14000 },
    { name: 'Fri', patients: 38, billing: 21000 },
    { name: 'Sat', patients: 15, billing: 8500 },
    { name: 'Sun', patients: 10, billing: 5000 },
  ];

  const ReportCard = ({ title, value, icon, color, sub }: any) => (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 group hover:shadow-xl transition-all">
       <div className={`w-16 h-16 ${color} text-white rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>{icon}</div>
       <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
          <p className="text-3xl font-black text-slate-900 leading-none">{value}</p>
          <p className="text-xs font-bold text-slate-500 mt-2">{sub}</p>
       </div>
    </div>
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('reception.nav.reports')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'फ्रंट ऑफिस प्रदर्शन विश्लेषण' : 'Front office operational business intelligence'}</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all active:scale-95">
          <Download size={20}/> Export Performance Node
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         <ReportCard title="Daily Intake" value={patients.length} icon={<Users/>} color="bg-blue-600" sub="+14% from previous cycle" />
         <ReportCard title="Appointment Rate" value="92%" icon={<Calendar/>} color="bg-indigo-600" sub="8% No-show / Cancelled" />
         <ReportCard title="Bed Utilization" value={`${(beds.filter(b => b.status === 'OCCUPIED').length / beds.length * 100).toFixed(0)}%`} icon={<Bed/>} color="bg-purple-600" sub="Current Ward Load" />
         <ReportCard title="Wait Index" icon={<Clock/>} value="18m" color="bg-orange-600" sub="Optimal Reception TAT" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><Activity className="text-blue-600" /> Patient Load Distribution</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <Tooltip contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                  <Area type="monotone" dataKey="patients" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorPat)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><TrendingUp className="text-emerald-600" /> Revenue Collection Node</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                  <Tooltip contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                  <Bar dataKey="billing" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ReceptionistReports;
