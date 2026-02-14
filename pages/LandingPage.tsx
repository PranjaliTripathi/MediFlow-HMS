
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Hospital, Calendar, Stethoscope, ShieldAlert, HeartPulse, FlaskConical, 
  Monitor, Baby, Cross, ChevronRight, CheckCircle2, Star, ShieldCheck, 
  Smartphone, Database, Clock, MapPin, Mail, Phone, ArrowRight, UserPlus, 
  Activity, Users, Zap, Search, Globe, Lock, RefreshCw, Layout as LayoutIcon,
  X, FileText, Shield
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useSystemConfig } from '../contexts/SystemConfigContext';
import { BHOPAL_DOCTORS } from '../constants';

const LandingPage: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { config } = useSystemConfig();
  const navigate = useNavigate();
  const isHindi = lang === 'hi';

  const [activePolicy, setActivePolicy] = useState<'privacy' | 'clinical' | 'terms' | null>(null);

  const getCMSValue = (key: string, fallback: string) => {
    const item = config.cms.find(c => c.key === key);
    if (!item || !item.visible) return fallback;
    return isHindi ? item.hi : item.en;
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { label: isHindi ? 'होम' : 'Home', id: 'home' },
    { label: isHindi ? 'हमारे बारे में' : 'About', id: 'about' },
    { label: isHindi ? 'सेवाएं' : 'Services', id: 'services' },
    { label: isHindi ? 'डॉक्टर' : 'Doctors', id: 'doctors' },
    { label: isHindi ? 'संपर्क' : 'Contact', id: 'contact' },
  ];

  const services = [
    { id: 'checkup', title: t('landing.services.checkup'), desc: isHindi ? 'शीघ्र पता लगाने के लिए व्यापक पूर्ण-शरीर नैदानिक जांच।' : 'Comprehensive full-body clinical screening for early detection.', icon: <HeartPulse />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'pathology', title: t('landing.services.pathology'), desc: isHindi ? 'डिजिटल रिपोर्ट वितरण के साथ अत्याधुनिक पैथोलॉजी।' : 'State-of-the-art pathology with digital report delivery.', icon: <FlaskConical />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'radiology', title: t('landing.services.radiology'), desc: isHindi ? 'एआई-आधारित विश्लेषण के साथ उन्नत एक्स-रे, सीटी और एमआरआई स्कैन।' : 'Advanced X-Ray, CT, and MRI scans with AI-assisted analysis.', icon: <Monitor />, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'icu', title: t('landing.services.icu'), desc: isHindi ? '24/7 आईसीयू और इमरजेंसी लाइफ-सपोर्ट इंफ्रास्ट्रक्चर।' : '24/7 ICU and emergency life-support infrastructure.', icon: <Cross />, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 'nursing', title: t('landing.services.nursing'), desc: isHindi ? 'पेशेवर इंट्रा-हॉस्पिटल और होम नर्सिंग सहायता।' : 'Professional intra-hospital and home nursing support.', icon: <Stethoscope />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { id: 'maternal', title: t('landing.services.maternal'), desc: isHindi ? 'समर्पित बाल चिकित्सा और मातृ स्वास्थ्य सेवाएं।' : 'Dedicated pediatric and maternal health services.', icon: <Baby />, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const PolicyModal = ({ type }: { type: 'privacy' | 'clinical' | 'terms' }) => {
    const data = t(`policies.${type}`);
    if (!data || typeof data !== 'object') return null;
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in" onClick={() => setActivePolicy(null)} />
        <div className="relative bg-white w-full max-w-3xl max-h-[85vh] rounded-[3rem] shadow-2xl overflow-y-auto animate-in zoom-in-95 border border-slate-100 scrollbar-hide">
          <div className="p-10 sticky top-0 bg-white/80 backdrop-blur-md flex justify-between items-center border-b border-slate-100 z-10">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shadow-inner"><Shield size={24}/></div>
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">{data.title}</h2>
            </div>
            <button onClick={() => setActivePolicy(null)} className="p-3 hover:bg-slate-50 rounded-2xl transition-colors"><X/></button>
          </div>
          <div className="p-10 prose prose-slate max-w-none">
             <div className="whitespace-pre-wrap text-slate-700 font-bold leading-[2] text-lg">
                {data.content}
             </div>
          </div>
          <div className="p-10 border-t border-slate-50 text-center">
             <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Verified Digital Policy Node v6.0.2</p>
             <button onClick={() => setActivePolicy(null)} className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all">Understood & Close</button>
          </div>
        </div>
      </div>
    );
  };

  const aboutPoints = t('landing.about.points');

  return (
    <div className="bg-white font-sans scroll-smooth overflow-x-hidden">
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 h-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollToSection('home')}>
             <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg transition-transform group-hover:scale-110">
                <Hospital size={24} />
             </div>
             <span className="font-black text-2xl tracking-tighter text-slate-900">MediFlow</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
             {navLinks.map(l => (
                <button key={l.id} onClick={() => scrollToSection(l.id)} className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors tracking-widest">{l.label}</button>
             ))}
          </div>

          <div className="flex items-center gap-4">
             <button onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} className="flex items-center bg-slate-50 border border-slate-100 rounded-2xl p-1 shadow-sm transition-all group mr-2">
                <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black transition-all ${lang === 'hi' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>हिं</div>
                <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black transition-all ${lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>En</div>
             </button>
             <Link to="/login" className="hidden sm:flex items-center gap-2 px-8 py-3 bg-blue-50 text-blue-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-100 transition-all border border-blue-100 shadow-sm">
                {t('landing.nav.login')}
             </Link>
             <button onClick={() => scrollToSection('emergency')} className="flex items-center gap-2 px-6 py-2.5 bg-red-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-red-700 shadow-lg shadow-red-100 transition-all">
                <ShieldAlert size={16} />
                {t('landing.nav.emergency')}
             </button>
          </div>
        </div>
      </nav>

      <section id="home" className="pt-40 pb-20 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 translate-x-20 rounded-l-[10rem] -z-10" />
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 animate-in slide-in-from-left duration-700">
               <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                  <CheckCircle2 size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{t('landing.hero.tagline')}</span>
               </div>
               <h1 className="text-6xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                  {getCMSValue('landing.hero.title', t('landing.hero.title'))}
               </h1>
               <p className="text-xl font-bold text-slate-500 max-w-xl leading-relaxed">
                  {getCMSValue('landing.hero.desc', t('landing.hero.desc'))}
               </p>
               <div className="flex flex-wrap gap-4">
                  <Link to="/login" className="px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-100 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center gap-3">
                     {t('landing.hero.bookBtn')} <ChevronRight size={20}/>
                  </Link>
                  <button onClick={() => scrollToSection('doctors')} className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-600 rounded-[2rem] font-black text-lg hover:border-blue-600 hover:text-blue-600 transition-all">
                     {t('landing.hero.findBtn')}
                  </button>
               </div>
            </div>
            <div className="relative animate-in zoom-in duration-700 delay-200">
               <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[4rem] aspect-square w-full shadow-2xl overflow-hidden flex items-center justify-center p-12">
                  <Hospital className="text-white/20 absolute w-[120%] h-[120%]" />
                  <div className="bg-white p-8 rounded-[3rem] shadow-xl w-full space-y-6 relative z-10">
                     <div className="flex items-center gap-4 border-b border-slate-50 pb-6">
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center"><CheckCircle2 /></div>
                        <div><p className="font-black text-slate-900">Vitals Synchronized</p><p className="text-xs text-slate-400 font-bold">Patient Node: P-0881</p></div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl"><p className="text-[9px] font-black text-slate-400 uppercase mb-1">Heart Rate</p><p className="text-xl font-black text-red-600">72 BPM</p></div>
                        <div className="p-4 bg-slate-50 rounded-2xl"><p className="text-[9px] font-black text-slate-400 uppercase mb-1">Blood Sugar</p><p className="text-xl font-black text-blue-600">110 mg/dL</p></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <section id="about" className="py-32 bg-slate-50">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-2 gap-6 order-2 lg:order-1">
               <div className="bg-white p-8 rounded-[3rem] shadow-sm space-y-4 translate-y-12">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Users size={24}/></div>
                  <h4 className="text-lg font-black text-slate-900">Multi-Role Sync</h4>
                  <p className="text-xs font-bold text-slate-500 leading-relaxed">Integrated workflows for Doctors, Lab Techs, and Pharmacists.</p>
               </div>
               <div className="bg-slate-900 p-8 rounded-[3rem] shadow-xl text-white space-y-4">
                  <div className="w-12 h-12 bg-white/10 text-blue-400 rounded-2xl flex items-center justify-center"><Database size={24}/></div>
                  <h4 className="text-lg font-black">Unified EMR</h4>
                  <p className="text-xs font-bold text-white/40 leading-relaxed">Single source of truth for all clinical and patient data records.</p>
               </div>
            </div>
            <div className="space-y-8 order-1 lg:order-2">
               <div className="space-y-2">
                  <p className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs">{t('landing.about.tagline')}</p>
                  <h2 className="text-5xl font-black text-slate-900 leading-tight">{t('landing.about.title')}</h2>
               </div>
               <p className="text-lg font-bold text-slate-500 leading-relaxed">
                  {t('landing.about.desc')}
               </p>
               <ul className="space-y-4">
                  {Array.isArray(aboutPoints) && aboutPoints.map((item: string) => (
                    <li key={item} className="flex items-center gap-3 text-slate-700 font-black">
                       <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"><CheckCircle2 size={14}/></div>
                       {item}
                    </li>
                  ))}
               </ul>
            </div>
         </div>
      </section>

      <section id="services" className="py-32">
         <div className="max-w-7xl mx-auto px-6 text-center mb-20">
            <h2 className="text-5xl font-black text-slate-900 mb-4">{getCMSValue('landing.services.title', t('landing.services.title'))}</h2>
            <p className="text-slate-500 font-bold text-lg">{getCMSValue('landing.services.subtitle', t('landing.services.subtitle'))}</p>
         </div>
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc, i) => (
               <div key={i} id={`svc-${svc.id}`} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all group flex flex-col justify-between">
                  <div>
                    <div className={`w-16 h-16 ${svc.bg} ${svc.color} rounded-[1.5rem] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-inner`}>
                       {React.cloneElement(svc.icon as React.ReactElement, { size: 32 })}
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-4">{svc.title}</h3>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed mb-10">{svc.desc}</p>
                  </div>
                  <button onClick={() => navigate('/login')} className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                     {t('landing.services.viewDetails')} <ArrowRight size={16} />
                  </button>
               </div>
            ))}
         </div>
      </section>

      <section id="doctors" className="py-32 bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
         <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
         
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 relative z-10">
            <div>
               <h2 className="text-5xl font-black mb-4">{getCMSValue('landing.doctors.title', t('landing.doctors.title'))}</h2>
               <p className="text-slate-400 font-bold text-lg">{getCMSValue('landing.doctors.subtitle', t('landing.doctors.subtitle'))}</p>
            </div>
            <Link to="/login" className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-50 transition-all shrink-0 shadow-xl">
               {t('landing.doctors.allStaff')}
            </Link>
         </div>

         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {BHOPAL_DOCTORS.map((doc, i) => (
               <div key={i} className="bg-white/5 backdrop-blur-md p-8 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-all group">
                  <div className="w-20 h-20 bg-blue-600 text-white rounded-3xl flex items-center justify-center text-3xl font-black mb-8 shadow-xl">
                     {doc.name.charAt(4)}
                  </div>
                  <h4 className="text-xl font-black mb-1">{doc.name}</h4>
                  <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-6">{t(`depts.${doc.department}`)}</p>
                  <div className="space-y-3 mb-8">
                     <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                        <Clock size={14} className="text-blue-400" /> {doc.experience} {t('landing.doctors.experience')}
                     </div>
                     <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                        <MapPin size={14} className="text-red-400" /> {doc.city}
                     </div>
                  </div>
                  <button onClick={() => navigate('/login')} className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
                     {t('landing.doctors.bookSlot')}
                  </button>
               </div>
            ))}
         </div>
      </section>

      <section id="emergency" className="py-20">
         <div className="max-w-7xl mx-auto px-6 bg-red-600 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-red-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="flex items-center gap-8 relative z-10">
               <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center backdrop-blur-md animate-pulse">
                  <ShieldAlert size={48} className="text-white" />
               </div>
               <div>
                  <h2 className="text-4xl font-black mb-1">{getCMSValue('landing.emergency.title', t('landing.emergency.title'))}</h2>
                  <p className="text-red-100 font-bold text-lg opacity-80">{getCMSValue('landing.emergency.subtitle', t('landing.emergency.subtitle'))}</p>
               </div>
            </div>
            <button onClick={() => window.location.href = `tel:${getCMSValue('landing.emergency.phone', '+91 755 108 00')}`} className="px-10 py-5 bg-white text-red-600 rounded-[1.5rem] font-black text-lg shadow-xl hover:scale-105 active:scale-95 transition-all relative z-10">
               {isHindi ? 'अभी कॉल करें' : 'Call Now'}
            </button>
         </div>
      </section>

      <section id="contact" className="py-32 bg-slate-50">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-10">
               <div className="space-y-4">
                  <h2 className="text-5xl font-black text-slate-900 leading-tight">{t('landing.contact.title')}.</h2>
                  <p className="text-lg font-bold text-slate-500">{t('landing.contact.subtitle')}</p>
               </div>
               <div className="space-y-6">
                  <div className="flex items-start gap-6 p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                     <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0"><MapPin /></div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{isHindi ? 'स्थान' : 'Location'}</p><p className="text-sm font-bold text-slate-700">{getCMSValue('landing.contact.address', t('landing.contact.address'))}</p></div>
                  </div>
                  <div className="flex items-start gap-6 p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                     <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0"><Phone /></div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{isHindi ? 'फोन' : 'Phone'}</p><p className="text-sm font-bold text-slate-700">{getCMSValue('landing.contact.phone', t('landing.contact.phone'))}</p></div>
                  </div>
                  <div className="flex items-start gap-6 p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
                     <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0"><Mail /></div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{isHindi ? 'ईमेल' : 'Email'}</p><p className="text-sm font-bold text-slate-700">{getCMSValue('landing.contact.email', t('landing.contact.email'))}</p></div>
                  </div>
               </div>
            </div>
            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-slate-100 space-y-8">
               <h3 className="text-2xl font-black text-slate-900">{t('landing.contact.sendMsg')}</h3>
               <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-6">
                     <input placeholder={isHindi ? "आपका नाम" : "Your Name"} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                     <input placeholder={isHindi ? "फोन नंबर" : "Phone Number"} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                  </div>
                  <input placeholder={isHindi ? "ईमेल एड्रेस" : "Email Address"} type="email" className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner" />
                  <textarea placeholder={isHindi ? "हम आपकी क्या मदद कर सकते हैं?" : "How can we help?"} rows={4} className="w-full p-5 bg-slate-50 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-blue-500 transition-all shadow-inner resize-none" />
                  <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-sm tracking-[0.2em] shadow-xl hover:bg-black active:scale-95 transition-all">{t('landing.contact.btn')}</button>
               </form>
            </div>
         </div>
      </section>

      <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
         <Hospital size={400} className="absolute -left-20 -bottom-20 text-white/5 pointer-events-none" />
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 relative z-10">
            <div className="space-y-8">
               <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
                  <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg">
                     <Hospital size={24} />
                  </div>
                  <span className="font-black text-2xl tracking-tighter text-white">MediFlow</span>
               </div>
               <p className="text-slate-400 font-bold text-sm leading-relaxed max-w-xs">
                  {getCMSValue('landing.footer.desc', t('landing.footer.desc'))}
               </p>
               <div className="flex gap-4">
                  {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 bg-white/10 rounded-xl hover:bg-blue-600 transition-colors cursor-pointer flex items-center justify-center"><Globe size={16}/></div>)}
               </div>
            </div>
            <div>
               <h4 className="font-black text-lg mb-8 tracking-widest text-blue-400">{isHindi ? 'सेवाएं' : 'Services'}</h4>
               <ul className="space-y-4 text-slate-400 font-bold text-sm">
                  <li onClick={() => scrollToSection('svc-checkup')} className="hover:text-white transition-colors cursor-pointer">Clinical Checkup</li>
                  <li onClick={() => scrollToSection('svc-pathology')} className="hover:text-white transition-colors cursor-pointer">Diagnostic Pathology</li>
                  <li onClick={() => scrollToSection('svc-radiology')} className="hover:text-white transition-colors cursor-pointer">Radiology Scans</li>
                  <li onClick={() => scrollToSection('svc-icu')} className="hover:text-white transition-colors cursor-pointer">ICU Emergency</li>
                  <li onClick={() => scrollToSection('svc-nursing')} className="hover:text-white transition-colors cursor-pointer">Home Nursing</li>
               </ul>
            </div>
            <div>
               <h4 className="font-black text-lg mb-8 tracking-widest text-blue-400">{isHindi ? 'त्वरित लिंक' : 'Quick Links'}</h4>
               <ul className="space-y-4 text-slate-400 font-bold text-sm">
                  <li onClick={() => scrollToSection('doctors')} className="hover:text-white transition-colors cursor-pointer">{isHindi ? 'विशेषज्ञ खोजें' : 'Find a Specialist'}</li>
                  <li onClick={() => navigate('/login')} className="hover:text-white transition-colors cursor-pointer">{isHindi ? 'लॉगिन' : 'Login'}</li>
                  <li onClick={() => setActivePolicy('privacy')} className="hover:text-white transition-colors cursor-pointer">{t('landing.footer.privacy')}</li>
                  <li onClick={() => setActivePolicy('terms')} className="hover:text-white transition-colors cursor-pointer">{t('landing.footer.terms')}</li>
               </ul>
            </div>
            <div className="bg-white/5 p-8 rounded-[3rem] border border-white/10 space-y-6">
               <h4 className="font-black text-lg tracking-widest text-red-400">{t('landing.footer.emergencyHub')}</h4>
               <div className="space-y-4">
                  <p className="text-2xl font-black">{getCMSValue('landing.emergency.phone', '+91 755 108 00')}</p>
                  <p className="text-sm font-bold text-slate-400">Trauma center operational node BHP_01.</p>
                  <button onClick={() => scrollToSection('emergency')} className="w-full py-4 bg-red-600 rounded-xl font-black text-[10px] uppercase tracking-widest">{t('landing.footer.callAmbulance')}</button>
               </div>
            </div>
         </div>
         <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">© 2024 MediFlow Digital HMS. Node: Bhopal_Main_01</p>
         </div>
      </footer>

      {activePolicy && <PolicyModal type={activePolicy} />}
    </div>
  );
};

export default LandingPage;
