
import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { 
  Bell, Send, Users, ShieldAlert, Zap, AlertTriangle, MessageSquare, Speaker, CheckCircle2, 
  RefreshCw, X, Radio, AlertCircle, History, Clock, User as UserIcon
} from 'lucide-react';
import { UserRole, Notification } from '../../types';

const AdminNotifications: React.FC = () => {
  const { lang } = useLanguage();
  const { addNotification, notifications, addLog, doctors, patients, users } = useData();
  const isHindi = lang === 'hi';

  const [broadcastTarget, setBroadcastTarget] = useState<UserRole | 'ALL'>('ALL');
  const [alertType, setAlertType] = useState<Notification['type']>('INFO');
  const [success, setSuccess] = useState(false);

  const handleBroadcast = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const title = fd.get('title') as string;
    const msg = fd.get('message') as string;

    const fullStaff = [...doctors, ...users];
    const targetList = broadcastTarget === 'ALL' 
      ? [...fullStaff, ...patients] 
      : [...fullStaff, ...patients].filter(u => u.role === broadcastTarget);

    targetList.forEach(u => {
      addNotification({
        id: `ALRT-${Date.now()}-${u.id}`,
        userId: u.id,
        title,
        message: msg,
        date: new Date().toLocaleString(),
        read: false,
        type: alertType,
        senderId: 'ADMIN-ROOT'
      });
    });

    addLog(`Global Alert Dispatch: "${title}" targetting ${broadcastTarget} nodes`, 'Broadcast Engine');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    e.currentTarget.reset();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="bg-slate-900 p-12 rounded-[4rem] text-white flex items-center gap-10 shadow-2xl relative overflow-hidden">
         <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full -mr-40 -mt-40 blur-3xl" />
         <div className="w-24 h-24 bg-white/20 rounded-[2.5rem] flex items-center justify-center backdrop-blur-md animate-pulse shrink-0"><Speaker size={56} className="text-blue-400" /></div>
         <div>
            <h1 className="text-4xl font-black tracking-tight">{isHindi ? 'ग्लोबल अलर्ट इंजन' : 'Master Notification Engine'}</h1>
            <p className="text-blue-400 font-bold mt-1 uppercase tracking-[0.2em] text-xs">Propagate Critical HMS Nodes Globally</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl space-y-10">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><Radio className="text-blue-600"/> Broadcast Configuration</h3>
            <form onSubmit={handleBroadcast} className="space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Target Role Cluster</label>
                    <select value={broadcastTarget} onChange={e => setBroadcastTarget(e.target.value as any)} className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none border-2 border-transparent focus:border-blue-500 cursor-pointer">
                       <option value="ALL">GLOBAL SYNC (All Nodes)</option>
                       {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Transmission Priority</label>
                    <select value={alertType} onChange={e => setAlertType(e.target.value as any)} className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none border-2 border-transparent focus:border-blue-500 cursor-pointer">
                       <option value="INFO">Informational (Sync)</option>
                       <option value="ALERT">System Warning</option>
                       <option value="EMERGENCY">Node Critical (RED)</option>
                       <option value="MEDICINE">Pharmacological Alert</option>
                       <option value="APPOINTMENT">Clinical Scheduler</option>
                       <option value="SUCCESS">Sync Confirmed</option>
                       <option value="CUSTOM">User Override</option>
                    </select>
                  </div>
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payload Header (Headline)</label>
                  <input name="title" required placeholder="Header Text" className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none border-2 border-transparent focus:border-blue-500 shadow-inner" />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Instruction Payload</label>
                  <textarea name="message" required rows={4} className="w-full p-6 bg-slate-50 rounded-[2rem] font-bold outline-none border-2 border-transparent focus:border-blue-500 shadow-inner resize-none" placeholder="Detailed body..." />
               </div>

               <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl uppercase tracking-widest shadow-2xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                  Deploy Broadcast Node <Send size={24} className="animate-pulse" />
               </button>
            </form>
         </div>

         <div className="space-y-10">
            <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-8">
               <h3 className="text-xl font-black flex items-center gap-3 border-b border-white/10 pb-6"><History className="text-blue-400" /> Recent Dispatch history</h3>
               <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide">
                  {notifications.slice(0, 10).map(n => (
                     <div key={n.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-2 group hover:bg-white/10 transition-all">
                        <div className="flex justify-between items-center">
                           <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                             n.type === 'EMERGENCY' ? 'bg-red-500' : 'bg-blue-500'
                           }`}>{n.type}</span>
                           <span className="text-[8px] font-bold text-white/30">{n.date}</span>
                        </div>
                        <p className="font-black text-sm">{n.title}</p>
                        <p className="text-xs font-bold text-white/40 line-clamp-2">{n.message}</p>
                     </div>
                  ))}
                  {notifications.length === 0 && <p className="py-20 text-center text-white/20 font-black uppercase tracking-widest italic">Node Buffer Clear</p>}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminNotifications;
