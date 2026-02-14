import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Search, MapPin, Calendar, Filter, Stethoscope, 
  UserCircle, Clock, X, ChevronRight, IdCard, Info, AlertCircle, ChevronDown,
  Sun, CloudSun, UserPlus, Phone, CheckCircle2, CalendarDays, ChevronLeft
} from 'lucide-react';

const DoctorDirectory: React.FC = () => {
  const { t, lang } = useLanguage();
  const { doctors, departments, addAppointment } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Integrated Booking Modal State (Synced with DoctorProfile)
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [bookingDoc, setBookingDoc] = useState<any>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [guestInfo, setGuestInfo] = useState({ name: '', phone: '' });
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    type: 'routine'
  });

  const [viewDate, setViewDate] = useState(new Date());

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredDoctors = useMemo(() => doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (doc.city && doc.city.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDept = selectedDept === 'ALL' || doc.department === selectedDept;
    return matchesSearch && matchesDept;
  }), [doctors, searchTerm, selectedDept]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDoc || !bookingData.date || !bookingData.time) return;

    const appointmentId = `A-${Date.now().toString().slice(-6)}`;
    const finalPatientId = isGuest ? `GST-${Date.now().toString().slice(-4)}` : 'P001';
    
    const newApt = {
      id: appointmentId,
      doctorId: bookingDoc.id,
      doctorName: bookingDoc.name,
      patientId: finalPatientId,
      date: bookingData.date,
      time: bookingData.time,
      status: 'PENDING' as const,
      type: t(`doctorProfile.bookingModal.types.${bookingData.type}`),
      notes: isGuest ? `Guest: ${guestInfo.name}, Phone: ${guestInfo.phone}` : ''
    };

    addAppointment(newApt);
    setIsBooked(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setIsBooked(false);
    setIsGuest(false);
    setBookingDoc(null);
    setGuestInfo({ name: '', phone: '' });
    setBookingData({ date: '', time: '', type: 'routine' });
    setViewDate(new Date());
  };

  const openBooking = (doc: any) => {
    setBookingDoc(doc);
    setIsBookingOpen(true);
  };

  // Calendar Helpers (Synced with DoctorProfile)
  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    const padding = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    for (let i = 0; i < padding; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));
    return days;
  }, [viewDate]);

  const monthName = viewDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const isSelected = (date: Date) => bookingData.date === date.toISOString().split('T')[0];
  const isPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };
  const isAvailable = (date: Date) => date.getDay() !== 0 && !(date.getDate() % 7 === 0);

  const timeSlots = {
    morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    afternoon: ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM']
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-12 rounded-[3.5rem] text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="relative z-10">
          <h1 className="text-4xl font-black mb-4 tracking-tight">{t('doctors.title')}</h1>
          <p className="text-blue-100 text-lg font-bold opacity-90 max-w-2xl">{t('doctors.subtitle')}</p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm relative z-40">
          <div className="relative flex-1 w-full group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={24} />
            <input 
              type="text" 
              placeholder={t('doctors.searchPlaceholder')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-slate-50 border-2 border-transparent rounded-[2rem] focus:border-blue-600 focus:bg-white outline-none transition-all text-lg font-bold"
            />
          </div>
          
          <div className="relative" ref={filterRef}>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-3 px-8 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all border-2 ${
                isFilterOpen || selectedDept !== 'ALL'
                ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-100'
                : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'
              }`}
            >
              <Filter size={20} />
              <span>{selectedDept === 'ALL' ? t('doctors.filterTitle') : t(`depts.${selectedDept}`)}</span>
              <ChevronDown size={18} className={`transition-transform duration-300 ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>

            {isFilterOpen && (
              <div className="absolute right-0 top-full mt-3 w-72 bg-white border border-slate-100 shadow-2xl rounded-[2.5rem] py-4 animate-in slide-in-from-top-4 duration-300 overflow-hidden ring-1 ring-black/5">
                <button 
                  onClick={() => { setSelectedDept('ALL'); setIsFilterOpen(false); }}
                  className={`w-full text-left px-8 py-4 text-xs font-black uppercase tracking-widest transition-all ${selectedDept === 'ALL' ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:bg-slate-50'}`}
                >
                  {t('doctors.allDepts')}
                </button>
                <div className="max-h-80 overflow-y-auto scrollbar-hide">
                  {departments.map(dept => (
                    <button 
                      key={dept}
                      onClick={() => { setSelectedDept(dept); setIsFilterOpen(false); }}
                      className={`w-full text-left px-8 py-4 text-xs font-black uppercase tracking-widest transition-all ${selectedDept === dept ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:bg-slate-50'}`}
                    >
                      {t(`depts.${dept}`)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.length > 0 ? filteredDoctors.map(doc => (
            <div key={doc.id} className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between h-full border-t-4 border-t-blue-600">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-2xl text-blue-600 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {doc.name.charAt(4)}
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{doc.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Stethoscope size={14} className="text-blue-500" />
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{t(`depts.${doc.department}`)}</p>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter ${doc.status === 'AVAILABLE' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                    {doc.status === 'AVAILABLE' ? t('doctors.available') : t('doctors.busy')}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-slate-50/50 rounded-2xl">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t('doctors.experience')}</p>
                    <p className="text-sm font-black text-slate-700">{doc.experience}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t('doctors.city')}</p>
                    <p className="text-sm font-black text-slate-700">{doc.city}</p>
                  </div>
                  <div className="col-span-2 space-y-1">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{t('doctors.availability')}</p>
                    <div className="flex items-center gap-2 text-sm font-black text-slate-700">
                       <Clock size={14} className="text-blue-400" />
                       {doc.availability}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => navigate(`/doctor/${doc.id}`)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-black rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <UserCircle size={18} />
                  <span>{t('doctors.profileBtn')}</span>
                </button>
                <button 
                  onClick={() => openBooking(doc)}
                  className="flex-[1.5] py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
                >
                  <Calendar size={18} />
                  <span>{t('doctors.bookBtn')}</span>
                </button>
              </div>
            </div>
          )) : (
            <div className="col-span-full py-32 text-center space-y-6">
              <div className="bg-slate-50 inline-block p-10 rounded-[3rem] shadow-inner text-slate-200">
                <Search size={64} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">{t('doctors.noDoctors')}</h3>
                <p className="text-slate-500 font-bold mt-2">{t('doctors.changeSearch')}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {isBookingOpen && bookingDoc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={closeBooking} 
          />
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-slate-100 scrollbar-hide">
            <div className="bg-blue-600 p-8 text-white flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <CalendarDays size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black">{t('doctorProfile.bookingModal.title')}</h2>
                  <p className="text-blue-100 text-sm font-bold">{t('doctorProfile.bookingModal.with')} {bookingDoc.name}</p>
                </div>
              </div>
              <button onClick={closeBooking} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="p-8 bg-white">
              {isBooked ? (
                <div className="py-12 flex flex-col items-center text-center space-y-6 animate-in zoom-in-95 duration-500">
                   <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-[2.5rem] flex items-center justify-center shadow-xl shadow-emerald-100 border border-emerald-100">
                      <CheckCircle2 size={56} />
                   </div>
                   <div>
                      <h3 className="text-3xl font-black text-slate-900 mb-2">{t('doctorProfile.bookingModal.successTitle')}</h3>
                      <p className="text-slate-500 font-bold max-w-md mx-auto leading-relaxed">
                        {t('doctorProfile.bookingModal.successMessage')}
                      </p>
                   </div>
                   <div className="pt-4">
                      <button onClick={closeBooking} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">ठीक है / Done</button>
                   </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-8">
                  <div className="flex p-1 bg-slate-100 rounded-2xl">
                    <button type="button" onClick={() => setIsGuest(false)} className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${!isGuest ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Registered Patient</button>
                    <button type="button" onClick={() => setIsGuest(true)} className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isGuest ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Book as Guest</button>
                  </div>

                  {isGuest && (
                    <div className="space-y-6 animate-in slide-in-from-top-2">
                      <h3 className="font-black text-slate-800 text-lg flex items-center gap-2"><div className="w-1 h-6 bg-blue-600 rounded-full" />Patient Info</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative group">
                          <input type="text" required value={guestInfo.name} onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })} placeholder="Full Name" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-slate-700 shadow-sm" />
                          <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                        </div>
                        <div className="relative group">
                          <input type="tel" required value={guestInfo.phone} onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })} placeholder="Phone Number" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-slate-700 shadow-sm" />
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <h3 className="font-black text-slate-800 text-lg flex items-center gap-2"><div className="w-1 h-6 bg-blue-600 rounded-full" />{t('doctorProfile.bookingModal.month')}</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-black text-slate-500 uppercase tracking-widest">{monthName}</span>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))} className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"><ChevronLeft size={20} /></button>
                          <button type="button" onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))} className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"><ChevronRight size={20} /></button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 shadow-inner">
                      <div className="grid grid-cols-7 mb-4">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                          <div key={d} className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">{d}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-2">
                        {calendarDays.map((date, i) => {
                          if (!date) return <div key={`empty-${i}`} className="h-12" />;
                          const past = isPast(date);
                          const available = isAvailable(date);
                          const selected = isSelected(date);
                          return (
                            <button key={date.toISOString()} type="button" disabled={past} onClick={() => setBookingData({ ...bookingData, date: date.toISOString().split('T')[0] })} className={`h-12 rounded-2xl text-sm font-black transition-all relative group flex flex-col items-center justify-center gap-1 ${selected ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-105' : past ? 'text-slate-200 cursor-not-allowed' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600 shadow-sm'}`}>{date.getDate()} {!past && <div className={`w-1.5 h-1.5 rounded-full ${available ? (selected ? 'bg-white/50' : 'bg-emerald-400') : 'bg-red-400'}`} />}</button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-black text-slate-800 text-lg flex items-center gap-2"><div className="w-1 h-6 bg-blue-600 rounded-full" />{t('doctorProfile.bookingModal.timeLabel')}</h3>
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest pl-2"><Sun size={14} className="text-orange-400" />Morning Slots</div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {timeSlots.morning.map((t_slot) => (
                            <button key={t_slot} type="button" onClick={() => setBookingData({...bookingData, time: t_slot})} className={`py-3 rounded-xl text-xs font-black transition-all border-2 ${bookingData.time === t_slot ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'}`}>{t_slot}</button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest pl-2"><CloudSun size={14} className="text-indigo-400" />Afternoon Slots</div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {timeSlots.afternoon.map((t_slot) => (
                            <button key={t_slot} type="button" onClick={() => setBookingData({...bookingData, time: t_slot})} className={`py-3 rounded-xl text-xs font-black transition-all border-2 ${bookingData.time === t_slot ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'}`}>{t_slot}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-black text-slate-800 text-lg flex items-center gap-2"><div className="w-1 h-6 bg-blue-600 rounded-full" />{t('doctorProfile.bookingModal.typeLabel')}</h3>
                    <div className="relative group">
                      <select value={bookingData.type} onChange={(e) => setBookingData({...bookingData, type: e.target.value})} className="w-full pl-12 pr-10 py-5 bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-slate-700 shadow-sm appearance-none cursor-pointer">
                        <option value="routine">{t('doctorProfile.bookingModal.types.routine')}</option>
                        <option value="specialist">{t('doctorProfile.bookingModal.types.specialist')}</option>
                        <option value="emergency">{t('doctorProfile.bookingModal.types.emergency')}</option>
                        <option value="followup">{t('doctorProfile.bookingModal.types.followup')}</option>
                      </select>
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600"><IdCard size={20} /></div>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-600 transition-colors"><ChevronDown size={20} /></div>
                    </div>
                  </div>

                  <div className="pt-4 sticky bottom-0 bg-white pb-2">
                    <button type="submit" disabled={!bookingData.date || !bookingData.time || (isGuest && (!guestInfo.name || !guestInfo.phone))} className="w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-xl hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none flex items-center justify-center gap-3 group active:scale-95"><span>{t('doctors.bookBtn')}</span><ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" /></button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDirectory;