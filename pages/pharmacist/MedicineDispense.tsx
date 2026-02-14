
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Search, ShoppingCart, User, Pill, Trash2, Printer, CheckCircle2, ChevronRight, Calculator, X, FileText, Package } from 'lucide-react';
import { Patient, Medicine, Medication, PharmacyBill } from '../../types';

const MedicineDispense: React.FC = () => {
  const { patients, medicines, medications, addPharmacyBill, updateMedication, addLog, addNotification } = useData();
  const { lang, t } = useLanguage();
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [cart, setCart] = useState<Array<{ medicine: Medicine; qty: number }>>([]);
  const [isBillGenerated, setIsBillGenerated] = useState(false);

  const isHindi = lang === 'hi';

  const filteredPatients = patientSearch.trim() ? patients.filter(p => 
    p.name.toLowerCase().includes(patientSearch.toLowerCase()) || p.id.includes(patientSearch)
  ) : [];

  const patientRx = medications.filter(m => m.patientId === selectedPatient?.id && m.status === 'ACTIVE');

  const addToCart = (med: Medicine, qty: number = 1) => {
    if (med.quantity < qty) return alert(isHindi ? 'स्टॉक कम है!' : 'Insufficient stock!');
    setCart(prev => {
       const existing = prev.find(i => i.medicine.id === med.id);
       if (existing) return prev.map(i => i.medicine.id === med.id ? { ...i, qty: i.qty + qty } : i);
       return [...prev, { medicine: med, qty }];
    });
  };

  const subTotal = cart.reduce((acc, curr) => acc + (curr.medicine.mrp * curr.qty), 0);
  const gst = subTotal * 0.18;
  const total = subTotal + gst;

  const generateBill = () => {
    if (!selectedPatient || cart.length === 0) return;
    
    // Sync Medication Status for all items found in cart that match patient prescriptions
    patientRx.forEach(rx => {
      if (cart.some(item => item.medicine.name.toLowerCase().includes(rx.name.toLowerCase().split(' ')[0]))) {
        updateMedication({ ...rx, status: 'ISSUED' });
      }
    });

    const newBill: PharmacyBill = {
      id: `BILL-${Date.now()}`,
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(i => ({ medicineId: i.medicine.id, name: i.medicine.name, qty: i.qty, price: i.medicine.mrp })),
      subTotal,
      gst,
      total,
      status: 'PAID',
      paymentMode: 'CASH'
    };

    addPharmacyBill(newBill);
    addLog(`Pharmacy Bill Generated for ${selectedPatient.name}`, 'Pharmacist Root');
    
    addNotification({
      id: `N-PHAR-${Date.now()}`,
      userId: selectedPatient.id,
      title: isHindi ? 'दवाएं जारी की गईं' : 'Medications Issued',
      message: `${cart.length} ${isHindi ? 'दवाएं आपके लिए जारी कर दी गई हैं। बिल सं: ' : 'items have been issued to you. Bill ID: '}${newBill.id}`,
      date: newBill.date,
      read: false,
      type: 'SUCCESS'
    });

    setIsBillGenerated(true);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-32">
      <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm">
        <h2 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-3"><User className="text-blue-600" /> {isHindi ? 'मरीज चुनें' : 'Identify Patient'}</h2>
        <div className="relative group max-w-xl">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={24} />
           <input 
             type="text" 
             placeholder={isHindi ? 'नाम या आईडी से मरीज खोजें...' : 'Search patient by name or ID...'}
             value={patientSearch}
             onChange={(e) => setPatientSearch(e.target.value)}
             className="w-full pl-16 pr-8 py-5 bg-slate-50 border-2 border-transparent rounded-3xl font-bold focus:border-blue-600 focus:bg-white transition-all shadow-inner text-lg"
           />
        </div>

        {filteredPatients.length > 0 && !selectedPatient && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-300">
             {filteredPatients.map(p => (
               <div key={p.id} onClick={() => setSelectedPatient(p)} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-300 hover:bg-white transition-all cursor-pointer flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-black">{p.name.charAt(0)}</div>
                     <div><p className="font-black text-slate-900">{p.name}</p><p className="text-[10px] font-black text-slate-400 uppercase">ID: {p.id}</p></div>
                  </div>
                  <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-600 transition-all" />
               </div>
             ))}
          </div>
        )}

        {selectedPatient && (
          <div className="mt-8 p-8 bg-blue-600 rounded-[2.5rem] text-white flex items-center justify-between shadow-xl shadow-blue-100 animate-in zoom-in-95">
             <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center text-3xl font-black">{selectedPatient.name.charAt(0)}</div>
                <div><h3 className="text-2xl font-black tracking-tight">{selectedPatient.name}</h3><p className="text-blue-100 font-bold opacity-80 uppercase tracking-widest text-[10px]">{selectedPatient.gender} • {selectedPatient.age} yrs • {selectedPatient.bloodGroup}</p></div>
             </div>
             <button onClick={() => { setSelectedPatient(null); setCart([]); setIsBillGenerated(false); }} className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><X size={24}/></button>
          </div>
        )}
      </div>

      {selectedPatient && !isBillGenerated && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
             <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><FileText className="text-indigo-600" /> {isHindi ? 'प्रिस्क्रिप्शन लोड किया गया' : 'Active Prescriptions'}</h3>
                <div className="space-y-4">
                   {patientRx.map(rx => (
                      <div key={rx.id} className="p-6 bg-slate-50 rounded-3xl flex items-center justify-between group hover:border-indigo-300 border border-transparent transition-all">
                         <div className="flex items-center gap-4">
                            <div className="p-3 bg-white text-indigo-600 rounded-xl shadow-sm"><Pill /></div>
                            <div><p className="font-black text-slate-900">{rx.name}</p><p className="text-[10px] font-black text-slate-400 uppercase">{rx.dosage} • {rx.duration}</p></div>
                         </div>
                         <button 
                          onClick={() => {
                            const med = medicines.find(m => m.name.toLowerCase().includes(rx.name.toLowerCase().split(' ')[0]));
                            if (med) addToCart(med);
                            else alert(isHindi ? 'दवा इन्वेंटरी में नहीं मिली' : 'Medicine not found in inventory');
                          }}
                          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95 transition-all"
                         >
                           Dispense
                         </button>
                      </div>
                   ))}
                   {patientRx.length === 0 && <p className="text-slate-300 text-center font-black uppercase tracking-widest py-10 opacity-50">No pending prescriptions</p>}
                </div>
             </div>

             <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3"><ShoppingCart className="text-emerald-600" /> {isHindi ? 'दवा जारी करें (मैनुअल)' : 'Manual Stock Selection'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {medicines.filter(m => !m.disabledInfo?.active && m.quantity > 0).slice(0, 8).map(m => (
                      <div key={m.id} onClick={() => addToCart(m)} className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-emerald-300 hover:bg-white transition-all cursor-pointer group flex justify-between items-center">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-all"><Package size={16}/></div>
                            <div><p className="text-sm font-black text-slate-700 leading-none mb-1">{m.name}</p><p className="text-[9px] font-black text-slate-400 uppercase">{m.batchNo} • Stock: {m.quantity}</p></div>
                         </div>
                         <p className="font-black text-slate-900">₹{m.mrp}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          <div className="space-y-10">
             <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl flex flex-col justify-between sticky top-10">
                <div className="space-y-8">
                   <h3 className="text-2xl font-black flex items-center gap-3 border-b border-white/10 pb-6"><Calculator className="text-blue-400" /> Bill Summary</h3>
                   <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                      {cart.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start">
                           <div className="flex-1">
                              <p className="text-sm font-black text-white">{item.medicine.name}</p>
                              <p className="text-[10px] text-white/40 uppercase font-black">Qty: {item.qty} × ₹{item.medicine.mrp}</p>
                           </div>
                           <div className="flex items-center gap-3">
                              <p className="font-black text-blue-400">₹{item.qty * item.medicine.mrp}</p>
                              <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="text-red-400 hover:text-red-500"><Trash2 size={16}/></button>
                           </div>
                        </div>
                      ))}
                      {cart.length === 0 && <p className="text-white/20 text-center font-bold italic">Cart is empty</p>}
                   </div>
                   
                   <div className="space-y-2 pt-6 border-t border-white/10">
                      <div className="flex justify-between text-xs opacity-60"><span className="font-bold">Subtotal</span><span className="font-black">₹{subTotal.toFixed(2)}</span></div>
                      <div className="flex justify-between text-xs opacity-60"><span className="font-bold">GST (18%)</span><span className="font-black">₹{gst.toFixed(2)}</span></div>
                      <div className="flex justify-between items-center pt-4"><span className="text-xl font-black text-white">Grand Total</span><span className="text-4xl font-black text-blue-400 leading-none">₹{total.toFixed(0)}</span></div>
                   </div>
                </div>

                <button 
                  disabled={cart.length === 0}
                  onClick={generateBill}
                  className="w-full py-6 mt-12 bg-blue-600 text-white rounded-[2rem] font-black text-xl hover:bg-blue-700 shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
                >
                   ISSUE & BILL <ShoppingCart size={24} />
                </button>
             </div>
          </div>
        </div>
      )}

      {isBillGenerated && selectedPatient && (
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl text-center animate-in zoom-in-95 duration-500 space-y-10">
           <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-xl shadow-emerald-100 border border-emerald-100"><CheckCircle2 size={56} /></div>
           <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'बिल सफलतापूर्वक जनरेट हुआ' : 'Bill Successfully Generated'}</h2>
              <p className="text-slate-500 font-bold mt-2">{isHindi ? 'मरीज का दवा इतिहास और बिल अपडेट कर दिया गया है।' : 'Patient medication history and billing node have been synchronized.'}</p>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-5 bg-slate-900 text-white rounded-3xl font-black uppercase text-sm tracking-widest hover:bg-black transition-all shadow-xl active:scale-95"><Printer size={20}/> Print Invoice</button>
              <button onClick={() => { setSelectedPatient(null); setCart([]); setIsBillGenerated(false); }} className="flex items-center justify-center gap-3 py-5 bg-blue-600 text-white rounded-3xl font-black uppercase text-sm tracking-widest hover:bg-blue-700 transition-all shadow-xl active:scale-95">Next Dispense <ChevronRight size={20}/></button>
           </div>
        </div>
      )}
    </div>
  );
};

export default MedicineDispense;
