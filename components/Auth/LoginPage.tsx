
import React, { useState, useEffect } from 'react';
import { 
  Hospital, User, Mail, Smartphone, Lock, Eye, EyeOff, 
  ChevronDown, ArrowLeft, CheckCircle2, AlertTriangle, 
  UserPlus, Stethoscope, Clock, Hash, Activity, Key, Info, X, ChevronLeft,
  UserCheck, UserCircle
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useData } from '../../contexts/DataContext';
import { UserRole, User as UserType, Department } from '../../types';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const InputRow = ({ label, icon, name, type = "text", required = true, placeholder = "", onChange, value, error }: any) => (
  <div className="flex flex-col gap-1 w-full mb-1">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
    <div className="relative group">
      <div className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-500' : 'text-slate-300 group-focus-within:text-blue-600'}`}>{icon}</div>
      <input 
        name={name} 
        type={type} 
        required={required} 
        placeholder={placeholder} 
        onChange={onChange}
        value={value}
        className={`w-full pl-12 pr-4 py-4 bg-slate-50 border-2 rounded-2xl font-bold outline-none transition-all shadow-inner ${error ? 'border-red-500' : 'border-transparent focus:border-blue-500'}`} 
      />
    </div>
    {error && <span className="text-[9px] font-black text-red-500 ml-1 mt-0.5">{error}</span>}
  </div>
);

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const { lang, setLang, t } = useLanguage();
  const { users, registerUser, verifyResetUser, resetUserPassword, departments, addLog } = useData();

  const [view, setView] = useState<'LOGIN' | 'REGISTER' | 'FORGOT' | 'GUEST'>('LOGIN');
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.PATIENT);
  const [popup, setPopup] = useState<{ type: 'error' | 'success' | 'info'; message: string; subtext?: string } | null>(null);
  const [showPass, setShowPass] = useState(false);
  
  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' });
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotUser, setForgotUser] = useState<UserType | null>(null);

  // Real-time validation state
  const [valErrors, setValErrors] = useState<Record<string, string>>({});
  const [regForm, setRegForm] = useState<any>({
    fullName: '', age: '', email: '', phone: '', address: '', password: '', confirmPassword: '', gender: 'MALE'
  });
  const [guestForm, setGuestForm] = useState({ name: '', age: '' });

  const isHindi = lang === 'hi';

  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => setPopup(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [popup]);

  const triggerPopup = (type: 'error' | 'success' | 'info', message: string, subtext?: string) => {
    setPopup({ type, message, subtext });
  };

  // Validation Logic
  const validateField = (name: string, value: string) => {
    let error = "";
    const hindiMinChar = "कम से कम 3 अक्षर आवश्यक हैं";
    const englishMinChar = "Minimum 3 characters required";
    const hindiInvalidName = "कृपया सही नाम दर्ज करें";
    const englishInvalidName = "Please enter a valid name";

    if (name === 'fullName' || name === 'name') {
      if (value.length < 3) error = isHindi ? hindiInvalidName : englishInvalidName;
    } else if (['address', 'specialization', 'qualification', 'license', 'deskId'].includes(name)) {
      if (value.length > 0 && value.length < 3) error = isHindi ? hindiMinChar : englishMinChar;
    } else if (name === 'age') {
      const num = parseInt(value);
      if (value !== "" && (isNaN(num) || num < 0 || num > 100)) {
        error = isHindi ? "कृपया सही आयु दर्ज करें (0 से 100 के बीच)" : "Please enter valid age (0 to 100)";
      }
    } else if (name === 'password') {
      if (value.length > 0 && value.length < 8) {
        error = isHindi ? "पासवर्ड कम से कम 8 अक्षर का होना चाहिए" : "Password must be at least 8 characters";
      } else if (value.length >= 8) {
        if (!/[A-Z]/.test(value)) error = isHindi ? "कम से कम एक बड़ा अक्षर (A-Z) आवश्यक है" : "At least one uppercase letter (A-Z) required";
        else if (!/[a-z]/.test(value)) error = isHindi ? "कम से कम एक छोटा अक्षर (a-z) आवश्यक है" : "At least one lowercase letter (a-z) required";
        else if (!/[0-9!@#$%^&*]/.test(value)) error = isHindi ? "कम से कम एक संख्या या स्पेशल कैरेक्टर आवश्यक है" : "At least one number or special character required";
      }
    } else if (name === 'confirmPassword') {
      if (value !== regForm.password) {
        error = isHindi ? "पासवर्ड मैच नहीं हुए" : "Passwords do not match";
      }
    }

    setValErrors(prev => ({ ...prev, [name]: error }));
    return error === "";
  };

  const handleRegChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRegForm(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleGuestChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setGuestForm(prev => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.identifier || !loginForm.password) {
      triggerPopup('error', t('auth.emptyError'));
      return;
    }
    if (loginForm.identifier === 'admin@example.com' && loginForm.password === 'admin123') {
      const adminUser = { id: 'ADMIN-ROOT', name: 'Root Admin', email: loginForm.identifier, role: UserRole.ADMIN, createdAt: new Date().toISOString() };
      onLogin(adminUser as UserType);
      addLog('Administrator system session initialized', 'Root Admin', 'ADMIN', 'Auth', 'ACTIVITY');
      return;
    }
    const user = users.find(u => (u.email === loginForm.identifier || (u.phone && u.phone === loginForm.identifier)) && u.password === loginForm.password);
    if (!user) {
      addLog(`Failed login attempt for: ${loginForm.identifier}`, 'System', 'SYSTEM', 'Auth', 'SECURITY', '', '', true);
      triggerPopup('error', t('auth.invalidError'));
      return;
    }
    addLog(`${user.role} session started`, user.name, user.role, 'Auth', 'ACTIVITY');
    onLogin(user);
  };

  const handleRegistration = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Final validation check
    const fieldsToValidate = ['fullName', 'age', 'password', 'confirmPassword'];
    let isValid = true;
    fieldsToValidate.forEach(f => {
      if (!validateField(f, regForm[f])) isValid = false;
    });

    if (!isValid) return;

    const userData: Partial<UserType> = {
      name: regForm.fullName,
      email: regForm.email,
      phone: regForm.phone,
      age: parseInt(regForm.age),
      gender: regForm.gender,
      password: regForm.password,
      role: activeRole,
      createdAt: new Date().toISOString()
    };

    const res = registerUser(userData, activeRole);
    if (res.success) {
      if (activeRole === UserRole.PATIENT) {
        triggerPopup('success', isHindi ? "रजिस्ट्रेशन सफल। कृपया लॉगिन करें।" : "Registration successful. Please log in.");
        setTimeout(() => setView('LOGIN'), 2000);
      } else {
        triggerPopup('info', t('auth.pendingMsg'));
        setView('LOGIN');
      }
    } else {
      triggerPopup('error', isHindi ? "रजिस्ट्रेशन विफल" : "Registration failed");
    }
  };

  const handleGuestLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const isNameValid = validateField('name', guestForm.name);
    const isAgeValid = validateField('age', guestForm.age);

    if (!isNameValid || !isAgeValid) return;

    const guestUser: UserType = {
      id: `GUEST-${Date.now()}`,
      name: guestForm.name,
      age: parseInt(guestForm.age),
      role: UserRole.PATIENT,
      email: 'guest@mediflow.in',
      createdAt: new Date().toISOString()
    };

    addLog('Guest session initialized', guestUser.name, 'PATIENT', 'Auth', 'ACTIVITY');
    onLogin(guestUser);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 font-sans relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/5 to-indigo-600/5" />
      
      {popup && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-top-4 duration-300">
          <div className={`px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-4 border-2 ${
            popup.type === 'error' ? 'bg-red-50 border-red-200 text-red-600' : 
            popup.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 
            'bg-blue-50 border-blue-200 text-blue-600'
          }`}>
            {popup.type === 'error' ? <AlertTriangle size={24}/> : <CheckCircle2 size={24}/>}
            <p className="font-black text-sm">{popup.message}</p>
          </div>
        </div>
      )}

      <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl border border-white relative z-10 overflow-hidden">
        <div className="px-10 pt-10 flex justify-between items-center relative h-20">
          {view !== 'LOGIN' && (
            <button 
              onClick={() => {
                if (view === 'FORGOT' && forgotStep > 1) setForgotStep(forgotStep - 1);
                else setView('LOGIN');
              }} 
              className="absolute left-8 top-10 p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all border border-slate-100 shadow-sm flex items-center gap-2"
            >
              <ChevronLeft size={20} />
              <span className="text-[10px] font-black uppercase tracking-widest">{t('common.back')}</span>
            </button>
          )}
          <div className="flex-1" />
          <button onClick={() => setLang(isHindi ? 'en' : 'hi')} className="px-4 py-2 bg-slate-50 rounded-xl font-black text-xs uppercase tracking-widest border border-slate-100">
            {isHindi ? 'English' : 'हिंदी'}
          </button>
        </div>

        <div className="p-10">
          <div className="flex flex-col items-center mb-10">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-4 rounded-3xl shadow-xl mb-6">
              <Hospital className="text-white" size={40} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">MediFlow</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">Enterprise Security Node</p>
          </div>

          {view === 'LOGIN' && (
            <form onSubmit={handleLogin} className="space-y-6 animate-in fade-in duration-300">
               <InputRow label={t('auth.emailMobile')} icon={<User size={18}/>} name="id" value={loginForm.identifier} placeholder="ID / Phone" onChange={(e:any) => setLoginForm({...loginForm, identifier: e.target.value})} />
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('auth.password')}</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"><Lock size={18}/></div>
                    <input 
                      type={showPass ? 'text' : 'password'}
                      required
                      name="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                      className="w-full pl-12 pr-12 py-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none transition-all shadow-inner" 
                    />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-blue-600">
                      {showPass ? <EyeOff size={18}/> : <Eye size={18}/>}
                    </button>
                  </div>
               </div>
               <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all uppercase tracking-widest">
                  {t('auth.loginBtn')}
               </button>
               <div className="flex flex-col items-center gap-4 pt-4 border-t border-slate-50">
                  <div className="flex justify-between items-center w-full px-2">
                    <button type="button" onClick={() => setView('REGISTER')} className="text-xs font-black text-blue-600 uppercase tracking-widest hover:underline">{t('auth.registerBtn')}</button>
                    <button type="button" onClick={() => setView('FORGOT')} className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-blue-600">{t('auth.forgotBtn')}</button>
                  </div>
                  <button type="button" onClick={() => setView('GUEST')} className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95">
                    <UserCircle size={16} /> {t('auth.guestBtn')}
                  </button>
               </div>
            </form>
          )}

          {view === 'REGISTER' && (
            <form onSubmit={handleRegistration} className="space-y-6 animate-in slide-in-from-right-4 duration-300 max-h-[500px] overflow-y-auto pr-2 scrollbar-hide">
               <h3 className="text-xl font-black text-slate-900 border-b border-slate-50 pb-4 flex items-center gap-3">
                  <UserPlus className="text-blue-600" /> {t('auth.registerTitle')}
               </h3>
               <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('auth.roleLabel')}</label>
                 <select value={activeRole} onChange={e => setActiveRole(e.target.value as UserRole)} className="w-full px-6 py-4 bg-blue-50 text-blue-600 rounded-2xl font-black text-sm uppercase tracking-widest border-2 border-blue-100 outline-none">
                    {[UserRole.PATIENT, UserRole.DOCTOR, UserRole.PHARMACIST, UserRole.LAB_TECH, UserRole.RECEPTIONIST].map(r => (
                      <option key={r} value={r}>{t(`roles.${r}`)}</option>
                    ))}
                 </select>
               </div>
               <InputRow label={t('auth.fullName')} icon={<User size={18}/>} name="fullName" value={regForm.fullName} onChange={handleRegChange} error={valErrors.fullName} />
               <InputRow label={t('auth.age')} icon={<Clock size={18}/>} name="age" type="number" value={regForm.age} onChange={handleRegChange} error={valErrors.age} />
               <div className="flex flex-col gap-1 w-full">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('auth.gender')} *</label>
                  <select name="gender" required value={regForm.gender} onChange={handleRegChange} className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none">
                     <option value="MALE">Male</option>
                     <option value="FEMALE">Female</option>
                     <option value="OTHER">Other</option>
                  </select>
               </div>
               <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 space-y-5">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Identify Cluster</p>
                  <InputRow label="Email" icon={<Mail size={18}/>} name="email" required={false} value={regForm.email} onChange={handleRegChange} />
                  <InputRow label="Mobile" icon={<Smartphone size={18}/>} name="phone" required={false} value={regForm.phone} onChange={handleRegChange} />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('auth.password')}</label>
                  <input type="password" required name="password" value={regForm.password} onChange={handleRegChange} className={`w-full p-4 bg-slate-50 border-2 rounded-2xl font-bold outline-none transition-all ${valErrors.password ? 'border-red-500' : 'border-transparent focus:border-blue-500'}`} />
                  {valErrors.password && <span className="text-[9px] font-black text-red-500 ml-1">{valErrors.password}</span>}
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('auth.confirmPass')}</label>
                  <input type="password" required name="confirmPassword" value={regForm.confirmPassword} onChange={handleRegChange} className={`w-full p-4 bg-slate-50 border-2 rounded-2xl font-bold outline-none transition-all ${valErrors.confirmPassword ? 'border-red-500' : 'border-transparent focus:border-blue-500'}`} />
                  {valErrors.confirmPassword && <span className="text-[9px] font-black text-red-500 ml-1">{valErrors.confirmPassword}</span>}
               </div>
               <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-xl hover:bg-blue-700 transition-all uppercase tracking-widest">
                  {t('auth.registerBtn')}
               </button>
            </form>
          )}

          {view === 'GUEST' && (
            <form onSubmit={handleGuestLogin} className="space-y-6 animate-in slide-in-from-top-4 duration-300">
               <h3 className="text-2xl font-black text-slate-900">{t('auth.guestTitle')}</h3>
               <InputRow label={t('auth.fullName')} icon={<User size={18}/>} name="name" value={guestForm.name} onChange={handleGuestChange} error={valErrors.name} />
               <InputRow label={t('auth.age')} icon={<Clock size={18}/>} name="age" type="number" value={guestForm.age} onChange={handleGuestChange} error={valErrors.age} />
               <div className="flex flex-col gap-1 w-full">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t('auth.gender')}</label>
                  <select name="gender" className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none cursor-pointer shadow-inner">
                     <option value="MALE">Male</option>
                     <option value="FEMALE">Female</option>
                  </select>
               </div>
               <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black uppercase text-sm tracking-widest hover:bg-black transition-all shadow-xl active:scale-95">Enter Digital Suite</button>
            </form>
          )}
        </div>
      </div>
      <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] relative z-10">MediFlow Integrated Security Node v7.1.0</p>
    </div>
  );
};

export default LoginPage;
