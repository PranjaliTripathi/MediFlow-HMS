
import React, { useState, useMemo, useEffect } from 'react';
import { useSystemConfig } from '../../contexts/SystemConfigContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { CMSContentItem, ModuleDefinition, UserRole } from '../../types';
import { 
  Settings2, RefreshCw, Zap, Shield, FileText, Database, Layers, 
  Globe, Info, Clock, CheckCircle2, XCircle, ChevronRight, Save, 
  Plus, Trash2, Edit3, Lock, Unlock, Server, HardDrive, AlertTriangle, 
  Activity, Monitor, Smartphone, LayoutGrid, HeartPulse, Send, Download, Upload,
  ShieldCheck, AlertCircle, History, UserCheck
} from 'lucide-react';

const SystemControl: React.FC = () => {
  const { 
    config, updateTheme, upsertModule, upsertCMS, deleteCMS, 
    toggleMaintenance, setSystemLock, forceSync, lastBroadcast 
  } = useSystemConfig();
  const { logs, addLog, syncStatus, users, appointments, medicalRecords, patients } = useData();
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'sync' | 'cms' | 'modules' | 'maintenance' | 'backup' | 'analytics'>('sync');
  const [isDeploying, setIsDeploying] = useState(false);
  
  const isHindi = lang === 'hi';

  const handleDeploy = () => {
    setIsDeploying(true);
    addLog('Global Real-time CMS Broadcast triggered.', 'Root Admin', 'ADMIN', 'System Control', 'SYSTEM');
    setTimeout(() => {
      setIsDeploying(false);
      forceSync();
      alert(isHindi ? 'सिस्टम ब्रॉडकास्ट सफल! सभी नोड्स लाइव सिंक हो गए हैं।' : 'Global broadcast successful! All nodes are live synchronized.');
    }, 1500);
  };

  const CMSEditor = () => {
    const keys = [
      'landing.hero.title', 'landing.hero.subtitle', 'landing.hero.desc',
      'landing.emergency.title', 'landing.emergency.subtitle', 'landing.emergency.phone',
      'landing.footer.desc', 'landing.contact.address', 'landing.contact.email'
    ];

    return (
      <div className="space-y-10 animate-in fade-in duration-500">
        <div className="flex justify-between items-center bg-blue-50/50 p-8 rounded-[2.5rem] border border-blue-100">
           <div className="flex items-center gap-4">
              <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg"><FileText size={24}/></div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Landing Page CMS Control</h3>
                <p className="text-sm text-slate-500 font-bold">Edit live strings across the hospital platform</p>
              </div>
           </div>
           <button onClick={handleDeploy} className="px-8 py-3 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 shadow-lg flex items-center gap-2">
             <Zap size={16}/> Sync Content
           </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
           {keys.map(key => {
             const existing = config.cms.find(c => c.key === key) || { key, en: '', hi: '', type: 'TEXT' as const, visible: true, page: 'Landing', section: 'Main' };
             return (
               <div key={key} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 group hover:border-blue-200 transition-all">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-4">
                     <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-lg">{key}</span>
                     <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-slate-100 rounded-lg text-[8px] font-black text-slate-400 uppercase">Version Control Active</span>
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                     </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Payload (English)</label>
                        <textarea 
                          rows={2}
                          defaultValue={existing.en} 
                          onBlur={e => {
                            if(e.target.value !== existing.en) {
                              upsertCMS({ ...existing as any, en: e.target.value });
                              addLog(`CMS key [${key}] English updated`, 'Admin', 'ADMIN', 'CMS');
                            }
                          }} 
                          className="w-full p-4 bg-slate-50 rounded-2xl border-none font-bold text-slate-700 shadow-inner focus:ring-2 focus:ring-blue-500 transition-all resize-none" 
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Payload (Hindi)</label>
                        <textarea 
                          rows={2}
                          defaultValue={existing.hi} 
                          onBlur={e => {
                            if(e.target.value !== existing.hi) {
                              upsertCMS({ ...existing as any, hi: e.target.value });
                              addLog(`CMS key [${key}] Hindi updated`, 'Admin', 'ADMIN', 'CMS');
                            }
                          }} 
                          className="w-full p-4 bg-slate-50 rounded-2xl border-none font-bold text-slate-700 shadow-inner focus:ring-2 focus:ring-blue-500 transition-all resize-none" 
                        />
                     </div>
                  </div>
               </div>
             );
           })}
        </div>
      </div>
    );
  };

  const MaintenanceConsole = () => {
    return (
      <div className="space-y-10 animate-in fade-in duration-500">
         <div className="bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
            <Shield size={250} className="absolute -right-20 -bottom-20 text-white/5 rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
               <div className="space-y-4 text-center md:text-left">
                  <div className="w-20 h-20 bg-white/10 rounded-[2.5rem] flex items-center justify-center backdrop-blur-md mx-auto md:mx-0"><Monitor size={48} className="text-blue-400" /></div>
                  <div>
                    <h2 className="text-4xl font-black tracking-tight">System Node Lockdown</h2>
                    <p className="text-slate-400 font-bold mt-1">Authorized Root Override for Emergency Patching</p>
                  </div>
               </div>
               <div className="flex flex-col gap-4 w-full md:w-auto min-w-[280px]">
                  <button 
                    onClick={() => {
                      const newState = !config.maintenanceMode;
                      toggleMaintenance(newState);
                      addLog(`Global Maintenance Mode: ${newState ? 'ON' : 'OFF'}`, 'Admin', 'ADMIN', 'Maintenance', 'SYSTEM', !newState ? 'OFF' : 'ON', newState ? 'ON' : 'OFF', true);
                    }}
                    className={`w-full py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 ${
                      config.maintenanceMode ? 'bg-emerald-500 text-white shadow-emerald-900/40' : 'bg-red-600 text-white shadow-red-900/40'
                    }`}
                  >
                    <AlertCircle size={20} />
                    {config.maintenanceMode ? 'Deactivate Mode' : 'Activate Maintenance'}
                  </button>
                  <button 
                    onClick={() => {
                      const newState = !config.systemLock;
                      setSystemLock(newState);
                      addLog(`System Auth Lock: ${newState ? 'LOCKED' : 'UNLOCKED'}`, 'Admin', 'ADMIN', 'Security', 'SECURITY', !newState ? 'UNLOCKED' : 'LOCKED', newState ? 'LOCKED' : 'UNLOCKED', true);
                    }}
                    className={`w-full py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl transition-all border-2 flex items-center justify-center gap-3 ${
                      config.systemLock ? 'bg-red-900 border-red-500 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    }`}
                  >
                    {config.systemLock ? <><Lock size={20}/> SYSTEM LOCKED</> : <><Unlock size={20}/> LOCK SYSTEM</>}
                  </button>
               </div>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
               <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CPU Integrity</p>
                  <Activity size={14} className="text-emerald-500" />
               </div>
               <p className="text-3xl font-black text-slate-900">12.4%</p>
               <div className="mt-4 w-full bg-slate-50 h-1.5 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full w-[12%]" /></div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
               <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">RAM Latency</p>
                  <Zap size={14} className="text-blue-500" />
               </div>
               <p className="text-3xl font-black text-slate-900">32ms</p>
               <div className="mt-4 w-full bg-slate-50 h-1.5 rounded-full overflow-hidden"><div className="bg-blue-500 h-full w-[24%]" /></div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
               <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Storage Cache</p>
                  <Database size={14} className="text-indigo-500" />
               </div>
               <p className="text-3xl font-black text-slate-900">1.8TB</p>
               <div className="mt-4 w-full bg-slate-50 h-1.5 rounded-full overflow-hidden"><div className="bg-indigo-500 h-full w-[38%]" /></div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
               <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Status</p>
                  <Server size={14} className="text-emerald-500" />
               </div>
               <p className="text-3xl font-black text-emerald-600">99.8%</p>
               <div className="mt-4 w-full bg-slate-50 h-1.5 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full w-full" /></div>
            </div>
         </div>

         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <div className="flex items-center justify-between border-b border-slate-50 pb-6">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><AlertTriangle className="text-red-600" /> Cluster Error Stream</h3>
              <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Download full log</button>
            </div>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-2 scrollbar-hide">
               {[
                 { time: '14:22:01', msg: 'Sync Timeout on node DOC_088', type: 'WARN' },
                 { time: '12:15:30', msg: 'Pharmacy Stock Update: Multiple writes detected', type: 'INFO' },
                 { time: '09:00:12', msg: 'Backup completed: 4.2GB compressed', type: 'SYSTEM' },
                 { time: '04:30:55', msg: 'Unauthorized API attempt: Blocked IP 192.x.x.1', type: 'SECURITY' }
               ].map((err, i) => (
                 <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-red-200 transition-all">
                    <div className="flex items-center gap-4">
                       <span className={`px-2 py-1 rounded text-[8px] font-black uppercase ${
                         err.type === 'SECURITY' ? 'bg-red-600 text-white' : 
                         err.type === 'WARN' ? 'bg-orange-100 text-orange-600' : 'bg-white border text-slate-400'
                       }`}>{err.type}</span>
                       <p className="text-sm font-bold text-slate-700">{err.msg}</p>
                    </div>
                    <span className="text-[10px] font-black text-slate-400 font-mono">{err.time}</span>
                 </div>
               ))}
            </div>
         </div>
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-32 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900 p-10 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/15 rounded-full -mr-40 -mt-40 blur-3xl" />
        <div className="flex items-center gap-8 relative z-10">
          <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center backdrop-blur-md">
            <Settings2 size={48} className="text-blue-400" />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight">Root Node Control</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1 flex items-center gap-2">
              <ShieldCheck size={14} className="text-blue-400"/> MediFlow Integrated Config HUB v{config.version}
            </p>
          </div>
        </div>
        <button 
          onClick={handleDeploy}
          disabled={isDeploying}
          className={`flex items-center gap-4 px-12 py-5 rounded-[2rem] font-black text-xl shadow-2xl transition-all relative z-10 active:scale-95 ${
            isDeploying ? 'bg-slate-700 text-slate-400' : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 shadow-blue-900/40'
          }`}
        >
          {isDeploying ? <RefreshCw className="animate-spin" size={24}/> : <Zap size={24} />}
          {isDeploying ? 'Broadcasting...' : 'REAL-TIME DEPLOY'}
        </button>
      </div>

      <div className="flex bg-white p-2 rounded-3xl shadow-sm border border-slate-100 overflow-x-auto scrollbar-hide gap-2">
        {[
          { id: 'sync', icon: <RefreshCw size={18}/>, label: 'Data Sync' },
          { id: 'cms', icon: <FileText size={18}/>, label: 'Content Sync' },
          { id: 'modules', icon: <Layers size={18}/>, label: 'Component Logic' },
          { id: 'maintenance', icon: <Monitor size={18}/>, label: 'Maintenance' },
          { id: 'backup', icon: <Database size={18}/>, label: 'Snapshot / Cloud' },
        ].map(t_btn => (
          <button
            key={t_btn.id}
            onClick={() => setActiveTab(t_btn.id as any)}
            className={`flex items-center gap-3 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
              activeTab === t_btn.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            {t_btn.icon} {t_btn.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
           {activeTab === 'sync' && (
             <div className="space-y-10 animate-in fade-in duration-500">
                <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
                   <div className="flex items-center gap-5 border-b border-slate-50 pb-8">
                      <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl shadow-inner"><RefreshCw size={32}/></div>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900">Operational Sync Monitor</h3>
                        <p className="text-sm font-bold text-slate-400">Tracking live data clusters across hospital wings</p>
                      </div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-4">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Last Heartbeat</p>
                         <p className="text-2xl font-black text-slate-900">{new Date(syncStatus.lastSync).toLocaleString()}</p>
                         <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase"><CheckCircle2 size={12}/> Global Registry Synced</div>
                      </div>
                      <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100 space-y-4">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Sync Queue State</p>
                         <p className="text-2xl font-black text-slate-900">0 Pending Buffers</p>
                         <div className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase"><Server size={12}/> All Nodes Connected</div>
                      </div>
                   </div>
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { label: 'Staff Nodes', val: users.length, color: 'blue' },
                        { label: 'EMR Records', val: medicalRecords.length, color: 'indigo' },
                        { label: 'Patient Index', val: patients.length, color: 'purple' },
                        { label: 'Appointments', val: appointments.length, color: 'cyan' },
                      ].map(m => (
                        <div key={m.label} className="p-6 bg-white border border-slate-100 rounded-3xl text-center group hover:border-blue-500 transition-all">
                           <p className="text-3xl font-black text-slate-900 leading-none mb-2">{m.val}</p>
                           <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{m.label}</p>
                        </div>
                      ))}
                   </div>
                   <button onClick={handleDeploy} className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black uppercase text-sm tracking-widest hover:bg-black transition-all shadow-xl active:scale-95">Force System Re-synchronization</button>
                </div>
             </div>
           )}

           {activeTab === 'cms' && <CMSEditor />}
           {activeTab === 'maintenance' && <MaintenanceConsole />}
           
           {activeTab === 'modules' && (
             <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10 animate-in fade-in duration-500">
                <div className="flex items-center gap-5 border-b border-slate-50 pb-8">
                   <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl shadow-inner"><Layers size={32}/></div>
                   <div>
                     <h3 className="text-2xl font-black text-slate-900">Component Sync & Logic</h3>
                     <p className="text-sm font-bold text-slate-400">Toggle system features and modular routing</p>
                   </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                   {upsertModule && config.modules.map(mod => (
                     <div key={mod.id} className="p-6 bg-slate-50 rounded-[2.5rem] border border-transparent hover:border-indigo-200 transition-all flex items-center justify-between group">
                        <div className="flex items-center gap-6">
                           <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all"><LayoutGrid size={24}/></div>
                           <div>
                              <p className="font-black text-slate-900 group-hover:text-blue-600 transition-colors">{mod.name}</p>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Route: {mod.routePath} • {mod.type}</p>
                           </div>
                        </div>
                        <button 
                          onClick={() => upsertModule({ ...mod, enabled: !mod.enabled })}
                          className={`w-14 h-8 rounded-full relative transition-all shadow-inner active:scale-90 ${mod.enabled ? 'bg-emerald-500' : 'bg-slate-300'}`}
                        >
                           <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full shadow-md transition-all ${mod.enabled ? 'right-1.5' : 'left-1.5'}`} />
                        </button>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {activeTab === 'backup' && (
             <div className="space-y-10 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
                      <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner"><Download size={32}/></div>
                      <div>
                        <h3 className="text-2xl font-black">Generate Snapshot</h3>
                        <p className="text-slate-500 font-bold mt-2 leading-relaxed text-sm">Create a complete encrypted archive of EMR data, pharmacy stock, and IAM permissions.</p>
                      </div>
                      <button className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                        <HardDrive size={20}/> Initialize Snapshot
                      </button>
                   </div>
                   <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
                      <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shadow-inner"><Upload size={32}/></div>
                      <div>
                        <h3 className="text-2xl font-black">Cloud Restoration</h3>
                        <p className="text-slate-500 font-bold mt-2 leading-relaxed text-sm">Recover system state from an external JSON buffer node. Requires master credential sync.</p>
                      </div>
                      <button className="w-full py-5 bg-purple-600 text-white rounded-3xl font-black shadow-xl hover:bg-purple-700 transition-all flex items-center justify-center gap-3">
                        <RefreshCw size={20}/> Restore Data Node
                      </button>
                   </div>
                </div>
             </div>
           )}
        </div>

        <div className="space-y-10">
           <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-8 sticky top-10">
              <h3 className="text-xl font-black flex items-center gap-3 border-b border-white/10 pb-6"><Activity className="text-blue-400" /> Live Cluster Registry</h3>
              <div className="space-y-6">
                 <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-slate-400 font-bold text-sm">Primary Node</span>
                    <span className="font-black text-xl text-blue-400">MediFlow_BHP_01</span>
                 </div>
                 <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-slate-400 font-bold text-sm">Uptime Core</span>
                    <span className="font-black text-xl text-emerald-400">99.98%</span>
                 </div>
                 <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="text-slate-400 font-bold text-sm">Broadcast Latency</span>
                    <span className="font-black text-xl text-indigo-400">24ms</span>
                 </div>
                 <div className="pt-6 space-y-4">
                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] flex items-center gap-2"><History size={12}/> Recent Root Events</p>
                    <div className="max-h-60 overflow-y-auto pr-2 scrollbar-hide space-y-3">
                       {logs.slice(0, 5).map(log => (
                         <div key={log.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
                            <p className="text-[10px] font-black text-blue-400 leading-tight group-hover:text-blue-300 transition-colors">{log.action}</p>
                            <div className="flex justify-between items-center mt-2">
                               <p className="text-[8px] font-black text-white/30 uppercase">{log.timestamp}</p>
                               <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{log.user}</span>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SystemControl;
