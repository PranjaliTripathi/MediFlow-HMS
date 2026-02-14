
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Plus, 
  Search, 
  Filter, 
  ExternalLink, 
  Droplet, 
  X, 
  User as UserIcon, 
  MapPin, 
  Phone, 
  Calendar, 
  Activity,
  UserCircle,
  Clock,
  ShieldCheck,
  IdCard,
  UserRound
} from 'lucide-react';
import { Patient } from '../types';

const Patients: React.FC = () => {
  const { t, lang } = useLanguage();
  const { patients, addPatient, deletePatient } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'MALE' as Patient['gender'], bloodGroup: 'A+', phone: '', address: '', status: 'OUTPATIENT' as Patient['status']
  });

  const filteredPatients = patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient: Patient = {
      id: `P${(patients.length + 1).toString().padStart(3, '0')}`,
      ...formData, 
      age: parseInt(formData.age), 
      lastVisit: new Date().toISOString().split('T')[0]
    } as Patient;
    
    addPatient(newPatient);
    setIsRegModalOpen(false);
    setFormData({
      name: '', age: '', gender: 'MALE', bloodGroup: 'A+', phone: '', address: '', status: 'OUTPATIENT'
    });
  };

  const getStatusBadge = (status: string) => {
    const isHindi = lang === 'hi';
    const inpatientLabel = isHindi ? 'इनपेशेंट' : 'Inpatient';
    const outpatientLabel = isHindi ? 'आउटपेशेंट' : 'Outpatient';
    
    return (
      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${status === 'INPATIENT' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
        {status === 'INPATIENT' ? inpatientLabel : outpatientLabel}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('patients.title')}</h1>
          <p className="text-slate-500 font-bold">{t('patients.subtitle')}</p>
        </div>
        <button onClick={() => setIsRegModalOpen(true)} className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-black shadow-xl hover:bg-blue-700 transition-all">
          <Plus size={20} />
          <span>{t('patients.newReg')}</span>
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 sm:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder={t('patients.searchPlaceholder')} 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none focus:border-blue-500 transition-all" 
            />
          </div>
          <button className="flex items-center space-x-2 px-6 py-3 text-slate-600 hover:bg-slate-50 rounded-2xl font-black border border-slate-200">
            <Filter size={18} />
            <span>{t('patients.filter')}</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-5">{t('common.details')}</th>
                <th className="px-8 py-5">{t('common.status')}</th>
                <th className="px-8 py-5">{t('common.contact')}</th>
                <th className="px-8 py-5">{t('common.bloodGroup')}</th>
                <th className="px-8 py-5">{t('patients.profile.lastVisit')}</th>
                <th className="px-8 py-5 text-center">{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => (
                <tr 
                  key={patient.id} 
                  onClick={() => setSelectedPatient(patient)}
                  className="hover:bg-blue-50/40 transition-all cursor-pointer group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 text-blue-600 flex items-center justify-center font-black text-lg group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        {patient.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 group-hover:text-blue-700 transition-colors">{patient.name}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-tight">#{patient.id} • {patient.age} {t('common.years')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {getStatusBadge(patient.status)}
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-700">{patient.phone}</td>
                  <td className="px-8 py-6 font-black text-slate-800">
                    <div className="flex items-center gap-1">
                      <Droplet size={14} className="text-red-500" />
                      {patient.bloodGroup}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-500">{patient.lastVisit}</td>
                  <td className="px-8 py-6 text-center">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPatient(patient);
                      }}
                      className="p-2.5 bg-slate-50 text-slate-400 hover:bg-white hover:text-blue-600 rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100"
                    >
                      <ExternalLink size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPatients.length === 0 && (
            <div className="py-24 text-center">
              <div className="bg-slate-50 inline-block p-6 rounded-full mb-4">
                <Search size={48} className="text-slate-300" />
              </div>
              <p className="font-black text-slate-400">{t('common.noData')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Registration Modal */}
      {isRegModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in" onClick={() => setIsRegModalOpen(false)} />
          <div className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden p-10 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-900">{t('patients.form.title')}</h2>
              <button onClick={() => setIsRegModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 ml-1 uppercase tracking-widest">{t('patients.form.name')}</label>
                <input 
                  type="text" 
                  placeholder={t('patients.form.name')} 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl font-bold focus:border-blue-500 focus:bg-white outline-none transition-all shadow-sm" 
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 ml-1 uppercase tracking-widest">{t('patients.form.age')}</label>
                  <input 
                    type="number" 
                    placeholder={t('patients.form.age')} 
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl font-bold focus:border-blue-500 focus:bg-white outline-none transition-all shadow-sm" 
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 ml-1 uppercase tracking-widest">{t('patients.form.phone')}</label>
                  <input 
                    type="text" 
                    placeholder={t('patients.form.phone')} 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl font-bold focus:border-blue-500 focus:bg-white outline-none transition-all shadow-sm" 
                    required
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all text-lg mt-4">
                {t('patients.form.submit')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Visually Distinct Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in" onClick={() => setSelectedPatient(null)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[3.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-slate-100 flex flex-col">
            {/* Split Decorative Header */}
            <div className="h-36 bg-gradient-to-br from-indigo-600 via-blue-600 to-blue-500 relative shrink-0">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
              <button 
                onClick={() => setSelectedPatient(null)} 
                className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all backdrop-blur-md z-20"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="px-10 pb-10 -mt-16 relative bg-white rounded-t-[3.5rem] flex-1">
              {/* Profile Overview Section */}
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 mb-10">
                <div className="w-32 h-32 bg-white rounded-[2.5rem] border-[6px] border-white shadow-2xl flex items-center justify-center text-4xl font-black text-blue-600 overflow-hidden shrink-0 relative">
                  <div className="absolute inset-0 bg-blue-50/50" />
                  <span className="relative z-10">{selectedPatient.name.charAt(0)}</span>
                </div>
                <div className="flex-1 pb-2 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none">{selectedPatient.name}</h2>
                    <div className="flex justify-center sm:justify-start">
                      {getStatusBadge(selectedPatient.status)}
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4">
                    <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">ID: {selectedPatient.id}</span>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <UserRound size={14} className="text-slate-300" />
                      {selectedPatient.age} {t('common.years')} • {selectedPatient.gender === 'MALE' ? (lang === 'hi' ? 'पुरुष' : 'Male') : (lang === 'hi' ? 'महिला' : 'Female')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Information Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* Contact Info */}
                <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('common.contact')}</p>
                      <p className="font-black text-slate-800">{selectedPatient.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-red-100 text-red-600 rounded-xl">
                      <Droplet size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('common.bloodGroup')}</p>
                      <p className="font-black text-slate-800">{selectedPatient.bloodGroup}</p>
                    </div>
                  </div>
                </div>

                {/* History Quick-view */}
                <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t('patients.profile.lastVisit')}</p>
                      <p className="font-black text-slate-800">{selectedPatient.lastVisit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-amber-100 text-amber-600 rounded-xl">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Account Status</p>
                      <p className="font-black text-slate-800">Verified Patient</p>
                    </div>
                  </div>
                </div>

                {/* Address - Full Width Column */}
                <div className="sm:col-span-2 p-6 bg-slate-900 rounded-[2rem] text-white shadow-xl shadow-slate-200 relative overflow-hidden group">
                  <MapPin className="absolute -right-4 -bottom-4 text-white/5 w-32 h-32 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <MapPin size={18} className="text-blue-400" />
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Current Address</p>
                    </div>
                    <p className="font-bold text-slate-200 leading-relaxed text-sm">
                      {selectedPatient.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Footer inside Modal */}
              <div className="flex items-center gap-3 pt-2">
                <button 
                  onClick={() => setSelectedPatient(null)}
                  className="flex-1 py-4 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black rounded-2xl transition-all"
                >
                  {t('common.close')}
                </button>
                <button className="flex-[2] py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2">
                  <Calendar size={20} />
                  {lang === 'hi' ? 'रिपोर्ट्स देखें' : 'View Reports'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Patients;
