
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Plus, Users, Search, Mail, Phone, MapPin, Tag, ChevronRight, X, Save, Edit3, Trash2, ShieldCheck } from 'lucide-react';
import { Supplier } from '../../types';

const PurchaseSupplier: React.FC = () => {
  const { suppliers, addSupplier, updateSupplier } = useData();
  const { lang, t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSup, setEditingSup] = useState<Supplier | null>(null);
  const isHindi = lang === 'hi';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const supData: Partial<Supplier> = {
      name: fd.get('name') as string,
      contactPerson: fd.get('person') as string,
      phone: fd.get('phone') as string,
      email: fd.get('email') as string,
      gstin: fd.get('gstin') as string,
      address: fd.get('address') as string
    };

    if (editingSup) {
      updateSupplier({ ...editingSup, ...supData } as Supplier);
    } else {
      addSupplier({ id: `SUP-${Date.now()}`, ...supData } as Supplier);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.purchase')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'सप्लायर नेटवर्क और खरीद रिकॉर्ड' : 'Vendor ecosystem and procurement lifecycle management'}</p>
        </div>
        <button 
          onClick={() => { setEditingSup(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all active:scale-95"
        >
          <Plus size={20} /> {isHindi ? 'नया सप्लायर' : 'Add New Vendor'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {suppliers.filter(s => !s.disabledInfo?.active).map(sup => (
           <div key={sup.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden flex flex-col justify-between h-96">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700 pointer-events-none">
                 <Users size={120} />
              </div>
              <div>
                 <div className="flex items-center justify-between mb-8">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center font-black text-2xl text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">{sup.name.charAt(0)}</div>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-1"><ShieldCheck size={10}/> Verified</span>
                 </div>
                 <h3 className="text-2xl font-black text-slate-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">{sup.name}</h3>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-8"><Tag size={12}/> GSTIN: {sup.gstin}</p>
                 <div className="space-y-3">
                    <div className="flex items-center gap-3 text-slate-600 font-bold text-sm"><Phone size={14} className="text-blue-400"/> {sup.phone}</div>
                    <div className="flex items-center gap-3 text-slate-600 font-bold text-sm"><Mail size={14} className="text-blue-400"/> {sup.email}</div>
                    <div className="flex items-center gap-3 text-slate-600 font-bold text-sm"><MapPin size={14} className="text-blue-400"/> {sup.address}</div>
                 </div>
              </div>
              <div className="flex gap-2 pt-8 border-t border-slate-50 mt-auto">
                 <button onClick={() => { setEditingSup(sup); setIsModalOpen(true); }} className="flex-1 py-3 bg-slate-50 text-slate-400 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm">Edit Vendor</button>
                 <button className="flex-1 py-3 bg-blue-50 text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm">Purchase Entry</button>
              </div>
           </div>
         ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleSubmit} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-300">
             <div className="flex justify-between items-center mb-10 pb-10 border-b border-slate-100">
                <div className="flex items-center gap-6">
                   <div className="p-4 bg-slate-100 text-slate-900 rounded-3xl shadow-inner"><Plus size={32} /></div>
                   <div>
                      <h2 className="text-3xl font-black text-slate-900 tracking-tight">{editingSup ? (isHindi ? 'सप्लायर संपादित करें' : 'Edit Vendor Profile') : (isHindi ? 'नया सप्लायर जोड़ें' : 'Onboard New Vendor')}</h2>
                   </div>
                </div>
                <button type="button" onClick={() => setIsModalOpen(false)} className="p-4 hover:bg-slate-50 rounded-2xl transition-colors"><X size={24} /></button>
             </div>

             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Legal Name</label>
                   <input name="name" required defaultValue={editingSup?.name} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Representative</label>
                      <input name="person" required defaultValue={editingSup?.contactPerson} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Phone</label>
                      <input name="phone" required defaultValue={editingSup?.phone} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Node</label>
                      <input name="email" type="email" required defaultValue={editingSup?.email} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">GST Identification</label>
                      <input name="gstin" required defaultValue={editingSup?.gstin} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Address</label>
                   <textarea name="address" required defaultValue={editingSup?.address} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner h-24 resize-none" />
                </div>
             </div>

             <div className="flex gap-4 mt-12 pt-10 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">Abort</button>
                <button type="submit" className="flex-[2] py-5 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-black transition-all flex items-center justify-center gap-3">Save Vendor Node <Save size={18}/></button>
             </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default PurchaseSupplier;
