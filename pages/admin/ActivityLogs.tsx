
import React, { useState, useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Clock, Search, Filter, ShieldCheck, History, User, 
  Activity, ShieldAlert, Calendar, LayoutGrid, ArrowRight,
  Shield, CheckCircle2, AlertTriangle, Info, Zap, UserCheck
} from 'lucide-react';
import { SystemLog } from '../../types';

const ActivityLogs: React.FC = () => {
  const { logs } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<SystemLog['type'] | 'ALL'>('ALL');
  const [moduleFilter, setModuleFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  
  const isHindi = lang === 'hi';

  const filtered = useMemo(() => {
    return (logs || []).filter(log => {
      const matchesSearch = (log?.action || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                           (log?.user || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = activeFilter === 'ALL' || log?.type === activeFilter;
      const matchesModule = moduleFilter === 'ALL' || log?.module === moduleFilter;
      const matchesDate = !dateFilter || log?.date === dateFilter;
      return matchesSearch && matchesType && matchesModule && matchesDate;
    });
  }, [logs, searchTerm, activeFilter, moduleFilter, dateFilter]);

  const uniqueModules = useMemo(() => {
    return Array.from(new Set((logs || []).map(l => l?.module))).filter(Boolean);
  }, [logs]);

  const getLogIcon = (type: SystemLog['type'], isCritical?: boolean) => {
    if (isCritical) return <ShieldAlert className="text-red-600" />;
    switch(type) {
      case 'SECURITY': return <Shield className="text-red-500" />;
      case 'AUDIT': return <History className="text-blue-500" />;
      case 'SYSTEM': return <Zap className="text-indigo-500" />;
      case 'ACTIVITY': return <UserCheck className="text-emerald-500" />;
      default: return <Activity className="text-slate-400" />;
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'ऑडिट लॉग्स और गतिविधि' : 'System Audit & Activity Registry'}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Enterprise Registry Monitoring Node</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
          <ShieldCheck size={20} className="text-blue-600" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Global Entries indexed: {logs.length}</span>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="Search user, UID or action..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner"
            />
          </div>
          <select 
            value={activeFilter} 
            onChange={e => setActiveFilter(e.target.value as any)}
            className="p-4 bg-slate-50 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none border-2 border-transparent focus:border-blue-500 cursor-pointer shadow-inner"
          >
            <option value="ALL">All Event Nodes</option>
            <option value="ACTIVITY">User Activity</option>
            <option value="SECURITY">Security Alerts</option>
            <option value="AUDIT">Clinical Audit</option>
            <option value="SYSTEM">System Events</option>
          </select>
          <select 
            value={moduleFilter} 
            onChange={e => setModuleFilter(e.target.value)}
            className="p-4 bg-slate-50 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none border-2 border-transparent focus:border-blue-500 cursor-pointer shadow-inner"
          >
            <option value="ALL">Filtered by Module</option>
            {uniqueModules.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <input 
            type="date" 
            value={dateFilter}
            onChange={e => setDateFilter(e.target.value)}
            className="p-4 bg-slate-50 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none border-2 border-transparent focus:border-blue-500 shadow-inner" 
          />
        </div>

        <div className="overflow-x-auto rounded-[2.5rem] border border-slate-50">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">
                <th className="px-10 py-6">Identity & Action Payload</th>
                <th className="px-10 py-6">Role / Context</th>
                <th className="px-10 py-6">State Variance (Old → New)</th>
                <th className="px-10 py-6 text-center">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((log) => (
                <tr key={log.id} className={`hover:bg-slate-50/50 transition-colors group ${log.type === 'SECURITY' || log.isCritical ? 'bg-red-50/20' : ''}`}>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${
                        log.type === 'SECURITY' ? 'bg-red-100 text-red-600 animate-pulse' : 
                        log.type === 'AUDIT' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {getLogIcon(log.type, log.isCritical)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                           <p className="font-black text-slate-900">{log.user}</p>
                           {log.isCritical && <span className="px-2 py-0.5 bg-red-600 text-white rounded text-[8px] font-black animate-pulse">SECURITY_ALERT</span>}
                        </div>
                        <p className="text-sm font-bold text-slate-500 group-hover:text-blue-600 transition-colors leading-relaxed">{log.action}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-1">
                       <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[9px] font-black uppercase tracking-tighter">{log.role}</span>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-1.5"><LayoutGrid size={10}/> {log.module}</p>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    {log.oldValue || log.newValue ? (
                      <div className="flex flex-col gap-2">
                         <div className="flex items-center gap-3 text-[11px] font-bold">
                            <span className="max-w-[120px] truncate bg-slate-100 px-3 py-1.5 rounded-xl text-slate-400 border border-slate-200">{log.oldValue || '∅'}</span>
                            <ArrowRight size={12} className="text-blue-500 shrink-0"/>
                            <span className="max-w-[120px] truncate bg-blue-50 px-3 py-1.5 rounded-xl text-blue-600 border border-blue-100 shadow-sm">{log.newValue || '∅'}</span>
                         </div>
                      </div>
                    ) : (
                      <p className="text-[9px] font-black text-slate-300 uppercase italic tracking-widest">No state variance</p>
                    )}
                  </td>
                  <td className="px-10 py-8 text-center whitespace-nowrap">
                    <p className="text-xs font-black text-slate-900">{log.date}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{log.time}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
             <div className="py-40 text-center opacity-30 font-black text-slate-400 uppercase tracking-[0.4em] flex flex-col items-center gap-6">
                <Info size={64}/>
                <p>Registry node clean • No events detected</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
