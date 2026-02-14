
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Bed as BedIcon, User, Search, RefreshCw, Layers, CheckCircle, AlertCircle, X, ArrowRight } from 'lucide-react';
import { Bed } from '../../types';

const BedManagement: React.FC = () => {
  const { beds, patients, updateBed, addLog } = useData();
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<'ALL' | 'ICU' | 'GENERAL' | 'PRIVATE'>('ALL');
  const [assigningBed, setAssigningBed] = useState<Bed | null>(null);

  const isHindi = lang === 'hi';

  const filteredBeds = beds.filter(b => filter === 'ALL' || b.type === filter);

  const handleAssign = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!assigningBed) return;
    const fd = new FormData(e.currentTarget);
    const patId = fd.get('patId') as string;
    const pat = patients.find(p => p.id === patId);

    updateBed({
      ...assigningBed,
      status: 'OCCUPIED',
      patientId: patId,
      patientName: pat?.name || 'Assigned Patient'
    });
    addLog(`Bed ${assigningBed.id} Assigned to ${pat?.name}`, 'Bed Control Node');
    setAssigningBed(null);
  };

  const handleRelease = (bed: Bed) => {
    updateBed({ ...bed, status: 'AVAILABLE', patientId: undefined, patientName: undefined });
    addLog(`Bed ${bed.id} Released and Cleared`, 'Bed Control Node');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.beds')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'अस्पताल बेड ऑक्यूपेंसी रीयल-टाइम ट्रैकर' : 'Hospital ward & bed occupancy real-time synchronizer'}</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto scrollbar-hide">
          {['ALL', 'ICU', 'GENERAL', 'PRIVATE'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {filteredBeds.map(bed => (
          <div key={bed.id} className={`p-8 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden group transition-all hover:shadow-xl ${
            bed.status === 'AVAILABLE' ? 'bg-white' : 'bg-slate-900 text-white'
          }`}>
             <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-150 transition-transform duration-700 pointer-events-none">
                <BedIcon size={80} />
             </div>
             
             <div className="flex items-center justify-between mb-8">
                <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${
                  bed.status === 'AVAILABLE' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-600 text-white border-blue-400'
                }`}>{bed.status}</span>
                <p className={`text-[10px] font-black uppercase tracking-tighter ${bed.status === 'AVAILABLE' ? 'text-slate-400' : 'text-white/40'}`}>{bed.type}</p>
             </div>

             <h3 className="text-3xl font-black mb-2">{bed.id}</h3>
             <p className={`text-xs font-bold ${bed.status === 'AVAILABLE' ? 'text-slate-400' : 'text-blue-400'}`}>{bed.ward}</p>

             <div className="mt-10 pt-6 border-t border-slate-100/10 space-y-4">
                {bed.status === 'OCCUPIED' ? (
                   <>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-black">{bed.patientName?.charAt(0)}</div>
                         <p className="text-sm font-black truncate">{bed.patientName}</p>
                      </div>
                      <button onClick={() => handleRelease(bed)} className="w-full py-3 bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all">Release Bed</button>
                   </>
                ) : (
                   <button onClick={() => setAssigningBed(bed)} className="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm">Assign Patient</button>
                )}
             </div>
          </div>
        ))}
      </div>

      {assigningBed && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setAssigningBed(null)} />
          <form onSubmit={handleAssign} className="relative bg-white w-full max-w-lg rounded-[3rem] shadow-2xl p-12 animate-in zoom-in-95 duration-300 space-y-8">
             <div className="text-center space-y-2">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner"><BedIcon size={40}/></div>
                <h3 className="text-2xl font-black text-slate-900">Ward Assignment</h3>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none">Mapping patient to Node: {assigningBed.id}</p>
             </div>

             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Hospital Resident</label>
                <select name="patId" required className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 outline-none appearance-none cursor-pointer">
                   {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                </select>
             </div>

             <div className="flex gap-4">
                <button type="button" onClick={() => setAssigningBed(null)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase text-xs tracking-widest">Abort</button>
                <button type="submit" className="flex-[2] py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">Initialize Allocation <CheckCircle size={18}/></button>
             </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default BedManagement;
