
import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { 
  Layers, CheckCircle2, XCircle, Edit3, Trash2, ShieldAlert, Zap, Clock, Tag, Search, Plus, Save
} from 'lucide-react';

const AdminServicesControl: React.FC = () => {
  const { lang } = useLanguage();
  const { addLog } = useData();
  const isHindi = lang === 'hi';

  const [services, setServices] = useState([
    { id: 'S1', name: 'Health Checkup', nameHi: 'हेल्थ चेकअप', price: 2500, duration: '2 Hours', enabled: true, usage: 142 },
    { id: 'S2', name: 'Lab Diagnostic', nameHi: 'लैब डायग्नोस्टिक', price: 500, duration: '30 Mins', enabled: true, usage: 840 },
    { id: 'S3', name: 'Radiology Imaging', nameHi: 'रेडियोलॉजी इमेजिंग', price: 1200, duration: '1 Hour', enabled: true, usage: 215 },
    { id: 'S4', name: 'Mother & Child Care', nameHi: 'मदर एंड चाइल्ड केयर', price: 1500, duration: 'Daily', enabled: false, usage: 42 },
    { id: 'S5', name: 'Nursing Care', nameHi: 'नर्सिंग केयर', price: 800, duration: 'Hourly', enabled: true, usage: 128 },
    { id: 'S6', name: 'Critical Care', nameHi: 'क्रिटिकल केयर', price: 5000, duration: '24/7', enabled: true, usage: 15 },
  ]);

  const [editingSvc, setEditingSvc] = useState<any>(null);

  const toggleService = (id: string) => {
    const updated = services.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s);
    setServices(updated);
    addLog(`Hospital Service ${id} state modified by Admin`, 'Service Controller');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'हॉस्पिटल सर्विस कंट्रोल' : 'Hospital Service Control'}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Master Service Registry & Pricing</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all">
          <Plus size={20} /> {isHindi ? 'नई सर्विस' : 'Register Service'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(svc => (
          <div key={svc.id} className={`bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm transition-all group flex flex-col justify-between ${!svc.enabled ? 'opacity-50' : 'hover:shadow-2xl'}`}>
             <div>
                <div className="flex justify-between items-start mb-8">
                   <div className={`p-4 rounded-2xl ${svc.enabled ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'}`}><Layers size={24}/></div>
                   <button onClick={() => toggleService(svc.id)} className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${
                      svc.enabled ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
                   }`}>{svc.enabled ? 'Active' : 'Offline'}</button>
                </div>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">{isHindi ? svc.nameHi : svc.name}</h3>
                <p className="text-blue-600 font-black text-[10px] uppercase tracking-widest mt-2">{svc.duration} Cycle</p>
                
                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-50 pt-8">
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pricing Node</p>
                      <p className="text-xl font-black text-slate-900">₹{svc.price}</p>
                   </div>
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly Usage</p>
                      <p className="text-xl font-black text-slate-900">{svc.usage} Instances</p>
                   </div>
                </div>
             </div>
             <div className="mt-10 flex gap-3">
                <button onClick={() => setEditingSvc(svc)} className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"><Edit3 size={16}/> Modify</button>
             </div>
          </div>
        ))}
      </div>

      {editingSvc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setEditingSvc(null)} />
           <div className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl p-12 animate-in zoom-in-95 duration-300 space-y-10">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Modify Service Node</h2>
              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Service Label (EN)</label>
                    <input defaultValue={editingSvc.name} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Base Price (₹)</label>
                       <input type="number" defaultValue={editingSvc.price} className="w-full p-4 bg-slate-50 rounded-2xl font-black outline-none shadow-inner" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cycle duration</label>
                       <input defaultValue={editingSvc.duration} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                    </div>
                 </div>
              </div>
              <div className="flex gap-4">
                 <button onClick={() => setEditingSvc(null)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase text-xs tracking-widest">Cancel</button>
                 <button className="flex-[2] py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">Commit Changes <Save size={18}/></button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminServicesControl;
