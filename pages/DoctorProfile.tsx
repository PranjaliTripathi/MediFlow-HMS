import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  ArrowLeft, 
  MapPin, 
  Stethoscope, 
  Award, 
  Clock, 
  Star, 
  MessageCircle, 
  ShieldCheck,
  CalendarDays,
  X,
  Calendar as CalendarIcon,
  ChevronRight,
  ChevronLeft,
  IdCard,
  User as UserIcon,
  ChevronDown,
  Sun,
  CloudSun,
  UserPlus,
  Phone,
  CheckCircle2,
  FileCheck
} from 'lucide-react';

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const { doctors, addAppointment } = useData();
  
  const doctor = useMemo(() => doctors.find(d => d.id === id), [doctors, id]);

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [guestInfo, setGuestInfo] = useState({ name: '', phone: '' });
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    type: 'routine'
  });

  const [viewDate, setViewDate] = useState(new Date());

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    const padding = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
    for (let i = 0; i < padding; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  }, [viewDate]);

  const monthName = viewDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const isSelected = (date: Date) => {
    if (!bookingData.date) return false;
    return date.toISOString().split('T')[0] === bookingData.date;
  };

  const isPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isAvailable = (date: Date) => {
    if (date.getDay() === 0) return false;
    const day = date.getDate();
    return !(day % 7 === 0); 
  };

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-black text-slate-800">{t('doctors.noDoctors')}</h2>
        <button 
          onClick={() => navigate('/doctors')}
          className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-2xl font-black shadow-lg"
        >
          {t('common.back')}
        </button>
      </div>
    );
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const appointmentId = `A-${Date.now().toString().slice(-6)}`;
    const finalPatientId = isGuest ? `GST-${Date.now().toString().slice(-4)}` : 'P001';
    const finalPatientName = isGuest ? guestInfo.name : 'Rahul Sharma';

    const newApt = {
      id: appointmentId,
      doctorId: doctor.id,
      doctorName: doctor.name,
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
    setGuestInfo({ name: '', phone: '' });
    setBookingData({ date: '', time: '', type: 'routine' });
    setViewDate(new Date());
  };

  const timeSlots = {
    morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    afternoon: ['02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM']
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate('/doctors')}
          className="p-3 hover:bg-white rounded-2xl border border-transparent hover:border-slate-200 transition-all text-slate-500"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-black text-slate-800">{doctor.name}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-center space-y-4">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-100">
              {doctor.name.charAt(4)}
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900">{doctor.name}</h2>
              <p className="text-blue-600 font-bold flex items-center justify-center mt-1">
                <Stethoscope size={16} className="mr-1" />
                {t(`depts.${doctor.department}`)}
              </p>
            </div>
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-center text-slate-500 text-sm font-bold">
                <MapPin size={16} className="mr-2 text-slate-400" />
                {doctor.location}
              </div>
              <div className="flex items-center justify-center text-slate-500 text-sm font-bold">
                <Clock size={16} className="mr-2 text-slate-400" />
                {t('doctorProfile.experience')}: {doctor.experience || '10+ ' + t('common.years')}
              </div>
            </div>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="w-full py-4 bg-blue-700 text-white rounded-2xl font-black text-lg hover:bg-blue-800 shadow-xl shadow-blue-100 transition-all mt-4 flex items-center justify-center space-x-2"
            >
              <CalendarDays size={20} />
              <span>{t('doctorProfile.bookingModal.title')}</span>
            </button>
          </div>

          <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 space-y-4">
            <h3 className="font-black text-blue-900 flex items-center">
              <ShieldCheck className="mr-2" size={20} />
              {t('doctorProfile.verifiedExpert')}
            </h3>
            <p className="text-sm text-blue-700 leading-relaxed font-bold">
              {t('doctorProfile.expertDesc')}
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6">
            <section>
              <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center">
                <MessageCircle className="mr-2 text-blue-600" size={20} />
                {t('doctorProfile.about')}
              </h3>
              <p className="text-slate-600 leading-relaxed font-bold">
                {doctor.bio || t('doctorProfile.aboutDesc')}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-50">
              <section>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center">
                  <Award className="mr-2" size={16} />
                  {t('doctorProfile.education')}
                </h3>
                <ul className="space-y-2">
                  {doctor.qualifications?.map((q, idx) => (
                    <li key={idx} className="flex items-center text-slate-700 font-bold">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2" />
                      {q}
                    </li>
                  )) || <li className="text-slate-500 italic font-bold">{t('common.noData')}</li>}
                </ul>
              </section>
              <section>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center">
                  <Star className="mr-2" size={16} />
                  {t('doctorProfile.specialties')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-sm font-bold border border-slate-100">
                    {t(`depts.${doctor.department}`)}
                  </span>
                  <span className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-sm font-bold border border-slate-100">
                    {t('doctorProfile.consultation')}
                  </span>
                </div>
              </section>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900">{t('doctorProfile.reviews')}</h3>
              <div className="flex items-center space-x-1 text-orange-400">
                <Star size={18} fill="currentColor" />
                <span className="font-black text-slate-900">4.8</span>
                <span className="text-slate-400 text-sm font-bold">(42)</span>
              </div>
            </div>

            <div className="space-y-6">
              {doctor.reviews?.map((review) => (
                <div key={review.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-slate-900">{review.patientName}</h4>
                    <span className="text-xs font-bold text-slate-400">{review.date}</span>
                  </div>
                  <div className="flex text-orange-400">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic font-bold">
                    "{review.comment}"
                  </p>
                </div>
              )) || <p className="text-slate-500 text-center py-10 font-bold">{t('doctorProfile.noReviews')}</p>}
            </div>
          </div>
        </div>
      </div>

      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={closeBooking} 
          />
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 border border-slate-100 scrollbar-hide">
            <div className="bg-blue-600 p-8 text-white flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <CalendarIcon size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black">{t('doctorProfile.bookingModal.title')}</h2>
                  <p className="text-blue-100 text-sm font-bold">{t('doctorProfile.bookingModal.with')} {doctor.name}</p>
                </div>
              </div>
              <button 
                onClick={closeBooking}
                className="p-2 hover:bg-white/20 rounded-xl transition-colors"
              >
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
                      <button 
                        onClick={closeBooking}
                        className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
                      >
                         ठीक है / Done
                      </button>
                   </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-8">
                  {/* Booking Type Switcher */}
                  <div className="flex p-1 bg-slate-100 rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setIsGuest(false)}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${!isGuest ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Registered Patient
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsGuest(true)}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${isGuest ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Book as Guest
                    </button>
                  </div>

                  {isGuest && (
                    <div className="space-y-6 animate-in slide-in-from-top-2">
                      <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                        <div className="w-1 h-6 bg-blue-600 rounded-full" />
                        Patient Information
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative group">
                          <input 
                            type="text"
                            required
                            value={guestInfo.name}
                            onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                            placeholder="Full Name"
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-slate-700 shadow-sm"
                          />
                          <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                        </div>
                        <div className="relative group">
                          <input 
                            type="tel"
                            required
                            value={guestInfo.phone}
                            onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                            placeholder="Phone Number"
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-slate-700 shadow-sm"
                          />
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                        <div className="w-1 h-6 bg-blue-600 rounded-full" />
                        {t('doctorProfile.bookingModal.month')}
                      </h3>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-black text-slate-500 uppercase tracking-widest">{monthName}</span>
                        <div className="flex gap-1">
                          <button 
                            type="button"
                            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
                            className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <button 
                            type="button"
                            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
                            className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
                          >
                            <ChevronRight size={20} />
                          </button>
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
                            <button
                              key={date.toISOString()}
                              type="button"
                              disabled={past}
                              onClick={() => setBookingData({ ...bookingData, date: date.toISOString().split('T')[0] })}
                              className={`h-12 rounded-2xl text-sm font-black transition-all relative group flex flex-col items-center justify-center gap-1 ${
                                selected 
                                ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-105' 
                                : past
                                  ? 'text-slate-200 cursor-not-allowed'
                                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400 hover:text-blue-600 shadow-sm'
                              }`}
                            >
                              {date.getDate()}
                              {!past && (
                                <div className={`w-1.5 h-1.5 rounded-full ${available ? (selected ? 'bg-white/50' : 'bg-emerald-400') : 'bg-red-400'}`} />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                      <div className="w-1 h-6 bg-blue-600 rounded-full" />
                      {t('doctorProfile.bookingModal.timeLabel')}
                    </h3>
                    
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest pl-2">
                          <Sun size={14} className="text-orange-400" />
                          Morning Slots
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {timeSlots.morning.map((t_slot) => (
                            <button
                              key={t_slot}
                              type="button"
                              onClick={() => setBookingData({...bookingData, time: t_slot})}
                              className={`py-3 rounded-xl text-xs font-black transition-all border-2 ${
                                bookingData.time === t_slot 
                                ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                                : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'
                              }`}
                            >
                              {t_slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest pl-2">
                          <CloudSun size={14} className="text-indigo-400" />
                          Afternoon Slots
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {timeSlots.afternoon.map((t_slot) => (
                            <button
                              key={t_slot}
                              type="button"
                              onClick={() => setBookingData({...bookingData, time: t_slot})}
                              className={`py-3 rounded-xl text-xs font-black transition-all border-2 ${
                                bookingData.time === t_slot 
                                ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                                : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'
                              }`}
                            >
                              {t_slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                      <div className="w-1 h-6 bg-blue-600 rounded-full" />
                      {t('doctorProfile.bookingModal.typeLabel')}
                    </h3>
                    <div className="relative group">
                      <select 
                        value={bookingData.type}
                        onChange={(e) => setBookingData({...bookingData, type: e.target.value})}
                        className="w-full pl-12 pr-10 py-5 bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-slate-700 shadow-sm appearance-none cursor-pointer"
                      >
                        <option value="routine">{t('doctorProfile.bookingModal.types.routine')}</option>
                        <option value="specialist">{t('doctorProfile.bookingModal.types.specialist')}</option>
                        <option value="emergency">{t('doctorProfile.bookingModal.types.emergency')}</option>
                        <option value="followup">{t('doctorProfile.bookingModal.types.followup')}</option>
                      </select>
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600">
                        <IdCard size={20} />
                      </div>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-600 transition-colors">
                        <ChevronDown size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 sticky bottom-0 bg-white pb-2">
                    <button 
                      type="submit"
                      disabled={!bookingData.date || !bookingData.time || (isGuest && (!guestInfo.name || !guestInfo.phone))}
                      className="w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-black text-xl hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none flex items-center justify-center gap-3 group active:scale-95"
                    >
                      <span>{t('doctors.bookBtn')}</span>
                      <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </button>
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

export default DoctorProfile;