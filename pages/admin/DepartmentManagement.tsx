
import React, { useState, useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Plus, 
  Trash2, 
  LayoutGrid, 
  Info, 
  Search, 
  Users, 
  ChevronRight, 
  AlertCircle,
  X,
  CheckCircle2
} from 'lucide-react';
import { Department } from '../../types';

const DepartmentManagement: React.FC = () => {
  const { departments, addDepartment, deleteDepartment, doctors, addLog } = useData();
  const { t, lang } = useLanguage();
  const [newDept, setNewDept] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<Department | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  const getDoctorCount = (dept: string) => {
    return doctors.filter(d => d.department === dept).length;
  };

  const filteredDepts = useMemo(() => {
    return departments.filter(d => 
      t(`depts.${d}`).toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [departments, searchTerm, t]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = newDept.trim().toUpperCase().replace(/\s+/g, '_');
    
    if (!normalized) return;

    if (departments.includes(normalized as Department)) {
      setFeedback({ type: 'error', msg: lang === 'hi' ? 'यह विभाग पहले से मौजूद है' : 'Department already exists' });
      setTimeout(() => setFeedback(null), 3000);
      return;
    }

    addDepartment(normalized as Department);
    addLog(`New Department Created: ${normalized}`, 'Administrator');
    setNewDept('');
    setFeedback({ type: 'success', msg: lang === 'hi' ? 'विभाग सफलतापूर्वक जोड़ा गया' : 'Department added successfully' });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleDelete = () => {
    if (confirmDelete) {
      const docCount = getDoctorCount(confirmDelete);
      if (docCount > 0) {
        setFeedback({ 
          type: 'error', 
          msg: lang === 'hi' 
            ? `हटाया नहीं जा सकता: इस विभाग में ${docCount} डॉक्टर हैं` 
            : `Cannot delete: ${docCount} doctors are assigned to this department` 
        });
        setConfirmDelete(null);
        setTimeout(() => setFeedback(null), 4000);
        return;
      }

      deleteDepartment(confirmDelete);
      addLog(`Department Deleted: ${confirmDelete}`, 'Administrator');
      setConfirmDelete(null);
      setFeedback({ type: 'success', msg: lang === 'hi' ? 'विभाग हटा दिया गया' : 'Department removed' });
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('admin.manageDepts')}</h1>
          <p className="text-slate-500 font-bold mt-1">Configure hospital clinical wings and specialty units</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-black">
            {departments.length}
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Total Units</p>
            <p className="text-sm font-black text-slate-700">Active Departments</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Add Department Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 sticky top-10">
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <Plus size={20} className="text-blue-600" />
              Add New Unit
            </h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Oncology, Cardiology"
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all shadow-inner"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>Initialize Department</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {feedback && (
              <div className={`mt-6 p-4 rounded-xl flex items-start gap-3 animate-in slide-in-from-top-2 duration-300 ${feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                {feedback.type === 'success' ? <CheckCircle2 size={18} className="shrink-0 mt-0.5" /> : <AlertCircle size={18} className="shrink-0 mt-0.5" />}
                <p className="text-xs font-bold leading-relaxed">{feedback.msg}</p>
              </div>
            )}

            <div className="mt-10 p-6 bg-slate-900 rounded-[2rem] text-white relative overflow-hidden group">
               <Info className="absolute -right-2 -bottom-2 w-24 h-24 text-white/5 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
               <div className="relative z-10 space-y-3">
                  <h4 className="text-sm font-black flex items-center gap-2">
                    <AlertCircle size={16} className="text-blue-400" />
                    Unit Policy
                  </h4>
                  <p className="text-[11px] font-medium text-slate-400 leading-relaxed">
                    New departments are automatically indexed and will appear in registration forms and staff directory filters.
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Right: List & Search */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={24} />
            <input 
              type="text" 
              placeholder="Filter by department name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-8 py-6 bg-white border border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-blue-50 outline-none transition-all shadow-sm text-lg font-bold"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDepts.length > 0 ? filteredDepts.map((dept) => {
              const count = getDoctorCount(dept);
              return (
                <div 
                  key={dept} 
                  className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-xl hover:shadow-slate-200/50 transition-all group relative overflow-hidden"
                >
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner group-hover:shadow-blue-200">
                      <LayoutGrid size={24} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors">{t(`depts.${dept}`)}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">ID: {dept}</p>
                        <span className="w-1 h-1 bg-slate-200 rounded-full" />
                        <div className="flex items-center gap-1 text-[10px] font-black text-blue-500">
                          <Users size={12} />
                          {count} {lang === 'hi' ? 'डॉक्टर' : 'Doctors'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setConfirmDelete(dept)}
                    className="p-3 bg-slate-50 text-slate-300 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all shadow-sm relative z-10 border border-transparent hover:border-red-100 active:scale-90"
                    title="Delete Department"
                  >
                    <Trash2 size={20} />
                  </button>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/30 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                </div>
              );
            }) : (
              <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border border-dashed border-slate-200 space-y-6">
                <div className="bg-slate-50 inline-block p-10 rounded-full shadow-inner text-slate-200">
                  <LayoutGrid size={64} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900">No Units Found</h3>
                  <p className="text-slate-400 font-bold mt-2">Adjust your filters or add a new clinical department.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setConfirmDelete(null)} />
          <div className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 duration-300 border border-slate-100">
            <button onClick={() => setConfirmDelete(null)} className="absolute top-6 right-6 p-2 hover:bg-slate-50 rounded-xl transition-colors text-slate-400">
              <X size={20} />
            </button>
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100">
              <Trash2 size={32} className="animate-bounce" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Remove Unit?</h3>
            <p className="text-sm font-bold text-slate-500 leading-relaxed mb-8">
              Are you sure you want to permanently delete the <span className="text-red-600 font-black">{t(`depts.${confirmDelete}`)}</span> department? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setConfirmDelete(null)} 
                className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black hover:bg-slate-200 transition-all uppercase text-xs tracking-widest"
              >
                Keep it
              </button>
              <button 
                onClick={handleDelete} 
                className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-red-700 transition-all uppercase text-xs tracking-widest"
              >
                Delete Unit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepartmentManagement;
