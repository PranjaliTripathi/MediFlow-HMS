
import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { 
  Settings2, Globe, Palette, ShieldCheck, Database, Lock, Languages, Radio, Save, RefreshCw, Smartphone, Monitor, UserCheck, HardDrive, Bell
} from 'lucide-react';

const AdminSettings: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const { addLog } = useData();
  const isHindi = lang === 'hi';

  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    addLog('Global System Settings Updated', 'System Architect');
    setTimeout(() => {
      setSaving(false);
      alert('Node Configuration Saved Successfully');
    }, 1000);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'सिस्टम सेटिंग्स' : 'Global System Settings'}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Root Configuration Node</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-10 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl hover:bg-blue-700 transition-all group">
          <Save size={20} className="group-hover:scale-110 transition-transform" /> {saving ? 'Syncing...' : 'Commit All'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         {/* Localization Node */}
         <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4"><Globe className="text-blue-600" /> Localization Engine</h3>
            <div className="space-y-8">
               <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[2.5rem] border border-transparent hover:border-blue-100 transition-all">
                  <div><p className="font-black text-slate-800">Primary System Language</p><p className="text-[10px] font-black text-slate-400 uppercase">Current: {lang.toUpperCase()}</p></div>
                  <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                     <button onClick={() => setLang('hi')} className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${lang === 'hi' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-50'}`}>Hindi</button>
                     <button onClick={() => setLang('en')} className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-50'}`}>English</button>
                  </div>
               </div>
               <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[2.5rem]">
                  <div><p className="font-black text-slate-800">Auto-Translation Sync</p><p className="text-[10px] font-black text-slate-400 uppercase">Cloud Translation Active</p></div>
                  <button className="w-12 h-7 bg-emerald-500 rounded-full relative shadow-inner"><div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full" /></button>
               </div>
            </div>
         </div>

         {/* Emergency Config */}
         <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-4"><Radio className="text-red-600" /> Emergency Triage Rules</h3>
            <div className="space-y-8">
               <div className="flex items-center justify-between p-6 bg-red-50 rounded-[2.5rem] border border-red-100">
                  <div><p className="font-black text-red-900">Immediate ICU Overlay</p><p className="text-[10px] font-black text-red-400 uppercase">Persistent Alerts</p></div>
                  <button className="w-12 h-7 bg-red-600 rounded-full relative shadow-inner"><div className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full" /></button>
               </div>
               <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[2.5rem]">
                  <div><p className="font-black text-slate-800">Auto-Reject Low Priority</p><p className="text-[10px] font-black text-slate-400 uppercase">During Critical Load</p></div>
                  <button className="w-12 h-7 bg-slate-300 rounded-full relative shadow-inner"><div className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full" /></button>
               </div>
            </div>
         </div>

         {/* Security & Data Node */}
         <div className="bg-slate-900 p-12 rounded-[4rem] text-white shadow-2xl space-y-10 lg:col-span-2">
            <h3 className="text-2xl font-black flex items-center gap-4"><ShieldCheck className="text-blue-400" /> Advanced Security Node</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6 flex flex-col justify-between">
                  <div><Lock size={32} className="text-blue-400 mb-4"/><p className="font-black text-lg">Auto-Lock Idle</p><p className="text-xs font-bold text-white/40">Force re-auth after 15m inactivity.</p></div>
                  <button className="py-2 bg-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest">Configure</button>
               </div>
               <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6 flex flex-col justify-between">
                  <div><HardDrive size={32} className="text-emerald-400 mb-4"/><p className="font-black text-lg">Cloud Backup</p><p className="text-xs font-bold text-white/40">Syncing to Node Master AWS.</p></div>
                  <button className="py-2 bg-emerald-600/20 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"><RefreshCw size={12}/> Live Sync</button>
               </div>
               <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 space-y-6 flex flex-col justify-between">
                  <div><Monitor size={32} className="text-purple-400 mb-4"/><p className="font-black text-lg">Remote Access</p><p className="text-xs font-bold text-white/40">Authorized IP clusters only.</p></div>
                  <button className="py-2 bg-purple-600/20 text-purple-400 rounded-lg text-[10px] font-black uppercase tracking-widest">Manage IP</button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminSettings;
