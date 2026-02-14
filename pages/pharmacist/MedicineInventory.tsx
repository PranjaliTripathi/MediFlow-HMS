
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Package, Search, Plus, Edit3, EyeOff, Eye, Filter, ChevronRight, X, AlertTriangle, 
  Tag, Layers, Calendar, MapPin, DollarSign, Activity
} from 'lucide-react';
import { Medicine, DisabledInfo } from '../../types';

const MedicineInventory: React.FC = () => {
  const { medicines, addMedicine, updateMedicine } = useData();
  const { t, lang } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);
  const [disablingRecord, setDisablingRecord] = useState<Medicine | null>(null);
  const [disableReason, setDisableReason] = useState('');

  const isHindi = lang === 'hi';

  const filtered = medicines.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.batchNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const medData: Partial<Medicine> = {
      name: fd.get('name') as string,
      batchNo: fd.get('batch') as string,
      expiryDate: fd.get('expiry') as string,
      quantity: Number(fd.get('qty')),
      mrp: Number(fd.get('mrp')),
      purchasePrice: Number(fd.get('purchasePrice')),
      manufacturer: fd.get('manufacturer') as string,
      rackLocation: fd.get('rack') as string,
      lowStockLevel: Number(fd.get('lowStock'))
    };

    if (editingMed) {
      updateMedicine({ ...editingMed, ...medData } as Medicine);
    } else {
      addMedicine({ id: `MED-${Date.now()}`, ...medData } as Medicine);
    }
    setIsModalOpen(false);
    setEditingMed(null);
  };

  const handleToggleDisable = () => {
    if (!disablingRecord) return;
    const isCurrentlyDisabled = disablingRecord.disabledInfo?.active;
    
    const dInfo: DisabledInfo = {
      disabledBy: "Pharmacist Root",
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      reason: disableReason,
      active: !isCurrentlyDisabled
    };

    updateMedicine({ ...disablingRecord, disabledInfo: dInfo });
    setDisablingRecord(null);
    setDisableReason('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('pharmacy.nav.inventory')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'दवा स्टॉक और इन्वेंटरी का पूर्ण नियंत्रण' : 'Full control over medicine stock and SKU inventory'}</p>
        </div>
        <button 
          onClick={() => { setEditingMed(null); setIsModalOpen(true); }}
          className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
        >
          <Plus size={20} /> {isHindi ? 'नई दवा जोड़ें' : 'Add New Medicine'}
        </button>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-50">
          <div className="relative flex-1 max-w-md w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={isHindi ? 'नाम या बैच से खोजें...' : 'Search by name or batch...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-sm hover:bg-slate-50 transition-all">
            <Filter size={18}/> {isHindi ? 'फ़िल्टर' : 'Filter'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-10 py-6">{t('pharmacy.inventory.medName')}</th>
                <th className="px-10 py-6">{t('pharmacy.inventory.batch')}</th>
                <th className="px-10 py-6">{t('pharmacy.inventory.expiry')}</th>
                <th className="px-10 py-6">{t('pharmacy.inventory.qty')}</th>
                <th className="px-10 py-6">{t('pharmacy.inventory.mrp')}</th>
                <th className="px-10 py-6 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(m => (
                <tr key={m.id} className={`hover:bg-slate-50/50 transition-colors ${m.disabledInfo?.active ? 'opacity-40 bg-slate-50/30' : ''}`}>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${m.quantity <= m.lowStockLevel ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-600'}`}>
                        <Package size={24} />
                      </div>
                      <div>
                        <p className={`font-black text-slate-900 ${m.disabledInfo?.active ? 'line-through' : ''}`}>{m.name}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.manufacturer}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black uppercase text-slate-500 border border-slate-200">{m.batchNo}</span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-2">
                       <Calendar size={14} className="text-slate-400" />
                       <p className="text-sm font-bold text-slate-700">{m.expiryDate}</p>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <p className={`text-xl font-black ${m.quantity <= m.lowStockLevel ? 'text-red-600' : 'text-slate-900'}`}>{m.quantity}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase">Current Stock</p>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-900 text-lg">₹{m.mrp}</td>
                  <td className="px-10 py-8">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => { setEditingMed(m); setIsModalOpen(true); }} className="p-3 bg-white border border-slate-100 text-blue-600 rounded-xl hover:bg-blue-50 transition-all shadow-sm"><Edit3 size={18}/></button>
                      <button 
                        onClick={() => setDisablingRecord(m)} 
                        className={`p-3 bg-white border border-slate-100 rounded-xl transition-all shadow-sm ${m.disabledInfo?.active ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}
                      >
                        {m.disabledInfo?.active ? <Eye size={18}/> : <EyeOff size={18}/>}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleSubmit} className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-300">
             <div className="flex justify-between items-center mb-10 pb-10 border-b border-slate-100">
                <div className="flex items-center gap-6">
                   <div className="p-4 bg-blue-50 text-blue-600 rounded-3xl"><Plus size={32} /></div>
                   <div>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tight">{editingMed ? (isHindi ? 'दवा संपादित करें' : 'Edit Medicine') : (isHindi ? 'नई दवा जोड़ें' : 'Add New Medicine')}</h2>
                      <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Pharmacy Master Node Registration</p>
                   </div>
                </div>
                <button type="button" onClick={() => setIsModalOpen(false)} className="p-4 hover:bg-slate-50 rounded-2xl transition-colors"><X size={24} /></button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.medName')}</label>
                   <input name="name" required defaultValue={editingMed?.name} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.batch')}</label>
                   <input name="batch" required defaultValue={editingMed?.batchNo} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.expiry')}</label>
                   <input name="expiry" type="date" required defaultValue={editingMed?.expiryDate} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.qty')}</label>
                   <input name="qty" type="number" required defaultValue={editingMed?.quantity} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.mrp')}</label>
                   <input name="mrp" type="number" required defaultValue={editingMed?.mrp} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.purchasePrice')}</label>
                   <input name="purchasePrice" type="number" required defaultValue={editingMed?.purchasePrice} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.manufacturer')}</label>
                   <input name="manufacturer" required defaultValue={editingMed?.manufacturer} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('pharmacy.inventory.rack')}</label>
                   <input name="rack" required defaultValue={editingMed?.rackLocation} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                </div>
             </div>

             <div className="flex gap-4 mt-12 pt-10 border-t border-slate-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-3xl font-black text-sm uppercase tracking-widest transition-all hover:bg-slate-200">Discard</button>
                <button type="submit" className="flex-[2] py-5 bg-blue-600 text-white rounded-3xl font-black text-lg uppercase tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all">Synchronize Inventory</button>
             </div>
          </form>
        </div>
      )}

      {/* Disable Modal */}
      {disablingRecord && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setDisablingRecord(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100">
                <AlertTriangle size={40} />
             </div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">{disablingRecord.disabledInfo?.active ? (isHindi ? 'रिकॉर्ड इनेबल करें?' : 'Enable Record?') : (isHindi ? 'रिकॉर्ड डिसेबल करें?' : 'Disable Record?')}</h3>
             <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">{isHindi ? 'कृपया इस कार्रवाई का कारण बताएं (अनिवार्य):' : 'Please provide a valid reason for this audit action (Mandatory):'}</p>
             <textarea 
               value={disableReason}
               onChange={(e) => setDisableReason(e.target.value)}
               className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-red-500 rounded-2xl font-bold outline-none mb-6 h-32 resize-none shadow-inner" 
               placeholder="Reason for change..."
             />
             <div className="flex gap-3">
                <button onClick={() => setDisablingRecord(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200">Cancel</button>
                <button 
                  disabled={!disableReason.trim()}
                  onClick={handleToggleDisable} 
                  className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg disabled:opacity-50 ${disablingRecord.disabledInfo?.active ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-red-600 text-white shadow-red-100'}`}
                >
                  {disablingRecord.disabledInfo?.active ? (isHindi ? 'इनेबल करें' : 'Enable') : (isHindi ? 'डिसेबल करें' : 'Disable')}
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineInventory;
