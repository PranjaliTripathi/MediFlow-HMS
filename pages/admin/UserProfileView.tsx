
import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  ArrowLeft, ShieldCheck, Save, Edit3, Mail, Smartphone, Fingerprint, Lock, RefreshCw, Key
} from 'lucide-react';
import { User, UserRole } from '../../types';

const AdminUserProfileView: React.FC<{ editMode?: boolean }> = ({ editMode: initialEditMode = false }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { users, updateUser, addLog } = useData();
  const { lang } = useLanguage();
  
  const user = useMemo(() => users.find(u => u.id === id), [users, id]);
  const [editMode, setEditMode] = useState(initialEditMode);
  const [formData, setFormData] = useState<User | null>(user || null);

  if (!user || !formData) {
    return <div className="p-20 text-center font-black">Identity Node Not Found</div>;
  }

  const handleSave = () => {
    updateUser(formData);
    addLog(`User Identity ${formData.name} modified by Admin`, 'Security Desk');
    setEditMode(false);
    alert('Identity parameters synchronized');
  };

  const handlePasswordReset = () => {
    const newPass = prompt('Enter temporary password:');
    if (newPass) {
      updateUser({ id: user.id, password: newPass });
      addLog(`Password manual override for ${user.id} by Admin`, 'Security Desk');
      alert('Password synchronized');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/admin/users')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> Back to IAM Console
        </button>
        <div className="flex gap-3">
          <button 
            onClick={handlePasswordReset}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-sm hover:bg-slate-50 transition-all shadow-sm"
          >
            <Key size={18}/> Reset Auth
          </button>
          <button 
            onClick={() => editMode ? handleSave() : setEditMode(true)}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black text-sm transition-all shadow-lg ${
              editMode ? 'bg-emerald-600 text-white shadow-emerald-100' : 'bg-slate-900 text-white shadow-slate-200'
            }`}
          >
            {editMode ? <Save size={18}/> : <Edit3 size={18}/>}
            {editMode ? 'Synchronize Node' : 'Edit IAM Parameters'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden">
         <div className="h-40 bg-gradient-to-r from-slate-800 to-slate-900 relative">
            <div className="absolute top-0 right-0 p-10 opacity-10"><Fingerprint size={120} className="text-white"/></div>
         </div>
         <div className="px-12 pb-12">
            <div className="flex flex-col md:flex-row items-end -mt-16 gap-8 mb-12">
               <div className="w-32 h-32 rounded-[2.5rem] border-8 border-white bg-slate-100 flex items-center justify-center text-5xl font-black text-slate-400 shadow-xl overflow-hidden">
                  {user.name.charAt(0)}
               </div>
               <div className="flex-1 space-y-1 mb-2">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">{user.name}</h2>
                  <p className="text-blue-600 font-black uppercase text-xs tracking-widest flex items-center gap-2">
                    <ShieldCheck size={18}/> {user.role} Hierarchy Node
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-6">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b pb-2">Core Identity</h3>
                  <div className="space-y-4">
                     <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-500">Legal Full Name</label>
                        {editMode ? (
                          <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500" />
                        ) : (
                          <div className="p-4 bg-slate-50 rounded-2xl font-black text-slate-700">{user.name}</div>
                        )}
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-500">Global Email Node</label>
                        {editMode ? (
                          <input value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500" />
                        ) : (
                          <div className="p-4 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Mail size={16} className="text-blue-500"/> {user.email}</div>
                        )}
                     </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b pb-2">Hierarchy Control</h3>
                  <div className="space-y-4">
                     <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-500">IAM Role Definition</label>
                        {editMode ? (
                          <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value as UserRole})} className="w-full p-4 bg-slate-50 rounded-2xl font-black outline-none cursor-pointer">
                             {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                          </select>
                        ) : (
                          <div className="p-4 bg-slate-50 rounded-2xl font-black text-slate-700">{user.role}</div>
                        )}
                     </div>
                     <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-500">Authorization State</label>
                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                           <span className={`font-black text-sm uppercase ${user.disabledInfo?.active ? 'text-red-500' : 'text-emerald-600'}`}>{user.disabledInfo?.active ? 'SUSPENDED' : 'AUTHORIZED'}</span>
                           <button 
                             onClick={() => updateUser({ id: user.id, disabledInfo: { ...user.disabledInfo, active: !user.disabledInfo?.active } as any })}
                             className="p-2 bg-white rounded-xl shadow-sm hover:text-blue-600 transition-all"
                           >
                             <RefreshCw size={16}/>
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminUserProfileView;
