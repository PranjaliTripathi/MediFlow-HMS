
import React, { useState, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UserRole, User } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useSystemConfig } from '../contexts/SystemConfigContext';
import * as LucideIcons from 'lucide-react';
import { 
  LogOut, Menu, X, Hospital, Home,
  Calendar, FileText, Pill, Thermometer, 
  MessageSquare, User as UserIcon, LayoutDashboard, Stethoscope, Wallet, 
  HeartPulse, Activity, Bell, Users, Clock, Package, ShoppingCart, AlertCircle, RefreshCcw, History, BarChart2,
  FlaskConical, Monitor, ShieldAlert, Cpu, List, Edit3, CheckCircle, QrCode, UserPlus, Bed, ArrowRightLeft, Speaker, Info, ShieldCheck,
  Shield, Settings, LayoutGrid, UserRound, Database, Lock, Share2, Sparkles, UserCheck, Search, Zap, Layers, ClipboardList, HardDrive, Settings2,
  ListOrdered, FlaskRound, ClipboardCheck, UserCircle, Wine, UserPlus2
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const { lang, setLang, t } = useLanguage();
  const { getResolvedConfig } = useSystemConfig();
  const resolvedConfig = useMemo(() => getResolvedConfig(user), [getResolvedConfig, user]);
  
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleLanguage = () => setLang(lang === 'hi' ? 'en' : 'hi');

  const handleLogoutClick = () => {
    onLogout();
    navigate('/', { replace: true });
  };

  // ADMIN MODULES - SPECIFICATION COMPLIANT (15 MODULES)
  const adminNav = [
    { id: 'admin/dashboard', label: lang === 'hi' ? 'एडमिन डैशबोर्ड' : 'Admin Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'admin/approvals', label: lang === 'hi' ? 'आवेदक अप्रूवल' : 'Onboarding Approvals', icon: <UserPlus2 size={20} /> },
    { id: 'admin/users', label: lang === 'hi' ? 'यूजर मैनेजमेंट' : 'User Management', icon: <Users size={20} /> },
    { id: 'admin/doctors', label: lang === 'hi' ? 'डॉक्टर मैनेजमेंट' : 'Doctor Management', icon: <Stethoscope size={20} /> },
    { id: 'admin/patients', label: lang === 'hi' ? 'पेशेंट मैनेजमेंट' : 'Patient Management', icon: <UserRound size={20} /> },
    { id: 'admin/appointments', label: lang === 'hi' ? 'अपॉइंटमेंट कंट्रोल' : 'Appointment Control', icon: <Calendar size={20} /> },
    { id: 'admin/services', label: lang === 'hi' ? 'हॉस्पिटल सर्विस कंट्रोल' : 'Hospital Services Control', icon: <Layers size={20} /> },
    { id: 'admin/records', label: lang === 'hi' ? 'मेडिकल रिकॉर्ड कंट्रोल' : 'Medical Records Control', icon: <ClipboardList size={20} /> },
    { id: 'admin/billing', label: lang === 'hi' ? 'बिलिंग और भुगतान' : 'Billing & Payments', icon: <Wallet size={20} /> },
    { id: 'admin/lab-control', label: lang === 'hi' ? 'लैब और रिपोर्ट कंट्रोल' : 'Lab & Reports Control', icon: <FlaskConical size={20} /> },
    { id: 'admin/pharmacy-control', label: lang === 'hi' ? 'फार्मेसी कंट्रोल' : 'Pharmacy Control', icon: <Pill size={20} /> },
    { id: 'admin/notifications', label: lang === 'hi' ? 'नोटिफिकेशन और अलर्ट' : 'Notifications & Alerts', icon: <Bell size={20} /> },
    { id: 'admin/permissions', label: lang === 'hi' ? 'सिस्टम परमिशन' : 'System Permissions', icon: <Lock size={20} /> },
    { id: 'admin/data-sync', label: lang === 'hi' ? 'डेटा और सिंक कंट्रोल' : 'Data & Sync Control', icon: <RefreshCcw size={20} /> },
    { id: 'admin/audit-logs', label: lang === 'hi' ? 'ऑडिट लॉग्स और गतिविधि' : 'Audit Logs & Activity', icon: <History size={20} /> },
    { id: 'admin/settings', label: lang === 'hi' ? 'सिस्टम सेटिंग्स' : 'System Settings', icon: <Settings2 size={20} /> },
  ];

  const patientNav = [
    { id: 'patient/home', label: lang === 'hi' ? 'होम' : 'Home', icon: <Home size={20} /> },
    { id: 'dashboard', label: lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'patient-portal', label: lang === 'hi' ? 'मेरा स्वास्थ्य रिकॉर्ड' : 'My Health Record', icon: <FileText size={20} /> },
    { id: 'patient/appointments', label: lang === 'hi' ? 'अपॉइंटमेंट मैनेजर' : 'Appointment Manager', icon: <Calendar size={20} /> },
    { id: 'doctors', label: lang === 'hi' ? 'डॉक्टरों की खोज' : 'Find a Doctor', icon: <Stethoscope size={20} /> },
    { id: 'patient/records', label: lang === 'hi' ? 'मेडिकल हिस्ट्री' : 'Medical History', icon: <ClipboardList size={20} /> },
    { id: 'patient/meds', label: lang === 'hi' ? 'दवाएं' : 'Medicines', icon: <Pill size={20} /> },
    { id: 'patient/labs', label: lang === 'hi' ? 'लैब रिपोर्ट्स' : 'Lab Reports', icon: <Thermometer size={20} /> },
    { id: 'patient/profile', label: lang === 'hi' ? 'हेल्थ प्रोफाइल' : 'Health Profile', icon: <UserCircle size={20} /> },
    { id: 'patient/family', label: lang === 'hi' ? 'फैमिली रिकॉर्ड' : 'Family Records', icon: <Users size={20} /> },
    { id: 'patient/emergency', label: lang === 'hi' ? 'इमरजेंसी' : 'Emergency', icon: <ShieldAlert size={20} /> },
    { id: 'patient/lifestyle', label: lang === 'hi' ? 'जीवनशैली' : 'Lifestyle', icon: <Wine size={20} /> },
    { id: 'patient/messages', label: lang === 'hi' ? 'संदेश' : 'Messages', icon: <MessageSquare size={20} /> },
    { id: 'patient/billing', label: lang === 'hi' ? 'बिलिंग' : 'Billing', icon: <Wallet size={20} /> },
    { id: 'patient/tips', label: lang === 'hi' ? 'स्वास्थ्य सुझाव' : 'Health Tips', icon: <Sparkles size={20} /> },
  ];

  const doctorNav = [
    { id: 'doctor/dashboard', label: t('doctor.nav.dashboard'), icon: <LayoutDashboard size={20} /> },
    { id: 'doctor/appointments', label: t('doctor.nav.appointments'), icon: <Calendar size={20} /> },
    { id: 'doctor/patients', label: t('doctor.nav.patients'), icon: <Users size={20} /> },
    { id: 'doctor/labs', label: t('doctor.nav.labs'), icon: <Thermometer size={20} /> },
    { id: 'doctor/settings', label: t('doctor.nav.schedule'), icon: <Settings size={20} /> },
  ];

  const pharmacistNav = [
    { id: 'pharmacy/dashboard', label: t('pharmacy.nav.dashboard'), icon: <LayoutDashboard size={20} /> },
    { id: 'pharmacy/prescriptions', label: t('pharmacy.nav.prescriptions'), icon: <FileText size={20} /> },
    { id: 'pharmacy/inventory', label: t('pharmacy.nav.inventory'), icon: <Package size={20} /> },
    { id: 'pharmacy/dispense', label: t('pharmacy.nav.dispense'), icon: <ShoppingCart size={20} /> },
    { id: 'pharmacy/billing', label: t('pharmacy.nav.billing'), icon: <Wallet size={20} /> },
  ];

  const labTechNav = [
    { id: 'lab/dashboard', label: lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'lab/queue', label: lang === 'hi' ? 'टेस्ट कतार' : 'Test Queue', icon: <ListOrdered size={20} /> },
    { id: 'lab/collection', label: lang === 'hi' ? 'सैंपल कलेक्शन' : 'Sample Collection', icon: <FlaskRound size={20} /> },
    { id: 'lab/entry', label: lang === 'hi' ? 'रिपोर्ट एंट्री' : 'Report Entry', icon: <Edit3 size={20} /> },
    { id: 'lab/verification', label: lang === 'hi' ? 'डायग्नोस्टिक रिव्यू' : 'Diagnostic Review', icon: <ClipboardCheck size={20} /> },
    { id: 'lab/history', label: lang === 'hi' ? 'मरीज खोज' : 'Patient Search', icon: <Search size={20} /> },
  ];

  const receptionistNav = [
    { id: 'reception/dashboard', label: lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'reception/registration', label: lang === 'hi' ? 'मरीज पंजीकरण' : 'Patient Registration', icon: <UserPlus size={20} /> },
    { id: 'reception/booking', label: lang === 'hi' ? 'अपॉइंटमेंट बुकिंग' : 'Appointment Booking', icon: <Calendar size={20} /> },
    { id: 'reception/billing', label: lang === 'hi' ? 'बिलिंग' : 'Billing', icon: <Wallet size={20} /> },
    { id: 'reception/queue', label: lang === 'hi' ? 'कतार प्रबंधन' : 'Queue Management', icon: <List size={20} /> },
    { id: 'reception/beds', label: lang === 'hi' ? 'OPD/IPD डेस्क' : 'OPD/IPD Desk', icon: <Bed size={20} /> },
    { id: 'reception/notice', label: lang === 'hi' ? 'हेल्प डेस्क' : 'Help Desk', icon: <Info size={20} /> },
  ];

  const currentNav = useMemo(() => {
    if (user.role === UserRole.ADMIN) return adminNav;
    if (user.role === UserRole.PATIENT) return patientNav;
    if (user.role === UserRole.DOCTOR) return doctorNav;
    if (user.role === UserRole.PHARMACIST) return pharmacistNav;
    if (user.role === UserRole.LAB_TECH) return labTechNav;
    if (user.role === UserRole.RECEPTIONIST) return receptionistNav;
    return [];
  }, [user.role, lang, t]);

  return (
    <div className="flex h-screen overflow-hidden font-sans bg-slate-50">
      <aside className={`bg-white border-r border-slate-100 transition-all duration-300 flex flex-col shadow-sm z-30 ${isSidebarOpen ? 'w-80' : 'w-24'}`}>
        <div className="p-8 flex items-center justify-between border-b border-slate-50 h-24 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="bg-slate-900 p-2 rounded-xl shadow-lg">
              <Hospital className="text-white" size={24} />
            </div>
            {isSidebarOpen && <span className="font-black text-2xl text-slate-900 tracking-tighter">MediFlow</span>}
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-1 overflow-y-auto scrollbar-hide">
          {currentNav.map(item => (
            <Link 
              key={item.id} 
              to={`/${item.id}`} 
              className={`flex items-center p-4 rounded-2xl transition-all ${
                location.pathname === `/${item.id}`
                ? 'bg-blue-600 text-white shadow-xl' 
                : 'text-slate-400 hover:bg-slate-50 font-bold'
              }`}
            >
              {item.icon}
              {isSidebarOpen && <span className="ml-4 whitespace-nowrap">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-50 space-y-2 shrink-0">
          <button onClick={handleLogoutClick} className="w-full flex items-center p-4 text-red-400 hover:bg-red-50 rounded-2xl transition-colors font-black">
            <LogOut size={20} />
            {isSidebarOpen && <span className="ml-4">{t('nav.logout')}</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-24 bg-white border-b border-slate-100 flex items-center justify-between px-12 shrink-0">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-3 hover:bg-slate-50 rounded-xl text-slate-400 border border-slate-50 transition-all">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-6">
            <button onClick={toggleLanguage} className="flex items-center bg-slate-50 border border-slate-100 rounded-2xl p-1 shadow-sm transition-all group">
              <div className={`px-5 py-2 rounded-xl text-[10px] font-black transition-all ${lang === 'hi' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>हिं</div>
              <div className={`px-5 py-2 rounded-xl text-[10px] font-black transition-all ${lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>En</div>
            </button>

            <div className="flex items-center gap-4 border-l pl-6 border-slate-100">
              <div className="text-right">
                <p className="text-sm font-black text-slate-900">{user.name}</p>
                <p className="text-[10px] text-blue-600 font-black uppercase mt-1">{t(`roles.${user.role}`)}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-xl shadow-lg">
                {user.name?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-12 scroll-smooth bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
