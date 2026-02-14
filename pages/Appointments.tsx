
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Calendar, 
  Search, 
  Filter, 
  Clock, 
  MoreVertical, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Plus,
  Trash2
} from 'lucide-react';

const Appointments: React.FC = () => {
  const { t, lang } = useLanguage();
  const { appointments, updateAppointment, deleteAppointment } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = appointments.filter(a => 
    a.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (a.type && a.type.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'SCHEDULED': return <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-wider">{t('aptStatus.SCHEDULED')}</span>;
      case 'COMPLETED': return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-wider">{t('aptStatus.COMPLETED')}</span>;
      case 'CANCELLED': return <span className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-wider">{t('aptStatus.CANCELLED')}</span>;
      default: return <span className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-wider">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('nav.appointments')}</h1>
          <p className="text-slate-500 font-bold">{t('admin.manageApts')}</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100">
          <Plus size={20} />
          <span>{t('common.add')}</span>
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder={t('common.search')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none transition-all font-bold"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center space-x-2 px-6 py-3 text-slate-600 hover:bg-white rounded-2xl transition-all font-black border border-slate-200">
              <Filter size={18} />
              <span>{t('patients.filter')}</span>
            </button>
            <button className="flex items-center space-x-2 px-6 py-3 bg-blue-50 text-blue-600 rounded-2xl transition-all font-black">
              <Calendar size={18} />
              <span>{t('common.today')}</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">{t('dashboard.stats.appointments')}</th>
                <th className="px-8 py-5">{t('nav.patients')}</th>
                <th className="px-8 py-5">{t('admin.time')}</th>
                <th className="px-8 py-5">{t('common.status')}</th>
                <th className="px-8 py-5 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div>
                      <p className="font-black text-slate-900">{apt.doctorName}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-tight">{apt.type}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500">
                        {apt.patientId.charAt(0)}
                      </div>
                      <p className="text-sm font-bold text-slate-700">ID: {apt.patientId}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <p className="text-sm font-black text-slate-900">{apt.date}</p>
                      <div className="flex items-center gap-1 text-slate-400 font-black text-[10px] uppercase">
                        <Clock size={12} />
                        {apt.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {getStatusBadge(apt.status)}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center space-x-1">
                      <button 
                        onClick={() => updateAppointment({ ...apt, status: 'COMPLETED' })}
                        className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all"
                        title={t('aptStatus.COMPLETED')}
                      >
                        <CheckCircle2 size={18} />
                      </button>
                      <button 
                        onClick={() => updateAppointment({ ...apt, status: 'CANCELLED' })}
                        className="p-2 text-orange-500 hover:bg-orange-50 rounded-xl transition-all"
                        title={t('aptStatus.CANCELLED')}
                      >
                        <XCircle size={18} />
                      </button>
                      <button 
                        onClick={() => deleteAppointment(apt.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        title={t('common.delete')}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-20 text-center space-y-4">
              <div className="bg-slate-50 inline-block p-6 rounded-full">
                <AlertCircle size={48} className="text-slate-300" />
              </div>
              <p className="text-slate-400 font-black">{t('common.noData')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
