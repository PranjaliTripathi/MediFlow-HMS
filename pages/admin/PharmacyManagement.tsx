
import React, { useState, useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Plus, Search, Edit3, Trash2, Pill, Package, AlertCircle, 
  History, User, CheckCircle, Clock, ShoppingCart, 
  ChevronRight, X, DollarSign, Filter, Layers, Truck, ShieldCheck, Eye, EyeOff, RefreshCw
} from 'lucide-react';
import { Medicine, Supplier, UserRole, Medication } from '../../types';

const PharmacyManagement: React.FC = () => {
  const { 
    medicines, addMedicine, updateMedicine, suppliers, addSupplier, 
    updateSupplier, medications, dispenseLogs, pharmacyBills, addLog 
  } = useData();
  const { t, lang } = useLanguage();
  const [tab, setTab] = useState<'inventory' | 'expiry' | 'suppliers' | 'logs' | 'sync'>('inventory');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  const isHindi = lang === 'hi';

  const expiringAlerts = useMemo(() => medicines.filter(m => {
    const exp = new Date(m.expiryDate);
    const today = new Date();
    const diffDays = (exp.getTime() - today.getTime()) / (1000 * 3600 * 24);
    return diffDays <= 90 && diffDays > 0;
  }), [medicines]);

  const filteredMedicines = medicines.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.batchNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleMedSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Medicine = {
      id: editingMed?.id || `MED-${Date.now()}`,
      name: fd.get('name') as string,
      batchNo: fd.get('batch') as string,
      expiryDate: fd.get('expiry') as string,
      quantity: Number(fd.get('qty')),
      mrp: Number(fd.get('mrp')),
      purchasePrice: Number(fd.get('price')),
      manufacturer: fd.get('manu') as string,
      rackLocation: fd.get('rack') as string,
      lowStockLevel: Number(fd.get('minStock')),
      supplierId: fd.get('supplier') as string,
      disabledInfo: editingMed?.disabledInfo
    };
    if (editingMed) updateMedicine(data);
    else addMedicine(data);
    setIsModalOpen(false);
    setEditingMed(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'फार्मेसी मास्टर कंट्रोल' : 'Pharmacy Master Control'}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Full Inventory & Supply Chain Orchestration</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-red-50 text-red-600 px-5 py-3 rounded-2xl border border-red-100 flex items-center gap-2 font-black text-xs">
            <AlertCircle size={16}/> {expiringAlerts.length} {isHindi ? 'एक्सपायरी अलर्ट' : 'Expiry Alerts'}
          </div>
          <button 
            onClick={() => { setEditingMed(null); setIsModalOpen(true); }}
            className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2"
          >
            <Plus size={20} /> {isHindi ? 'नई दवा' : 'Add Medicine'}
          </button>
        </div>
      </div>

      <div className="flex bg-white p-2 rounded-3xl shadow-sm border border-slate-100 overflow-x-auto scrollbar-hide gap-2">
        {[
          { id: 'inventory', label: isHindi ? 'इन्वेंटरी' : 'Inventory', icon: <Package size={18}/> },
          { id: 'expiry', label: isHindi ? 'एक्सपायरी अलर्ट' : 'Expiry Alerts', icon: <AlertCircle size={18}/> },
          { id: 'suppliers', label: isHindi ? 'सप्लायर' : 'Suppliers', icon: <Truck size={18}/> },
          { id: 'logs', label: isHindi ? 'डिस्पेंस लॉग' : 'Dispense Log', icon: <History size={18}/> },
          { id: 'sync', label: isHindi ? 'प्रिस्क्रिप्शन सिंक' : 'Prescription Sync', icon: <RefreshCw size={18}/> },
        ].map(t_btn => (
          <button
            key={t_btn.id}
            onClick={() => setTab(t_btn.id as any)}
            className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
              tab === t_btn.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            {t_btn.icon} {t_btn.label}
          </button>
        ))}
      </div>

      {tab === 'inventory' && (
        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden animate-in slide-in-from-left-4">
          <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
            <div className="relative max-w-md w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder={t('common.search')} 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl font-bold border-2 border-transparent focus:border-blue-500 shadow-sm outline-none transition-all"
              />
            </div>
            <button className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400"><Filter size={18}/></button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">
                  <th className="px-10 py-6">Medicine & Batch</th>
                  <th className="px-10 py-6">Stock Qty</th>
                  <th className="px-10 py-6">Pricing (MRP)</th>
                  <th className="px-10 py-6">Expiry</th>
                  <th className="px-10 py-6 text-center">Status</th>
                  <th className="px-10 py-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredMedicines.map(m => (
                  <tr key={m.id} className={`hover:bg-slate-50/50 transition-colors ${m.disabledInfo?.active ? 'opacity-40' : ''}`}>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center"><Pill size={18}/></div>
                        <div><p className="font-black text-slate-900">{m.name}</p><p className="text-[10px] font-black text-slate-400 uppercase"># {m.batchNo}</p></div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex flex-col">
                        <span className={`text-xl font-black ${m.quantity <= m.lowStockLevel ? 'text-red-500' : 'text-slate-700'}`}>{m.quantity}</span>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Min: {m.lowStockLevel}</span>
                      </div>
                    </td>
                    <td className="px-10 py-8 font-black text-slate-900 text-lg">₹{m.mrp}</td>
                    <td className="px-10 py-8 text-sm font-bold text-slate-500">{m.expiryDate}</td>
                    <td className="px-10 py-8 text-center">
                       <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase border-2 ${m.disabledInfo?.active ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                        {m.disabledInfo?.active ? 'OFFLINE' : 'ACTIVE'}
                       </span>
                    </td>
                    <td className="px-10 py-8 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => { setEditingMed(m); setIsModalOpen(true); }} className="p-2.5 bg-white border border-slate-100 rounded-xl text-blue-600 shadow-sm"><Edit3 size={16}/></button>
                        <button 
                          onClick={() => updateMedicine({...m, disabledInfo: { active: !m.disabledInfo?.active, reason: 'Admin toggle', date: '', time: '', disabledBy: 'Admin' }})} 
                          className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400"
                        >
                          {m.disabledInfo?.active ? <Eye size={16}/> : <EyeOff size={16}/>}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'expiry' && (
        <div className="space-y-6 animate-in slide-in-from-right-4">
           <div className="bg-red-50 p-8 rounded-[3rem] border border-red-100 flex items-center gap-6">
              <div className="w-16 h-16 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg animate-pulse"><AlertCircle size={32}/></div>
              <div>
                <h3 className="text-2xl font-black text-red-900 leading-tight">Critical Expiry Nodes</h3>
                <p className="text-red-700 font-bold">Medicines listed below will expire within the next 90 days.</p>
              </div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {expiringAlerts.map(m => (
                <div key={m.id} className="bg-white p-8 rounded-[2.5rem] border border-red-100 shadow-sm flex items-center justify-between">
                   <div className="flex items-center gap-5">
                      <div className="p-4 bg-red-50 text-red-600 rounded-2xl shadow-inner"><Pill size={24}/></div>
                      <div><p className="text-lg font-black text-slate-900">{m.name}</p><p className="text-xs font-black text-red-600 uppercase">Exp: {m.expiryDate}</p></div>
                   </div>
                   <button className="px-5 py-2.5 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-100">Discontinue</button>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Modal CRUD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
           <form onSubmit={handleMedSubmit} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 space-y-8">
              <h2 className="text-3xl font-black text-slate-900">{editingMed ? 'Modify Medicine SKU' : 'Add New Medicine Node'}</h2>
              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Name</label><input name="name" required defaultValue={editingMed?.name} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500" /></div>
                 <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Batch #</label><input name="batch" required defaultValue={editingMed?.batchNo} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500" /></div>
                 <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Expiry Date</label><input name="expiry" type="date" required defaultValue={editingMed?.expiryDate} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500" /></div>
                 <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Qty</label><input name="qty" type="number" required defaultValue={editingMed?.quantity} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500" /></div>
                 <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">MRP (₹)</label><input name="mrp" type="number" required defaultValue={editingMed?.mrp} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500" /></div>
                 <div className="space-y-1"><label className="text-[10px] font-black uppercase text-slate-400">Min Stock</label><input name="minStock" type="number" defaultValue={editingMed?.lowStockLevel} className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-blue-500" /></div>
              </div>
              <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl hover:bg-blue-700 transition-all uppercase tracking-widest">Synchronize SKU</button>
           </form>
        </div>
      )}
    </div>
  );
};

export default PharmacyManagement;
