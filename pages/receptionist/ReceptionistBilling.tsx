
import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Wallet, Search, Filter, Download, Printer, CreditCard, ChevronRight, Hash, Clock, Plus, Receipt, FileText, FileSpreadsheet, Table, FileJson, X } from 'lucide-react';
import { BillingRecord } from '../../types';

const ReceptionistBilling: React.FC = () => {
  const { billingRecords, addBillingRecord, updateBillingRecord, addLog, patients } = useData();
  const { lang, t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'PAID' | 'PENDING'>('ALL');
  
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadType, setDownloadType] = useState<'INVOICE' | 'RECEIPT' | 'SUMMARY' | 'LAB_BILL'>('INVOICE');

  const isHindi = lang === 'hi';

  const filtered = (billingRecords || []).filter(b => {
    if (!b) return false;
    const patName = patients.find(p => p && p.id === b.patientId)?.name || '';
    const matchesSearch = patName.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.includes(searchTerm);
    const matchesFilter = filter === 'ALL' || b.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleCreateBill = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newBill: BillingRecord = {
      id: `INV-${Date.now().toString().slice(-5)}`,
      patientId: fd.get('patId') as string,
      date: new Date().toISOString().split('T')[0],
      amount: Number(fd.get('amount')),
      status: 'PENDING',
      description: fd.get('desc') as string,
      gst: Number(fd.get('amount')) * 0.18,
      paymentMode: 'TBD'
    };
    addBillingRecord(newBill);
    addLog(`New Invoice Generated for Patient ${newBill.patientId}`, 'Front Desk Finance');
    setIsModalOpen(false);
  };

  const markPaid = (bill: BillingRecord) => {
     updateBillingRecord({ ...bill, status: 'PAID', paymentMode: 'CASH' });
     addLog(`Payment Authorized for Bill ${bill.id}`, 'Front Desk Finance');
  };

  const executeDownload = (format: 'PDF' | 'XLSX' | 'CSV') => {
    if (filtered.length === 0) {
      alert(isHindi ? 'निर्यात करने के लिए कोई डेटा नहीं है' : 'No data to export');
      return;
    }

    const dataToExport = filtered.map(b => {
      const p = patients.find(p => p.id === b.patientId);
      return {
        InvoiceID: b.id,
        Patient: p?.name || 'Unknown',
        Date: b.date,
        Description: b.description,
        Amount: b.amount,
        GST: b.gst || 0,
        Total: b.amount + (b.gst || 0),
        Status: b.status
      };
    });

    let blob: Blob;
    let fileName = `Billing_${downloadType}.${format.toLowerCase()}`;

    if (format === 'CSV' || format === 'XLSX' || format === 'PDF') {
      const headers = Object.keys(dataToExport[0] || {}).join(',');
      const rows = dataToExport.map(row => Object.values(row).join(',')).join('\n');
      blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
      if (format === 'PDF') fileName = `Billing_${downloadType}.csv`; 
    } else {
      return;
    }

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShowDownloadModal(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.billing')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'अस्पताल राजस्व और चालान प्रबंधन' : 'Hospital revenue cycle and patient invoice management'}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => { setDownloadType('SUMMARY'); setShowDownloadModal(true); }}
            className="flex items-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-black transition-all"
          >
            <Download size={20}/> {isHindi ? 'रिपोर्ट डाउनलोड' : 'Download Report'}
          </button>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all">
            <Plus size={20}/> {isHindi ? 'नया बिल' : 'New Invoice'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Collections (Today)</p><p className="text-3xl font-black text-emerald-600">₹42,500</p></div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Invoices (Today)</p><p className="text-3xl font-black text-slate-900">18</p></div>
         <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Unpaid Dues</p><p className="text-3xl font-black text-red-600">₹8,450</p></div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between">
           <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100">
              {['ALL', 'PAID', 'PENDING'].map(f => (
                <button key={f} onClick={() => setFilter(f as any)} className={`px-6 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>{f}</button>
              ))}
           </div>
           <div className="relative w-full max-w-xs group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search Invoices..." className="w-full pl-12 pr-4 py-2.5 bg-white rounded-xl font-bold border-2 border-transparent focus:border-blue-500 shadow-sm outline-none transition-all" />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-10 py-6">Invoice & Node</th>
                <th className="px-10 py-6">Patient Details</th>
                <th className="px-10 py-6">Service Detail</th>
                <th className="px-10 py-6">Grand Total</th>
                <th className="px-10 py-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(bill => (
                <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all"><Hash size={18}/></div>
                        <div><p className="font-black text-slate-900">{bill.id}</p><p className="text-[10px] font-black text-slate-400">{bill.date}</p></div>
                     </div>
                  </td>
                  <td className="px-10 py-8">
                    <p className="font-black text-slate-700">{patients.find(p => p.id === bill.patientId)?.name}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase">ID: {bill.patientId}</p>
                  </td>
                  <td className="px-10 py-8">
                     <p className="text-sm font-bold text-slate-700">{bill.description}</p>
                     <p className="text-[10px] font-black text-blue-500 uppercase tracking-tighter">GST: ₹{bill.gst || 0}</p>
                  </td>
                  <td className="px-10 py-8 font-black text-slate-900 text-xl">₹{bill.amount}</td>
                  <td className="px-10 py-8">
                     <div className="flex items-center justify-center gap-3">
                        <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border-2 ${
                          bill.status === 'PAID' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100 animate-pulse'
                        }`}>{bill.status}</span>
                        {bill.status === 'PENDING' && (
                          <button onClick={() => markPaid(bill)} className="p-2.5 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 active:scale-95 transition-all"><CreditCard size={16}/></button>
                        )}
                        <button onClick={() => { setDownloadType('INVOICE'); setShowDownloadModal(true); }} className="p-2.5 bg-white border border-slate-100 text-slate-400 hover:text-blue-600 rounded-xl shadow-sm transition-all"><Printer size={16}/></button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showDownloadModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in" onClick={() => setShowDownloadModal(false)} />
          <div className="relative bg-white w-full max-w-sm rounded-[3rem] shadow-2xl p-10 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
               <div className="flex items-center gap-3">
                  <Download size={24} className="text-blue-600"/>
                  <h3 className="text-2xl font-black text-slate-900">Format Node</h3>
               </div>
               <button onClick={() => setShowDownloadModal(false)} className="p-2 hover:bg-slate-50 rounded-xl transition-colors"><X size={20}/></button>
            </div>
            
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Select Export Strategy for: {downloadType}</p>
            
            <div className="grid grid-cols-1 gap-3">
              <button onClick={() => executeDownload('PDF')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-red-50 rounded-2xl transition-all group border-2 border-transparent hover:border-red-100">
                <div className="flex items-center gap-4">
                  <FileText className="text-red-500" />
                  <span className="font-black text-slate-700">Portable Document (PDF)</span>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-red-500" />
              </button>
              <button onClick={() => executeDownload('XLSX')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-emerald-50 rounded-2xl transition-all group border-2 border-transparent hover:border-emerald-100">
                <div className="flex items-center gap-4">
                  <FileSpreadsheet className="text-emerald-500" />
                  <span className="font-black text-slate-700">Excel Spreadsheet (XLSX)</span>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500" />
              </button>
              <button onClick={() => executeDownload('CSV')} className="flex items-center justify-between p-5 bg-slate-50 hover:bg-blue-50 rounded-2xl transition-all group border-2 border-transparent hover:border-blue-100">
                <div className="flex items-center gap-4">
                  <Table className="text-blue-500" />
                  <span className="font-black text-slate-700">Comma Separated (CSV)</span>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-500" />
              </button>
            </div>
            
            <button onClick={() => setShowDownloadModal(false)} className="w-full mt-8 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200">Cancel Export</button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleCreateBill} className="relative bg-white w-full max-w-lg rounded-[3rem] shadow-2xl p-12 animate-in zoom-in-95 duration-300 space-y-8">
             <div className="text-center space-y-2">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner"><Receipt size={40}/></div>
                <h3 className="text-2xl font-black text-slate-900">Digital Invoice Gen</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Financial Service Node Integration</p>
             </div>
             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Patient</label>
                   <select name="patId" className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-emerald-500 outline-none cursor-pointer">
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Service Node Reference</label>
                   <input name="desc" required placeholder="e.g. Health Pack B, Pharmacy Refill..." className="w-full p-4 bg-slate-50 rounded-2xl font-bold border-2 border-transparent focus:border-emerald-500 outline-none shadow-inner" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Total Amount (₹)</label>
                   <input name="amount" type="number" required placeholder="0.00" className="w-full p-5 bg-slate-50 rounded-2xl font-black text-3xl text-emerald-700 outline-none shadow-inner" />
                </div>
             </div>
             <button type="submit" className="w-full py-6 bg-emerald-600 text-white rounded-3xl font-black text-xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all">Synchronize Bill</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ReceptionistBilling;
