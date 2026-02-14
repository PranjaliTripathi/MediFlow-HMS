
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
// Added ChevronRight to imports
import { QrCode, User, Ticket, CheckCircle2, Search, Clock, Smartphone, UserCheck, AlertCircle, ChevronRight } from 'lucide-react';

const DigitalCheckIn: React.FC = () => {
  const { patients, tokens, updateToken, addLog } = useData();
  const { lang, t } = useLanguage();
  const [tokenId, setTokenId] = useState('');
  const [success, setSuccess] = useState<string | null>(null);

  const isHindi = lang === 'hi';

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const token = tokens.find(t => t.id === tokenId);
    if (token) {
      updateToken({ ...token, status: 'CHECKED' });
      addLog(`Digital Check-in successful for Token: ${tokenId}`, 'Front Desk Node');
      setSuccess(token.patientName);
      setTokenId('');
      setTimeout(() => setSuccess(null), 3000);
    } else {
      alert(isHindi ? "टोकन नहीं मिला!" : "Token not found!");
    }
  };

  const waitingCheckins = tokens.filter(t => t.status === 'WAITING');

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.checkin')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'QR कोड या टोकन के माध्यम से डिजिटल चेक-इन' : 'Secure digital check-in via QR or Token ID'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl space-y-10">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-3xl shadow-inner"><QrCode size={40} /></div>
            <h3 className="text-2xl font-black text-slate-900">{isHindi ? 'टोकन सत्यापित करें' : 'Verify Token ID'}</h3>
          </div>

          <form onSubmit={handleCheckIn} className="space-y-6">
             <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Scan or Enter Token Reference</label>
                <div className="relative group">
                   <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={24} />
                   <input 
                     type="text" 
                     value={tokenId}
                     onChange={(e) => setTokenId(e.target.value)}
                     placeholder="e.g. TK-001" 
                     className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-black text-xl outline-none shadow-inner" 
                   />
                </div>
             </div>
             <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 active:scale-95">
                <UserCheck size={24}/> {isHindi ? 'चेक-इन पूर्ण करें' : 'Authenticate Check-in'}
             </button>
          </form>

          {success && (
            <div className="p-6 bg-emerald-50 rounded-3xl border-2 border-emerald-100 flex items-center gap-4 animate-in zoom-in-95">
               <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg"><CheckCircle2 /></div>
               <div><p className="font-black text-emerald-900 text-lg">{success} Checked-in!</p><p className="text-xs text-emerald-600 font-bold">Patient node synchronized with physician station.</p></div>
            </div>
          )}
        </div>

        <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-8">
           <h3 className="text-xl font-black flex items-center gap-3 border-b border-white/10 pb-6"><Clock className="text-blue-400" /> {isHindi ? 'लंबित चेक-इन' : 'Arrival Queue (Unverified)'}</h3>
           <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
              {waitingCheckins.map(tk => (
                 <div key={tk.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-all">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center font-black text-lg">#{tk.id.slice(-3)}</div>
                       <div><p className="font-black">{tk.patientName}</p><p className="text-[10px] font-black text-white/40 uppercase">Expected: {tk.time}</p></div>
                    </div>
                    {/* Fixed: Use ChevronRight after adding it to imports */}
                    <button onClick={() => setTokenId(tk.id)} className="p-3 bg-blue-600/20 text-blue-400 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><ChevronRight size={20}/></button>
                 </div>
              ))}
              {waitingCheckins.length === 0 && <p className="py-20 text-center text-white/20 font-black uppercase tracking-widest italic">All nodes verified</p>}
           </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalCheckIn;
