
import React, { useState } from 'react';
import { useSystemConfig } from '../../contexts/SystemConfigContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { 
  ShieldCheck, Lock, Unlock, Users, ChevronRight, Eye, Edit3, Trash2, 
  ArrowRightLeft, ShieldAlert, Check, X, Layers, AlertTriangle, 
  FileText, Wallet, Package, BarChart2
} from 'lucide-react';
import { UserRole } from '../../types';

const AdminPermissions: React.FC = () => {
  const { config, updateRoleConfig } = useSystemConfig();
  const { addLog } = useData();
  const { lang } = useLanguage();
  const isHindi = lang === 'hi';

  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.DOCTOR);

  const capabilityNodes = [
    { key: 'VIEW', label: 'View Records', icon: <Eye size={16}/> },
    { key: 'EDIT', label: 'Modify Data', icon: <Edit3 size={16}/> },
    { key: 'APPROVE', label: 'Approve Actions', icon: <ShieldCheck size={16}/> },
    { key: 'DISABLE', label: 'Quarantine Nodes', icon: <ShieldAlert size={16}/> },
    { key: 'TRANSFER', label: 'Internal Referrals', icon: <ArrowRightLeft size={16}/> },
    { key: 'MEDICAL', label: 'Access Clinical Data', icon: <Layers size={16}/> },
    { key: 'REPORTS', label: 'Manage Analytics', icon: <BarChart2 size={16}/> },
    { key: 'BILLING', label: 'Manage Finance', icon: <Wallet size={16}/> },
    { key: 'INVENTORY', label: 'Manage Inventory', icon: <Package size={16}/> },
  ];

  const togglePermission = (perm: string) => {
    if (selectedRole === UserRole.ADMIN) return; // Prevent lockout
    const current = config.roleConfigs[selectedRole]?.permissions || [];
    const updated = current.includes(perm) 
      ? current.filter(p => p !== perm) 
      : [...current, perm];
    
    updateRoleConfig(selectedRole, { permissions: updated });
    addLog(`RBAC Sync: ${selectedRole} permissions updated [${perm}]`, 'Security Hub');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{isHindi ? 'सिक्योरिटी एक्सेस मैट्रिक्स' : 'Access Capability Matrix'}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Role-Based Access Control (RBAC) Node Orchestration</p>
        </div>
        <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-white/10 text-white flex items-center gap-3">
           <Lock size={18} className="text-blue-400" />
           <span className="text-[10px] font-black uppercase tracking-widest">Protocol: Live Sync Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
         <div className="lg:col-span-1 space-y-3">
            {Object.values(UserRole).map(role => (
               <button 
                 key={role}
                 onClick={() => setSelectedRole(role)}
                 className={`w-full p-6 rounded-[2rem] border transition-all flex items-center justify-between group ${
                    selectedRole === role ? 'bg-blue-600 text-white border-blue-600 shadow-xl' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                 }`}
               >
                  <div className="flex items-center gap-4">
                     <Users size={20} />
                     <span className="font-black text-xs uppercase tracking-widest">{role}</span>
                  </div>
                  <ChevronRight size={16} className={selectedRole === role ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
               </button>
            ))}
         </div>

         <div className="lg:col-span-3 bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm space-y-10">
            <div className="flex items-center gap-6 border-b border-slate-50 pb-8">
               <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center font-black text-2xl shadow-inner">{selectedRole.charAt(0)}</div>
               <div>
                  <h3 className="text-3xl font-black text-slate-900 leading-none">{selectedRole} Capabilities</h3>
                  <p className="text-slate-400 font-bold text-sm mt-1">Configure live system privileges for this role cluster.</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {capabilityNodes.map(p => {
                  const isActive = (config.roleConfigs[selectedRole]?.permissions || []).includes(p.key);
                  return (
                    <div key={p.key} className="p-8 bg-slate-50 rounded-[2.5rem] border border-transparent hover:border-blue-100 transition-all flex items-center justify-between group">
                       <div className="flex items-center gap-5">
                          <div className={`p-4 rounded-2xl shadow-sm transition-all ${isActive ? 'bg-white text-blue-600' : 'bg-white/50 text-slate-300 opacity-50'}`}>{p.icon}</div>
                          <div>
                             <p className="font-black text-slate-800 text-sm">{p.label}</p>
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">NODE: {p.key}</p>
                          </div>
                       </div>
                       <button 
                         disabled={selectedRole === UserRole.ADMIN}
                         onClick={() => togglePermission(p.key)}
                         className={`w-14 h-8 rounded-full relative transition-all shadow-inner disabled:opacity-30 ${isActive ? 'bg-emerald-500' : 'bg-slate-300'}`}
                       >
                          <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full shadow-md transition-all ${isActive ? 'right-1.5' : 'left-1.5'}`} />
                       </button>
                    </div>
                  );
               })}
            </div>

            <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex items-start gap-6">
               <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-600"><AlertTriangle size={20}/></div>
               <p className="text-xs font-bold text-blue-800 leading-relaxed italic">Changes to this matrix are broadcasted to all HMS nodes instantly. Unauthorized capability toggling is recorded in the master audit log.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminPermissions;
