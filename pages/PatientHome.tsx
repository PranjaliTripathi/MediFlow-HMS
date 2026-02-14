
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, Filter, Calendar, HeartPulse, FlaskConical, Monitor, 
  ChevronRight, ArrowLeft, ArrowRight, ShieldAlert, Phone, Droplet, 
  AlertTriangle, Clock, MapPin, UserCheck, Activity, Heart, Scale, 
  Thermometer, Info, Download, ShieldCheck, User as UserIcon, Baby, Stethoscope, Cross,
  Shield, UserRound
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
// Correctly import User and Appointment as types
import { User, Appointment } from '../types';
import { MOCK_NEW_CARE_SERVICES } from '../constants';

interface PatientHomeProps {
  currentUser: User;
}

const PatientHome: React.FC<PatientHomeProps> = ({ currentUser }) => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const { 
    doctors, departments, labTests, healthPackages, radiologyScans, 
    appointments, auditLogs, addAppointment, healthProfiles
  } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [viewState, setViewState] = useState<'MAIN' | 'SERVICE_DETAIL' | 'EMERGENCY'>('MAIN');
  const [selectedService, setSelectedService] = useState<any>(null);
  const [serviceType, setServiceType] = useState<'CHECKUP' | 'LAB' | 'RADIOLOGY' | 'MOTHERCHILD' | 'NURSING' | 'CRITICAL' | null>(null);

  const patientId = currentUser.id;

  // Time-based Greeting Logic
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return t('greetings.morning');
    if (hour >= 12 && hour < 17) return t('greetings.afternoon');
    if (hour >= 17 && hour < 21) return t('greetings.evening');
    return t('greetings.night');
  }, [t]);

  // Filtered Doctors Logic (Top 3)
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           doc.department?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'ALL' || doc.department === selectedDept;
      return matchesSearch && matchesDept;
    }).slice(0, 3);
  }, [doctors, searchQuery, selectedDept]);

  // Vitals Logic
  const getLatestAudit = (type: string) => {
    return auditLogs.filter(l => l.patientId === patientId && l.dataType === type)[0] || null;
  };

  const nextAppointment = useMemo(() => {
    return appointments
      .filter(a => a.patientId === patientId && a.status !== 'CANCELLED')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
  }, [appointments, patientId]);

  const handleBooking = (service: any) => {
    const newApt: Appointment = {
      id: `BK-${Date.now().toString().slice(-6)}`,
      doctorId: 'SYSTEM_POOL',
      doctorName: service.name,
      patientId: currentUser.id,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
      time: '10:00 AM',
      status: 'PENDING',
      type: service.category || serviceType || 'Medical Service',
      amount: service.price,
      serviceCategory: serviceType as any,
      location: 'Block B, Diagnostics Wing'
    };
    addAppointment(newApt);
    alert(lang === 'hi' ? 'बुकिंग अनुरोध भेजा गया।' : 'Booking request sent successfully.');
    setViewState('MAIN');
  };

  const renderServiceDetail = () => {
    if (!selectedService) return null;
    return (
      <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
        <button onClick={() => setViewState('MAIN')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> {t('common.back')}
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
               <h2 className="text-4xl font-black text-slate-900 mb-2">{lang === 'en' ? selectedService.name : selectedService.nameHi}</h2>
               <p className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-12">{t('home.serviceInfo')}</p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-16">
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('home.purpose')}</p>
                    <p className="text-sm font-bold text-slate-700">{lang === 'en' ? selectedService.purpose : selectedService.purposeHi}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'hi' ? 'किसको जरूरत' : 'Who Needs It'}</p>
                    <p className="text-sm font-bold text-slate-700">{lang === 'en' ? selectedService.whoNeeds : selectedService.whoNeedsHi}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('home.prep')}</p>
                    <p className="text-sm font-bold text-slate-700">{lang === 'en' ? selectedService.preparation : selectedService.preparationHi}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('home.precautions')}</p>
                    <p className="text-sm font-bold text-slate-700">{lang === 'en' ? selectedService.precautions : selectedService.precautionsHi}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'hi' ? 'समय' : 'Duration'}</p>
                    <p className="text-sm font-bold text-slate-700">{lang === 'en' ? selectedService.duration : selectedService.durationHi}</p>
                  </div>
                  {selectedService.reportAvailability && (
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('home.delivery')}</p>
                    <p className="text-sm font-bold text-slate-700">{lang === 'en' ? selectedService.reportAvailability : selectedService.reportAvailabilityHi}</p>
                  </div>
                  )}
               </div>
            </div>
          </div>
          <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl flex flex-col justify-between">
             <div>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2">{lang === 'hi' ? 'शुल्क' : 'Charges'}</p>
                <p className="text-6xl font-black text-white">₹{selectedService.price}</p>
             </div>
             <button onClick={() => handleBooking(selectedService)} className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black text-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                {t('home.bookService').toUpperCase()} <ArrowRight size={24} />
             </button>
          </div>
        </div>
      </div>
    );
  };

  const renderEmergencyHub = () => {
    const isHindi = lang === 'hi';
    const profile = healthProfiles[patientId];
    
    return (
      <div className="space-y-8 animate-in zoom-in-95 duration-500 pb-20">
         <button onClick={() => setViewState('MAIN')} className="flex items-center gap-2 text-slate-400 hover:text-red-600 font-black text-xs uppercase tracking-widest transition-all">
          <ArrowLeft size={16} /> {t('common.back')}
        </button>
        
        <div className="bg-red-600 p-10 rounded-[3.5rem] text-white flex items-center justify-between shadow-2xl shadow-red-200 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="relative z-10 flex items-center gap-6">
                <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-md">
                    <ShieldAlert size={48} className="text-white" />
                </div>
                <div>
                    <h2 className="text-4xl font-black tracking-tight">{isHindi ? 'इमरजेंसी मोड' : 'Emergency Mode'}</h2>
                    <p className="text-red-100 font-bold">{isHindi ? 'त्वरित सहायता प्राप्त करें' : 'Get immediate assistance'}</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Ambulance Section */}
            <div className="bg-white p-10 rounded-[3rem] border-2 border-red-50 shadow-sm space-y-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><HeartPulse className="text-red-600" /> {isHindi ? 'एम्बुलेंस' : 'Ambulance'}</h3>
                  <div className="mt-6 p-5 bg-red-50 rounded-2xl flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black text-red-400 uppercase">{isHindi ? 'संपर्क' : 'Contact'}</p>
                        <p className="text-2xl font-black text-red-600">108</p>
                      </div>
                      <Shield className="text-red-200" size={32} />
                  </div>
                </div>
                <button className="w-full py-4 bg-red-600 text-white rounded-2xl font-black text-sm uppercase shadow-lg shadow-red-100 flex items-center justify-center gap-2 hover:bg-red-700 transition-all">
                  <Phone size={18} /> {isHindi ? 'एम्बुलेंस बुलाएं' : 'Call Ambulance'}
                </button>
            </div>

            {/* Police Section */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Shield className="text-blue-600" /> {isHindi ? 'पुलिस' : 'Police'}</h3>
                  <div className="mt-6 p-5 bg-blue-50 rounded-2xl flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black text-blue-400 uppercase">{isHindi ? 'संपर्क' : 'Contact'}</p>
                        <p className="text-2xl font-black text-blue-600">100</p>
                      </div>
                      <ShieldAlert size={32} className="text-blue-200" />
                  </div>
                </div>
                <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase shadow-lg shadow-blue-100 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">
                  <Phone size={18} /> {isHindi ? 'पुलिस बुलाएं' : 'Call Police'}
                </button>
            </div>

            {/* Personal Emergency Contact */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><UserRound className="text-emerald-500" /> {isHindi ? 'व्यक्तिगत आपातकालीन संपर्क' : 'Personal Emergency Contact'}</h3>
                  <div className="mt-6 p-5 bg-emerald-50 rounded-2xl">
                      <p className="text-[10px] font-black text-emerald-400 uppercase">{isHindi ? 'भाई' : 'Brother'}</p>
                      <p className="text-xl font-black text-slate-900">Ramesh Prakash</p>
                      <p className="text-lg font-black text-emerald-600 mt-1">9876543210</p>
                  </div>
                </div>
                <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all">
                  <Phone size={18} /> {isHindi ? 'कॉल करें' : 'Call'}
                </button>
            </div>
        </div>

        {/* Quick Health Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 space-y-4">
             <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Droplet className="text-red-500" size={16}/> {isHindi ? 'रक्त समूह' : 'Blood Group'}</h4>
             <p className="text-3xl font-black text-slate-900">{profile?.bloodGroup || 'O+'}</p>
          </div>
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 space-y-4">
             <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><AlertTriangle className="text-orange-500" size={16}/> {isHindi ? 'एलर्जी' : 'Allergies'}</h4>
             <div className="flex flex-wrap gap-2">
                {profile?.allergies.map(a => (
                    <span key={a} className="px-3 py-1 bg-white border border-orange-100 text-orange-600 rounded-lg font-black text-[10px] uppercase">{a}</span>
                )) || <p className="text-slate-400 font-bold">{isHindi ? 'कोई रिकॉर्ड नहीं' : 'No records'}</p>}
             </div>
          </div>
        </div>
      </div>
    );
  };

  if (viewState === 'SERVICE_DETAIL') return renderServiceDetail();
  if (viewState === 'EMERGENCY') return renderEmergencyHub();

  const handleSvcClick = (svcId: string) => {
    navigate('/patient/appointments', { state: { openService: svcId } });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">{t('patientPortal.welcome')}, {currentUser.name} जी</h1>
          <p className="text-slate-500 font-bold mt-1">{greeting}</p>
        </div>
        <button 
            onClick={() => setViewState('EMERGENCY')}
            className="flex items-center gap-3 px-8 py-4 bg-red-600 text-white rounded-2xl font-black shadow-xl shadow-red-100 hover:bg-red-700 active:scale-95 transition-all"
        >
            <ShieldAlert size={24} />
            <span>{t('home.emergencyBtn').toUpperCase()}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Section A: Find a Doctor */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><Search className="text-blue-600" /> Find a Doctor</h3>
                    <div className="flex flex-1 max-w-lg gap-3">
                        <input 
                            type="text" 
                            placeholder="Name or specialty..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none transition-all"
                        />
                        <select 
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                            className="p-4 bg-slate-50 rounded-2xl font-black text-xs uppercase outline-none cursor-pointer"
                        >
                            <option value="ALL">All Depts</option>
                            {departments.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {filteredDoctors.length > 0 ? filteredDoctors.map(doc => (
                        <div key={doc.id} className="p-6 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:border-blue-200 transition-all group">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-black text-blue-600 mb-6 shadow-sm border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                {doc.name.charAt(4)}
                            </div>
                            <h4 className="font-black text-slate-900 leading-tight">{doc.name}</h4>
                            <p className="text-[10px] font-black text-slate-400 uppercase mt-1">{doc.department}</p>
                            <button 
                                onClick={() => navigate(`/doctor/${doc.id}`)}
                                className="w-full py-3 bg-white border-2 border-blue-100 text-blue-600 rounded-xl font-black text-[10px] uppercase mt-6 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                            >
                                {t('doctors.bookBtn')}
                            </button>
                        </div>
                    )) : (
                        <div className="col-span-full py-10 text-center text-slate-300 font-black uppercase tracking-widest opacity-50">No Results Found</div>
                    )}
                </div>
                <div className="pt-4 text-center border-t border-slate-50">
                    <Link to="/doctors" className="inline-flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest hover:underline">
                        {t('home.viewSpecialists')} <ChevronRight size={16} />
                    </Link>
                </div>
            </div>

            {/* Section B: Quick Appointment Services */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                      { id: 'CHECKUP', label: 'हेल्थ चेकअप', icon: <HeartPulse size={32} />, data: healthPackages[0], color: 'blue' },
                      { id: 'LABTEST', label: 'लैब डायग्नोस्टिक', icon: <FlaskConical size={32} />, data: labTests[0], color: 'emerald' },
                      { id: 'RADIOLOGY', label: 'रेडियोलॉजी इमेजिंग', icon: <Monitor size={32} />, data: radiologyScans[0], color: 'purple' }
                  ].map(svc => (
                      <div 
                          key={svc.id} 
                          onClick={() => handleSvcClick(svc.id)}
                          className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col items-center text-center"
                      >
                          <div className={`w-16 h-16 bg-${svc.color}-50 text-${svc.color}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                              {svc.icon}
                          </div>
                          <h4 className="font-black text-slate-900">{svc.label}</h4>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Instant Booking</p>
                      </div>
                  ))}
              </div>
              
              {/* NEW CARE OPTIONS Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                      { id: 'MOTHERCHILD', label: t('services.motherChild'), icon: <Baby size={32} />, data: MOCK_NEW_CARE_SERVICES[0], color: 'rose' },
                      { id: 'NURSING', label: t('services.nursing'), icon: <Stethoscope size={32} />, data: MOCK_NEW_CARE_SERVICES[1], color: 'indigo' },
                      { id: 'CRITICAL', label: t('services.critical'), icon: <Cross size={32} />, data: MOCK_NEW_CARE_SERVICES[2], color: 'red' }
                  ].map(svc => (
                      <div 
                          key={svc.id} 
                          onClick={() => handleSvcClick(svc.id)}
                          className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col items-center text-center"
                      >
                          <div className={`w-16 h-16 bg-${svc.color}-50 text-${svc.color}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                              {svc.icon}
                          </div>
                          <h4 className="font-black text-slate-900">{svc.label}</h4>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Specialist Care</p>
                      </div>
                  ))}
              </div>
            </div>
        </div>

        {/* Right Sidebar: Health Snapshot & Upcoming */}
        <div className="space-y-8">
            {/* Section D: Quick Health Snapshot */}
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-3"><Activity className="text-blue-600" /> {t('patientPortal.vitals')}</h3>
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { icon: <HeartPulse className="text-red-500" size={20} />, label: 'BP', value: getLatestAudit('BP')?.newValue || '120/80', log: getLatestAudit('BP') },
                        { icon: <Activity className="text-orange-500" size={20} />, label: 'Sugar', value: getLatestAudit('Sugar')?.newValue || '110', log: getLatestAudit('Sugar') },
                        { icon: <Heart className="text-rose-500" size={20} />, label: 'HR', value: getLatestAudit('Heart Rate')?.newValue || '72', log: getLatestAudit('Heart Rate') },
                        { icon: <Scale className="text-blue-500" size={20} />, label: 'Weight', value: getLatestAudit('Weight')?.newValue || '68', log: getLatestAudit('Weight') }
                    ].map(stat => (
                        <div key={stat.label} className="p-4 bg-slate-50 rounded-2xl">
                            <div className="flex items-center gap-2 mb-2">
                                {stat.icon}
                                <span className="text-[10px] font-black text-slate-400 uppercase">{stat.label}</span>
                            </div>
                            <p className="text-xl font-black text-slate-900">{stat.value}</p>
                            {stat.log && <p className="text-[8px] font-bold text-slate-400 mt-1 uppercase">{stat.log.updateDate}</p>}
                        </div>
                    ))}
                </div>
                <button onClick={() => navigate('/patient/records')} className="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-100 transition-all flex items-center justify-center gap-2">
                    View Full History <ChevronRight size={14} />
                </button>
            </div>

            {/* Section C: Upcoming Appointment Preview */}
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl space-y-8 relative overflow-hidden group">
                <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <h3 className="text-xl font-black flex items-center gap-3 relative z-10"><Clock className="text-blue-400" /> {t('home.activeBooking')}</h3>
                {nextAppointment ? (
                    <div className="space-y-6 relative z-10">
                        <div>
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Specialist</p>
                            <p className="text-xl font-black text-white">{nextAppointment.doctorName}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Date & Time</p>
                                <p className="font-black text-white text-sm">{nextAppointment.date} <br/> {nextAppointment.time}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Status</p>
                                <p className={`text-xs font-black uppercase ${nextAppointment.status === 'ACCEPTED' ? 'text-emerald-400' : 'text-blue-400'}`}>{nextAppointment.status}</p>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                            <MapPin size={16} className="text-blue-400" />
                            <p className="text-xs font-bold text-white/60">{nextAppointment.location}</p>
                        </div>
                        <button onClick={() => navigate('/patient/appointments')} className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                            View Details
                        </button>
                    </div>
                ) : (
                    <div className="py-10 text-center opacity-30 relative z-10">
                        <Calendar size={48} className="mx-auto mb-4" />
                        <p className="font-black text-xs uppercase">No upcoming bookings</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default PatientHome;
