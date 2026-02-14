
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { 
  Calendar, FileText, Clock, ChevronRight, Search, 
  User as UserIcon, HeartPulse, Activity, X, Pill, Thermometer, 
  Download, MapPin, IdCard, Users, Brain, Dumbbell, Sparkles, Droplets, Wallet, 
  Check, UserCheck, ArrowLeft, ArrowRight, History, 
  FlaskConical, ClipboardList, MessageSquare, Send, CreditCard,
  FolderTree, Smile, Monitor, Filter, ChevronDown, CheckCircle2, Ticket, Layers,
  AlertTriangle, Hospital, ShieldCheck, Heart, Trash2, Edit3, Plus, Scale,
  Syringe, Cigarette, Wine, Dumbbell as DumbbellIcon, ShieldAlert,
  Stethoscope, Eye, UserRound, Save, Cross, Baby, Star, Mail, Tag, Bell,
  Moon, Zap, Salad, Wind, Soup, Apple, Shield,
  XCircle, AlertCircle, Smartphone, CheckCircle, List,
  Info,
  UserCircle
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  FamilyMember, Appointment, Medication, LabReport, ChatMessage, BillingRecord, MedicalDocument, MentalHealthLog, FitnessLog, HealthTip, UserRole, User, HealthProfile, VaccinationRecord, LifestyleInfo
} from '../types';
import { MOCK_NEW_CARE_SERVICES } from '../constants';

// --- SUB-COMPONENTS ---

const DetailItem = ({ label, value, icon }: any) => (
  <div className="flex gap-4">
    <div className="w-10 h-10 bg-slate-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-sm font-black text-slate-700">{value}</p>
    </div>
  </div>
);

const ProfileField = ({ label, value, editable, onChange, type = "text", suffix, icon }: any) => (
  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-center gap-4 group hover:border-blue-100 transition-all">
    {icon && <div className="p-3 bg-white rounded-xl shadow-sm shrink-0">{icon}</div>}
    <div className="flex-1">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      {editable ? (
        <input 
          type={type} 
          className="w-full bg-white border-2 border-blue-50 rounded-xl p-2 font-black text-slate-700 outline-none focus:border-blue-500" 
          defaultValue={value} 
          onChange={(e) => onChange(e.target.value)} 
        />
      ) : (
        <p className="text-lg font-black text-slate-700">{value} {suffix && <span className="text-xs opacity-50 ml-1">{suffix}</span>}</p>
      )}
    </div>
  </div>
);

const ProfileArrayField = ({ label, values, editable, onChange }: any) => {
  const currentValues = Array.isArray(values) ? values : [];
  const [current, setCurrent] = useState<string[]>(currentValues);

  useEffect(() => {
    setCurrent(Array.isArray(values) ? values : []);
  }, [values]);

  return (
    <div className="p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100">
      <div className="flex justify-between items-center mb-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
        {editable && <button onClick={() => { const val = prompt("Enter item:"); if(val) { const n = [...current, val]; setCurrent(n); onChange(n); } }} className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Plus size={14}/></button>}
      </div>
      <div className="flex flex-wrap gap-2">
        {current.map((v: string, i: number) => (
          <div key={i} className="px-4 py-2 bg-white rounded-xl text-xs font-bold text-slate-700 border border-slate-200 flex items-center gap-2">
            {v}
            {editable && <button onClick={() => { const n = current.filter((_, idx) => idx !== i); setCurrent(n); onChange(n); }} className="text-red-400 hover:text-red-600"><X size={12}/></button>}
          </div>
        ))}
        {current.length === 0 && <span className="text-slate-400 text-xs italic">No entries recorded</span>}
      </div>
    </div>
  );
};

const FamilyMemberDetailedView = ({ member, onBack, triggerConfirm }: any) => {
  const { t } = useLanguage();
  const { updateFamilyMember, deleteFamilyMember } = useData();
  const [isEditingFam, setIsEditingFam] = useState(false);
  const [famData, setFamData] = useState<FamilyMember>(member);

  const handleFamUpdate = () => {
    triggerConfirm('EDIT', () => {
      updateFamilyMember(famData);
      setIsEditingFam(false);
    });
  };

  const handleFamDelete = () => {
    triggerConfirm('DELETE', () => {
      deleteFamilyMember(member.id);
      onBack();
    });
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-right-4 duration-500 pb-32">
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> {t('common.back')}</button>
        <div className="flex gap-3">
          {isEditingFam ? (
            <button onClick={handleFamUpdate} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg flex items-center gap-2"><Save size={16}/> Save</button>
          ) : (
            <>
              <button onClick={() => setIsEditingFam(true)} className="px-6 py-2.5 bg-slate-100 text-blue-600 rounded-xl font-black text-xs uppercase tracking-widest border border-blue-100 flex items-center gap-2"><Edit3 size={16}/> Edit</button>
              <button onClick={handleFamDelete} className="px-6 py-2.5 bg-red-50 text-red-600 rounded-xl font-black text-xs uppercase tracking-widest border border-red-100 flex items-center gap-2"><Trash2 size={16}/> Delete</button>
            </>
          )}
        </div>
      </div>
      
      <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
        <div className="w-48 h-48 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3.5rem] flex items-center justify-center text-6xl font-black text-white shadow-2xl relative z-10">{famData.name.charAt(0)}</div>
        <div className="flex-1 space-y-6 relative z-10 text-center md:text-left w-full">
          <div className="flex flex-col gap-2">
            {isEditingFam ? (
              <input className="text-5xl font-black text-slate-900 tracking-tight bg-slate-50 border-b-2 border-blue-500 px-2" value={famData.name} onChange={(e) => setFamData({...famData, name: e.target.value})} />
            ) : (
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">{famData.name}</h2>
            )}
            <p className="text-blue-600 font-black text-xs uppercase tracking-[0.3em]">{famData.relation} Node</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-slate-50">
             <ProfileField label="Age" value={famData.age} type="number" editable={isEditingFam} onChange={(v:any) => setFamData({...famData, age: parseInt(v)})} />
             <ProfileField label="Blood" value={famData.bloodGroup} editable={isEditingFam} onChange={(v:any) => setFamData({...famData, bloodGroup: v})} />
             <ProfileField label="Gender" value={famData.gender} editable={isEditingFam} onChange={(v:any) => setFamData({...famData, gender: v})} />
             <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 flex flex-col justify-center"><p className="text-[10px] font-black text-emerald-400 uppercase">Status</p><p className="font-black text-emerald-700">ACTIVE</p></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            <ProfileArrayField label="Chronic Diseases" values={famData.chronicDiseases || []} editable={isEditingFam} onChange={(vals:any) => setFamData({...famData, chronicDiseases: vals})} />
            <ProfileArrayField label="Medications" values={famData.medications || []} editable={isEditingFam} onChange={(vals:any) => setFamData({...famData, medications: vals})} />
            <ProfileArrayField label="Allergies" values={famData.allergies || []} editable={isEditingFam} onChange={(vals:any) => setFamData({...famData, allergies: vals})} />
            <ProfileArrayField label="Vaccinations" values={famData.vaccinations?.map(v => v.name) || []} editable={isEditingFam} onChange={(vals:any) => setFamData({...famData, vaccinations: vals.map((n:string) => ({id:n, name:n, date:'2024-01-01', dose:'Standard'}))})} />
          </div>
        </div>
      </div>
    </div>
  );
};

const AddFamilyForm = ({ onBack, triggerConfirm, currentUser }: any) => {
  const { t } = useLanguage();
  const { addFamilyMember } = useData();
  const [newFam, setNewFam] = useState<Partial<FamilyMember>>({
    name: '', age: 0, gender: 'MALE', relation: '', bloodGroup: 'O+', allergies: [], chronicDiseases: [], medications: []
  });

  const handleAdd = () => {
    if(!newFam.name || !newFam.relation) return;
    triggerConfirm('ADD', () => {
      addFamilyMember({
        id: `FM-${Date.now()}`,
        parentId: currentUser.id,
        ...newFam
      } as FamilyMember);
      onBack();
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> Back to List</button>
      <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl space-y-10">
        <h2 className="text-3xl font-black text-slate-900">Register Family Node</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Member Name</label>
            <input className="w-full p-4 bg-slate-50 rounded-2xl font-black" placeholder="Full Name" onChange={(e) => setNewFam({...newFam, name: e.target.value})} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Relation</label>
            <input className="w-full p-4 bg-slate-50 rounded-2xl font-black" placeholder="e.g. Spouse, Child" onChange={(e) => setNewFam({...newFam, relation: e.target.value})} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Age</label>
            <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl font-black" placeholder="Age" onChange={(e) => setNewFam({...newFam, age: parseInt(e.target.value)})} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Blood Group</label>
            <input className="w-full p-4 bg-slate-50 rounded-2xl font-black" placeholder="e.g. A+" onChange={(e) => setNewFam({...newFam, bloodGroup: e.target.value})} />
          </div>
        </div>
        <button onClick={handleAdd} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl hover:bg-blue-700 transition-all">Initialize Member Node</button>
      </div>
    </div>
  );
};

const ServiceBookingForm = ({ selectedService, currentUser, onConfirm, onBack }: any) => {
  const { lang } = useLanguage();
  const [bookingData, setBookingData] = useState({ date: new Date().toISOString().split('T')[0], time: '10:00 AM', notes: '' });
  const isHindi = lang === 'hi';

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-20">
       <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> Back to Details</button>
       <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-2xl space-y-12">
          <div className="flex items-center gap-6">
             <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-inner"><Calendar size={32} /></div>
             <div><h2 className="text-4xl font-black text-slate-900 tracking-tight">{isHindi ? 'सर्विस बुकिंग' : 'Service Booking'}</h2><p className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em]">{selectedService.name}</p></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Patient Identity (Auto)</label>
                <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><UserIcon size={18} className="text-blue-400"/> {currentUser.name}</div>
             </div>
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Service Selection</label>
                <div className="p-5 bg-slate-50 rounded-2xl font-black text-slate-700 flex items-center gap-3"><Tag size={18} className="text-indigo-400"/> {selectedService.name}</div>
             </div>
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Appointment Date</label>
                <input type="date" className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none border-2 border-transparent focus:border-blue-500 shadow-inner" value={bookingData.date} onChange={(e) => setBookingData({...bookingData, date: e.target.value})} />
             </div>
             <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Time Slot</label>
                <select className="w-full p-5 bg-slate-50 rounded-2xl font-black outline-none cursor-pointer" value={bookingData.time} onChange={(e) => setBookingData({...bookingData, time: e.target.value})}>
                   {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
             </div>
             <div className="md:col-span-2 space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Notes (Optional)</label>
                <textarea className="w-full p-6 bg-slate-50 rounded-[2rem] font-bold outline-none h-32 shadow-inner" placeholder="Any specific symptoms or requests?" value={bookingData.notes} onChange={(e) => setBookingData({...bookingData, notes: e.target.value})} />
             </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row gap-6">
             <div className="flex-1 p-6 bg-blue-50 rounded-3xl"><p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Charges</p><p className="text-3xl font-black text-blue-600">₹{selectedService.price}</p></div>
             <button onClick={() => onConfirm(bookingData)} className="flex-[2] py-6 bg-blue-600 text-white rounded-3xl font-black text-xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest">Confirm Booking <CheckCircle size={24}/></button>
          </div>
       </div>
    </div>
  );
};

// --- MAIN PATIENT PORTAL COMPONENT ---

const PatientPortal: React.FC<{ currentUser: User }> = ({ currentUser }) => {
  const { t, lang } = useLanguage();
  const { tab } = useParams<{ tab: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  
  /* Fix: Added 'claims' to useData destructuring to fix 'Cannot find name claims' error */
  const { 
    familyMembers, appointments, medicalRecords, medications,
    labReports, healthProfiles, messages, billingRecords, 
    addMessage, healthPackages, radiologyScans, labTests, addAppointment,
    updateHealthProfile, notifications, claims
  } = useData();

  // Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState<{ 
    isOpen: boolean; 
    title: string; 
    message: string; 
    onConfirm: () => void;
    hideCancel?: boolean;
    confirmText?: string;
  } | null>(null);

  const triggerConfirm = (type: 'ADD' | 'EDIT' | 'DELETE' | 'SUCCESS', onConfirm: () => void, customTitle?: string, customMsg?: string) => {
    let title = customTitle || '';
    let message = customMsg || '';
    
    if (!customTitle) {
      if (type === 'ADD') { title = "Add Record"; message = "Are you sure you want to add this record?"; }
      else if (type === 'EDIT') { title = "Save Changes"; message = "Are you sure you want to save these changes?"; }
      else if (type === 'DELETE') { title = "Delete Record"; message = "Are you sure you want to delete this record?"; }
    }
    
    setConfirmModal({ isOpen: true, title, message, onConfirm });
  };

  const showInfoModal = (title: string, message: string, onConfirm: () => void) => {
    setConfirmModal({ isOpen: true, title, message, onConfirm, hideCancel: true, confirmText: 'OK' });
  };

  // Sub-view management
  const [viewState, setViewState] = useState<'HUB' | 'LIST' | 'DETAIL' | 'BOOKING' | 'RECORD_DETAIL' | 'TIP_DETAIL' | 'MSG_COMPOSE'>('HUB');
  const [selectedService, setSelectedService] = useState<any>(null);
  const [serviceCategory, setServiceCategory] = useState<'CHECKUP' | 'LABTEST' | 'RADIOLOGY' | 'MOTHERCHILD' | 'NURSING' | 'CRITICAL' | null>(null);

  // Health Profile Sub-Navigation
  const [profileSubTab, setProfileSubTab] = useState<string>('PERSONAL');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  
  // Messaging & Billing states
  const [msgTab, setMsgTab] = useState<'INBOX' | 'SENT' | 'UNREAD' | 'IMPORTANT'>('INBOX');
  const [newMsg, setNewMsg] = useState({ to: '', subject: '', body: '' });
  const [billFilter, setBillFilter] = useState<'ALL' | 'PAID' | 'PENDING'>('ALL');
  const [aptFilter, setAptFilter] = useState<'ALL' | 'PENDING' | 'SCHEDULED'>('ALL');

  // Family Detailed View State
  const [activeFamilyMember, setActiveFamilyMember] = useState<FamilyMember | null>(null);
  const [isAddingFamily, setIsAddingFamily] = useState(false);

  useEffect(() => { 
    setViewState('HUB'); 
    setServiceCategory(null);
    setSelectedService(null);
    setProfileSubTab('PERSONAL');
    setActiveFamilyMember(null);
    setIsEditing(false);
    setIsAddingFamily(false);
    
    if (tab === 'family') { setProfileSubTab('FAMILY'); }
    if (tab === 'lifestyle') { setProfileSubTab('LIFESTYLE'); }
    if (tab === 'emergency') { setProfileSubTab('EMERGENCY'); }

    if (tab === 'appointments' && location.state?.openService) {
      setServiceCategory(location.state.openService);
      setViewState('LIST');
    }
  }, [tab, location]);

  const patientId = currentUser.id;
  const myAppointments = useMemo(() => appointments.filter(a => a.patientId === patientId), [appointments, patientId]);
  const myRecords = useMemo(() => medicalRecords.filter(r => r.patientId === patientId), [medicalRecords, patientId]);
  const myMeds = useMemo(() => medications.filter(m => m.patientId === patientId), [medications, patientId]);
  const myLabs = useMemo(() => labReports.filter(l => l.patientId === patientId), [labReports, patientId]);
  const myBills = useMemo(() => billingRecords.filter(b => b.patientId === patientId), [billingRecords, patientId]);
  const myMessages = useMemo(() => messages.filter(m => m.receiverId === patientId || m.senderId === patientId), [messages, patientId]);
  const myNotifs = useMemo(() => notifications.filter(n => n.userId === patientId), [notifications, patientId]);
  /* Fix: Added filtered claims for the current patient */
  const myClaims = useMemo(() => claims.filter(c => c.patientId === patientId), [claims, patientId]);
  
  const defaultProfile: HealthProfile = {
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone || '',
    address: 'Indrapuri, Bhopal',
    bloodGroup: 'O+', age: 28, gender: 'MALE', height: '175', weight: '68',
    allergies: ['Dust'], chronicDiseases: ['Mild BP'], pastSurgeries: [], currentMedications: [],
    familyMedicalHistory: [], emergencyContacts: [
      { id: 'ec1', name: 'Ramesh Prakash', phone: '9876543210', relation: 'Brother' }
    ], vaccinations: [],
    insurance: { provider: 'Star Health', policyNumber: 'MC-2024-8891', expiry: '2025-12-31' },
    donorStatus: { isBloodDonor: false, isOrganDonor: false, consent: false, bloodDonorNeeded: false },
    lifestyle: { smoking: 'NEVER', alcohol: 'NEVER', exercise: 'MODERATE', dietType: 'VEG', sleepHours: 7, stressLevel: 'MEDIUM', waterIntake: 3, physicalActivity: '' }
  };
  
  const myProfileRaw = healthProfiles[patientId];
  const myProfile = useMemo(() => ({
    ...defaultProfile,
    ...myProfileRaw,
    lifestyle: { ...defaultProfile.lifestyle, ...myProfileRaw?.lifestyle },
  }), [myProfileRaw, patientId, currentUser]);

  const handleProfileSave = (updatedSection: Partial<HealthProfile>) => {
    triggerConfirm('EDIT', () => {
      updateHealthProfile(patientId, { ...myProfile, ...updatedSection });
      setIsEditing(false);
    });
  };

  const getStatusBadge = (status: string) => {
    const s = status.toUpperCase();
    if (s === 'PENDING') return <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-blue-100">PENDING</span>;
    if (s === 'ACCEPTED' || s === 'SCHEDULED') return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-emerald-100">ACCEPTED</span>;
    if (s === 'REJECTED' || s === 'CANCELLED') return <span className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-red-100">REJECTED</span>;
    if (s === 'COMPLETED') return <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-wider border border-slate-200">COMPLETED</span>;
    return <span className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-wider">{status}</span>;
  };

  const renderHeader = (title: string, icon: React.ReactNode) => (
    <div className="flex items-center gap-6 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative group mb-10">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-blue-100 relative z-10 shrink-0">
        {icon}
      </div>
      <div className="relative z-10">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">{title}</h2>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">MediFlow Integrated Patient Services</p>
      </div>
    </div>
  );

  const HealthProfileView = () => {
    const sections = [
      { id: 'PERSONAL', label: t('profile.personal'), icon: <UserIcon size={18} /> },
      { id: 'LIFESTYLE', label: t('profile.lifestyle'), icon: <Wine size={18} /> },
      { id: 'MEDICAL', label: t('profile.medical'), icon: <Activity size={18} /> },
      { id: 'FAMILY', label: t('profile.family'), icon: <Users size={18} /> },
      { id: 'EMERGENCY', label: t('profile.emergency'), icon: <ShieldAlert size={18} /> },
    ];

    if (activeFamilyMember) return <FamilyMemberDetailedView member={activeFamilyMember} triggerConfirm={triggerConfirm} onBack={() => setActiveFamilyMember(null)} />;
    if (isAddingFamily) return <AddFamilyForm currentUser={currentUser} onBack={() => setIsAddingFamily(false)} triggerConfirm={triggerConfirm} />;

    const renderActionButtons = (onSave: () => void) => (
      <div className="flex gap-3">
        {!isEditing ? (
          <button onClick={() => { setIsEditing(true); setEditData({...myProfile}); }} className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 text-blue-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all border border-blue-100">
            <Edit3 size={16} /> {lang === 'hi' ? 'संपादित करें' : 'Edit'}
          </button>
        ) : (
          <>
            <button onClick={() => setIsEditing(false)} className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 text-slate-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all">
              {t('common.cancel')}
            </button>
            <button onClick={onSave} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg">
              <Save size={16} /> {lang === 'hi' ? 'सेव' : 'Save'}
            </button>
          </>
        )}
      </div>
    );

    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        {renderHeader(t('nav.profile'), <Activity size={32} />)}
        <div className="flex bg-white p-2 rounded-3xl shadow-sm border border-slate-100 overflow-x-auto scrollbar-hide gap-2">
          {sections.map(s => (
            <button 
              key={s.id} 
              onClick={() => { setProfileSubTab(s.id); setIsEditing(false); }} 
              className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${profileSubTab === s.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
        
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm min-h-[500px]">
           {profileSubTab === 'PERSONAL' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-2">
               <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black text-slate-900">{t('profile.personal')}</h3>
                 {renderActionButtons(() => handleProfileSave(editData))}
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 <ProfileField label={t('profile.fields.name')} value={myProfile.name} editable={isEditing} onChange={(val:any) => setEditData({...editData, name: val})} />
                 <ProfileField label={t('profile.fields.age')} value={myProfile.age} suffix={t('common.years')} type="number" editable={isEditing} onChange={(val:any) => setEditData({...editData, age: parseInt(val)})} />
                 <ProfileField label={t('profile.fields.bloodGroup')} value={myProfile.bloodGroup} icon={<Droplets className="text-red-500" />} editable={isEditing} onChange={(val:any) => setEditData({...editData, bloodGroup: val})} />
                 <ProfileField label={t('profile.fields.gender')} value={myProfile.gender} editable={isEditing} onChange={(val:any) => setEditData({...editData, gender: val})} />
                 <ProfileField label={t('profile.fields.height')} value={myProfile.height} suffix="cm" editable={isEditing} onChange={(val:any) => setEditData({...editData, height: val})} />
                 <ProfileField label={t('profile.fields.weight')} value={myProfile.weight} suffix="kg" editable={isEditing} onChange={(val:any) => setEditData({...editData, weight: val})} />
                 <ProfileField label={t('profile.fields.email')} value={myProfile.email} icon={<Mail size={16} className="text-blue-500"/>} editable={isEditing} onChange={(val:any) => setEditData({...editData, email: val})} />
                 <ProfileField label={t('profile.fields.phone')} value={myProfile.phone} icon={<Smartphone size={16} className="text-blue-500"/>} editable={isEditing} onChange={(val:any) => setEditData({...editData, phone: val})} />
                 <ProfileField label={t('profile.fields.address')} value={myProfile.address} icon={<MapPin size={16} className="text-blue-500"/>} editable={isEditing} onChange={(val:any) => setEditData({...editData, address: val})} />
               </div>
             </div>
           )}

           {profileSubTab === 'LIFESTYLE' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-2">
               <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black text-slate-900">{t('profile.lifestyle')}</h3>
                 {renderActionButtons(() => handleProfileSave({ lifestyle: editData.lifestyle }))}
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <ProfileField label={t('profile.fields.smoking')} value={myProfile.lifestyle.smoking} editable={isEditing} onChange={(val:any) => setEditData({...editData, lifestyle: {...editData.lifestyle, smoking: val}})} />
                 <ProfileField label={t('profile.fields.alcohol')} value={myProfile.lifestyle.alcohol} editable={isEditing} onChange={(val:any) => setEditData({...editData, lifestyle: {...editData.lifestyle, alcohol: val}})} />
                 <ProfileField label={t('profile.fields.exercise')} value={myProfile.lifestyle.exercise} editable={isEditing} onChange={(val:any) => setEditData({...editData, lifestyle: {...editData.lifestyle, exercise: val}})} />
                 <ProfileField label={t('profile.fields.diet')} value={myProfile.lifestyle.dietType || 'VEG'} editable={isEditing} onChange={(val:any) => setEditData({...editData, lifestyle: {...editData.lifestyle, dietType: val}})} />
                 <ProfileField label={t('profile.fields.sleep')} value={myProfile.lifestyle.sleepHours || 7} suffix="Hours" type="number" editable={isEditing} onChange={(val:any) => setEditData({...editData, lifestyle: {...editData.lifestyle, sleepHours: parseInt(val)}})} />
                 <ProfileField label={t('profile.fields.stress')} value={myProfile.lifestyle.stressLevel || 'MEDIUM'} editable={isEditing} onChange={(val:any) => setEditData({...editData, lifestyle: {...editData.lifestyle, stressLevel: val}})} />
               </div>
             </div>
           )}

           {profileSubTab === 'MEDICAL' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-2">
               <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black text-slate-900">{t('profile.medical')}</h3>
                 {renderActionButtons(() => handleProfileSave({ allergies: editData.allergies, chronicDiseases: editData.chronicDiseases, pastSurgeries: editData.pastSurgeries }))}
               </div>
               <div className="grid grid-cols-1 gap-6">
                 <ProfileArrayField label={t('profile.fields.allergies')} values={myProfile.allergies} editable={isEditing} onChange={(vals:any) => setEditData({...editData, allergies: vals})} />
                 <ProfileArrayField label={t('profile.fields.chronic')} values={myProfile.chronicDiseases} editable={isEditing} onChange={(vals:any) => setEditData({...editData, chronicDiseases: vals})} />
                 <ProfileArrayField label={t('profile.fields.surgeries')} values={myProfile.pastSurgeries} editable={isEditing} onChange={(vals:any) => setEditData({...editData, pastSurgeries: vals})} />
               </div>
             </div>
           )}

           {profileSubTab === 'FAMILY' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-2">
               <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black text-slate-900">{t('profile.family')}</h3>
                 <button onClick={() => setIsAddingFamily(true)} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:bg-blue-700 transition-all">
                   <Plus size={16} /> {t('profile.addMember')}
                 </button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {familyMembers.filter(f => f.parentId === currentUser.id).map(member => (
                   <div key={member.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-between hover:bg-white hover:shadow-xl transition-all cursor-pointer group" onClick={() => setActiveFamilyMember(member)}>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl group-hover:bg-blue-600 group-hover:text-white transition-all">{member.name.charAt(0)}</div>
                        <div>
                          <p className="font-black text-slate-900">{member.name}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{member.relation} • {member.age} yrs</p>
                        </div>
                      </div>
                      <ChevronRight className="text-slate-300 group-hover:text-blue-600 transition-colors" size={20} />
                   </div>
                 ))}
               </div>
             </div>
           )}

           {profileSubTab === 'EMERGENCY' && (
             <div className="space-y-8 animate-in slide-in-from-bottom-2">
               <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black text-slate-900">{t('profile.emergency')}</h3>
                 {renderActionButtons(() => handleProfileSave({ emergencyContacts: editData.emergencyContacts, insurance: editData.insurance }))}
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {isEditing ? (
                   <div className="space-y-4 col-span-2 bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200">
                     <p className="text-xs font-black text-slate-400 uppercase">Emergency Contacts</p>
                     {editData.emergencyContacts.map((ec: any, idx: number) => (
                       <div key={idx} className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm">
                         <input className="flex-1 p-2 border rounded-xl" value={ec.name} placeholder="Name" onChange={(e) => {
                           const newEc = [...editData.emergencyContacts];
                           newEc[idx].name = e.target.value;
                           setEditData({...editData, emergencyContacts: newEc});
                         }} />
                         <input className="flex-1 p-2 border rounded-xl" value={ec.phone} placeholder="Phone" onChange={(e) => {
                           const newEc = [...editData.emergencyContacts];
                           newEc[idx].phone = e.target.value;
                           setEditData({...editData, emergencyContacts: newEc});
                         }} />
                         <input className="w-32 p-2 border rounded-xl" value={ec.relation} placeholder="Relation" onChange={(e) => {
                           const newEc = [...editData.emergencyContacts];
                           newEc[idx].relation = e.target.value;
                           setEditData({...editData, emergencyContacts: newEc});
                         }} />
                       </div>
                     ))}
                   </div>
                 ) : (
                   myProfile.emergencyContacts.map(contact => (
                    <div key={contact.id} className="p-8 bg-red-50 rounded-[2.5rem] border border-red-100 relative overflow-hidden group hover:border-red-300 transition-all">
                        <ShieldAlert size={80} className="absolute -right-4 -bottom-4 text-red-100 rotate-12 group-hover:scale-110 transition-transform" />
                        <div className="relative z-10">
                          <p className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] mb-4">{contact.relation}</p>
                          <p className="text-2xl font-black text-red-900 mb-1">{contact.name}</p>
                          <p className="text-xl font-black text-red-600">{contact.phone}</p>
                        </div>
                    </div>
                   ))
                 )}
                 <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-xl space-y-4">
                    <h4 className="text-lg font-black flex items-center gap-2 text-blue-400"><Info size={18}/> Insurance Node</h4>
                    {isEditing ? (
                      <div className="space-y-3">
                        <input className="w-full bg-white/10 p-3 rounded-xl text-sm" value={editData.insurance.provider} onChange={(e) => setEditData({...editData, insurance: {...editData.insurance, provider: e.target.value}})} placeholder="Provider" />
                        <input className="w-full bg-white/10 p-3 rounded-xl text-sm" value={editData.insurance.policyNumber} onChange={(e) => setEditData({...editData, insurance: {...editData.insurance, policyNumber: e.target.value}})} placeholder="Policy Number" />
                        <input className="w-full bg-white/10 p-3 rounded-xl text-sm" value={editData.insurance.expiry} onChange={(e) => setEditData({...editData, insurance: {...editData.insurance, expiry: e.target.value}})} placeholder="Expiry Date" />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs font-bold opacity-60">Provider: {myProfile.insurance.provider}</p>
                        <p className="text-xs font-bold opacity-60">Policy: {myProfile.insurance.policyNumber}</p>
                        <p className="text-xs font-bold opacity-60">Expires: {myProfile.insurance.expiry}</p>
                      </div>
                    )}
                 </div>
               </div>
             </div>
           )}
        </div>
      </div>
    );
  };

  const renderActiveTabContent = () => {
    const isHindi = lang === 'hi';
    switch(tab) {
      case 'patient-portal': {
         return (
           <div className="space-y-12 animate-in fade-in duration-500">
             {renderHeader(isHindi ? 'मेरा स्वास्थ्य रिकॉर्ड' : 'My Health Record', <FileText size={32} />)}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { id: 'appointments', label: isHindi ? 'अपॉइंटमेंट मैनेजर' : 'Appointment Manager', icon: <Calendar size={40} />, color: 'blue', path: '/patient/appointments' },
                 { id: 'records', label: isHindi ? 'मेडिकल हिस्ट्री' : 'Medical History', icon: <ClipboardList size={40} />, color: 'indigo', path: '/patient/records' },
                 { id: 'meds', label: isHindi ? 'दवाएं' : 'Medicines', icon: <Pill size={40} />, color: 'emerald', path: '/patient/meds' },
                 { id: 'labs', label: isHindi ? 'लैब रिपोर्ट्स' : 'Lab Reports', icon: <Thermometer size={40} />, color: 'purple', path: '/patient/labs' },
                 { id: 'profile', label: isHindi ? 'हेल्थ प्रोफाइल' : 'Health Profile', icon: <UserCircle size={40} />, color: 'blue', path: '/patient/profile' },
                 { id: 'family', label: isHindi ? 'फैमिली रिकॉर्ड' : 'Family Records', icon: <Users size={40} />, color: 'indigo', path: '/patient/family' },
               ].map(item => (
                  <div key={item.id} onClick={() => navigate(item.path)} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group text-center flex flex-col items-center">
                    <div className={`w-20 h-20 bg-${item.color}-50 text-${item.color}-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:bg-${item.color}-600 group-hover:text-white transition-all shadow-inner`}>{item.icon}</div>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{item.label}</h3>
                  </div>
               ))}
             </div>
           </div>
         );
      }
      case 'appointments': {
        if (viewState === 'LIST') {
          let items: any[] = [];
          if (serviceCategory === 'LABTEST') items = labTests;
          else if (serviceCategory === 'CHECKUP') items = healthPackages;
          else if (serviceCategory === 'RADIOLOGY') items = radiologyScans;
          else if (serviceCategory === 'MOTHERCHILD') items = [MOCK_NEW_CARE_SERVICES[0]];
          else if (serviceCategory === 'NURSING') items = [MOCK_NEW_CARE_SERVICES[1]];
          else if (serviceCategory === 'CRITICAL') items = [MOCK_NEW_CARE_SERVICES[2]];
          return (
            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
              <button onClick={() => setViewState('HUB')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> Back to Hub</button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {items.map(item => (
                  <div key={item.id} onClick={() => { setSelectedService(item); setViewState('DETAIL'); }} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group flex justify-between items-center">
                    <div>
                      <h4 className="text-xl font-black text-slate-900">{lang === 'hi' ? (item.nameHi || item.name) : item.name}</h4>
                      <p className="text-sm font-bold text-slate-400">{item.duration}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-xl font-black text-blue-600">₹{item.price}</p>
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (viewState === 'DETAIL') {
          if (!selectedService) return null;
          return (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
              <button onClick={() => setViewState('LIST')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> Back to Catalog</button>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-10">
                  <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"><Sparkles size={120} /></div>
                     <h2 className="text-5xl font-black text-slate-900 mb-2 leading-tight">{isHindi ? (selectedService.nameHi || selectedService.name) : selectedService.name}</h2>
                     <p className="text-blue-600 font-black text-xs uppercase tracking-[0.4em] mb-12">Service Intelligence Record</p>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                        <DetailItem label={isHindi ? "उद्देश्य" : "Purpose"} value={isHindi ? (selectedService.purposeHi || selectedService.purpose || selectedService.descriptionHi || selectedService.description) : (selectedService.purpose || selectedService.description)} icon={<Activity size={20}/>} />
                        <DetailItem label={isHindi ? "किसको जरूरत" : "Who Needs It"} value={isHindi ? (selectedService.whoNeedsHi || selectedService.whoNeeds || "सभी के लिए") : (selectedService.whoNeeds || "Recommended for everyone")} icon={<UserIcon size={20}/>} />
                        <DetailItem label={isHindi ? "तैयारी" : "Preparation"} value={isHindi ? (selectedService.preparationHi || selectedService.preparation || "कोई विशेष तैयारी नहीं") : (selectedService.preparation || "No special prep needed")} icon={<Pill size={20}/>} />
                        <DetailItem label={isHindi ? "सावधानियां" : "Precautions"} value={isHindi ? (selectedService.precautionsHi || selectedService.precautions || "सामान्य") : (selectedService.precautions || "Normal safety")} icon={<ShieldCheck size={20}/>} />
                        <DetailItem label={isHindi ? "समय" : "Duration"} value={isHindi ? (selectedService.durationHi || selectedService.duration) : selectedService.duration} icon={<Clock size={20}/>} />
                        <DetailItem label={isHindi ? "रिपोर्ट की उपलब्धता" : "Report Time"} value={isHindi ? (selectedService.reportAvailabilityHi || selectedService.reportAvailability || "उसी दिन") : (selectedService.reportAvailability || "Same Day")} icon={<FileText size={20}/>} />
                     </div>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white shadow-2xl flex flex-col justify-between">
                     <div>
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2">{isHindi ? 'कुल शुल्क' : 'Service Charges'}</p>
                        <p className="text-6xl font-black text-white">₹{selectedService.price}</p>
                     </div>
                     <button onClick={() => setViewState('BOOKING')} className="w-full py-6 mt-12 bg-blue-600 text-white rounded-[2rem] font-black text-xl hover:bg-blue-700 shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95">
                        {isHindi ? 'बुक करें' : 'BOOK SERVICE'} <ChevronRight size={24} />
                     </button>
                  </div>
                </div>
              </div>
            </div>
          );
        }
        if (viewState === 'BOOKING') {
          return (
            <ServiceBookingForm 
              selectedService={selectedService} 
              currentUser={currentUser} 
              onBack={() => setViewState('DETAIL')}
              onConfirm={(bookingData: any) => {
                const newApt: Appointment = {
                  id: `BK-${Date.now().toString().slice(-6)}`,
                  doctorId: 'SYSTEM_POOL',
                  doctorName: selectedService.name,
                  patientId: currentUser.id,
                  date: bookingData.date,
                  time: bookingData.time,
                  status: 'PENDING',
                  type: selectedService.category || serviceCategory || 'Clinical Service',
                  amount: selectedService.price,
                  serviceCategory: 'DOCTOR',
                  location: 'Block B, Wing 4',
                  reason: bookingData.notes
                };
                addAppointment(newApt);
                showInfoModal(isHindi ? "रिक्वेस्ट भेजी गई" : "Request Sent", isHindi ? "आपकी रिक्वेस्ट स्वीकार होने पर आपको सूचित किया जाएगा।" : "You will be notified once faculty approves your request.", () => setViewState('HUB'));
              }}
            />
          );
        }

        const filteredApts = myAppointments.filter(a => {
            if (aptFilter === 'ALL') return true;
            return a.status === aptFilter;
        });

        return (
          <div className="space-y-12 animate-in fade-in duration-500">
            {renderHeader(isHindi ? 'अपॉइंटमेंट मैनेजर' : 'Appointment Manager', <Calendar size={32} />)}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
               {[
                 { id: 'CHECKUP', label: 'हेल्थ चेकअप', sub: 'Full Body Packs', icon: <HeartPulse size={40} />, color: 'blue' },
                 { id: 'LABTEST', label: 'लैब डायग्नोस्टिक', sub: 'Blood & Clinical', icon: <FlaskConical size={40} />, color: 'emerald' },
                 { id: 'RADIOLOGY', label: 'रेडियोलॉजी इमेजिंग', sub: 'X-Ray, MRI, Scan', icon: <Monitor size={40} />, color: 'purple' },
                 { id: 'MOTHERCHILD', label: t('services.motherChild'), sub: 'Maternal Care', icon: <Baby size={40} />, color: 'rose' },
                 { id: 'NURSING', label: t('services.nursing'), sub: 'In-home Support', icon: <Stethoscope size={40} />, color: 'indigo' },
                 { id: 'CRITICAL', label: t('services.critical'), sub: 'ICU & Emergency', icon: <Cross size={40} />, color: 'red' }
               ].map(cat => (
                  <div key={cat.id} onClick={() => { setServiceCategory(cat.id as any); setViewState('LIST'); }} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer group text-center flex flex-col items-center">
                    <div className={`w-20 h-20 bg-${cat.color}-50 text-${cat.color}-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:scale-110 transition-all shadow-inner`}>{cat.icon}</div>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{cat.label}</h3>
                    <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">{cat.sub}</p>
                  </div>
               ))}
            </div>
            
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-slate-50 pb-6">
                  <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3"><Clock className="text-blue-600" /> Appointment Status tracking</h3>
                  <div className="flex bg-slate-50 p-1 rounded-xl">
                      {['ALL', 'PENDING', 'SCHEDULED'].map(f => (
                          <button key={f} onClick={() => setAptFilter(f as any)} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${aptFilter === f ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{f}</button>
                      ))}
                  </div>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                       <th className="px-8 py-5">Doctor / Specialty</th>
                       <th className="px-8 py-5">Date & Time</th>
                       <th className="px-8 py-5">Location / Room</th>
                       <th className="px-8 py-5">Status</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {filteredApts.map(apt => (
                       <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                         <td className="px-8 py-6">
                           <div>
                             <p className="font-black text-slate-900">{apt.doctorName}</p>
                             <p className="text-[10px] font-black text-slate-400 uppercase">{apt.type}</p>
                           </div>
                         </td>
                         <td className="px-8 py-6">
                           <p className="font-black text-slate-700">{apt.date}</p>
                           <p className="text-xs font-bold text-slate-400">{apt.time}</p>
                         </td>
                         <td className="px-8 py-6 font-bold text-slate-500 text-sm">{apt.location || 'Consultation Room 102'}</td>
                         <td className="px-8 py-6">{getStatusBadge(apt.status)}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
                 {filteredApts.length === 0 && <div className="py-20 text-center opacity-30 font-black text-slate-400 uppercase tracking-widest">No matching bookings found</div>}
               </div>
            </div>
          </div>
        );
      }
      case 'profile': 
      case 'family': 
      case 'lifestyle': 
      case 'emergency': return <HealthProfileView />; 
      case 'records': return (
        <div className="space-y-6 animate-in fade-in">
          {renderHeader(isHindi ? 'मेडिकल हिस्ट्री' : 'Medical History', <ClipboardList size={32} />)}
          <div className="space-y-6">
            {myRecords.map(record => (
              <div key={record.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 hover:border-blue-200 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-50 pb-6">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl"><ClipboardList size={28} /></div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900">{record.diagnosis}</h4>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{record.hospital} • {record.date}</p>
                    </div>
                  </div>
                  <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-emerald-100">VERIFIED</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
                   <DetailItem label="Consultant" value={record.doctorName} icon={<Stethoscope size={16}/>} />
                   <DetailItem label="Treatment Plan" value={record.treatment} icon={<Zap size={16}/>} />
                   <DetailItem label="Duration" value={record.duration || 'N/A'} icon={<Clock size={16}/>} />
                   <div className="lg:col-span-3 space-y-4">
                      <div className="p-5 bg-slate-50 rounded-2xl">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Prescribed Medicines</p>
                         <p className="text-sm font-bold text-slate-700">{record.medicines || 'No oral medication'}</p>
                      </div>
                      {record.notes && (
                        <div className="p-5 bg-blue-50/50 rounded-2xl">
                           <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Physician Notes</p>
                           <p className="text-sm font-bold text-slate-600 italic">{record.notes}</p>
                        </div>
                      )}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
      case 'meds': return (
        <div className="space-y-6 animate-in fade-in">
          {renderHeader(isHindi ? 'दवाएं' : 'Prescribed Medicines', <Pill size={32} />)}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {myMeds.map(med => (
              <div key={med.id} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all">
                <div className="absolute top-0 right-0 p-8">
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${med.status === 'COMPLETED' ? 'bg-slate-100 text-slate-400' : 'bg-emerald-50 text-emerald-600 border border-emerald-100 animate-pulse'}`}>
                    {med.status}
                  </span>
                </div>
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl"><Pill size={32} /></div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900">{med.name}</h4>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prescribed By: {med.prescribedBy}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-[2rem]">
                     <div><p className="text-[10px] font-black text-slate-400 uppercase">Dosage</p><p className="font-black text-slate-700">{med.dosage}</p></div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase">Frequency</p><p className="font-black text-slate-700">{med.frequency || 'Daily'}</p></div>
                     <div className="col-span-2">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Timing</p>
                        <div className="flex gap-2">
                           {['MORNING', 'AFTERNOON', 'NIGHT'].map(t => (
                             <div key={t} className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase border ${med.timing.includes(t) ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-slate-300 border-slate-100'}`}>{t}</div>
                           ))}
                        </div>
                     </div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase">Start Date</p><p className="text-xs font-bold text-slate-500">{med.startDate}</p></div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase">End Date</p><p className="text-xs font-bold text-slate-500">{med.endDate || 'Continue'}</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
      case 'labs': return (
        <div className="space-y-6 animate-in fade-in">
          {renderHeader(isHindi ? 'लैब रिपोर्ट्स' : 'Laboratory Reports', <Thermometer size={32} />)}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {myLabs.map(lab => (
              <div key={lab.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-blue-100 transition-all hover:shadow-xl">
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl group-hover:bg-purple-600 group-hover:text-white transition-all"><FlaskConical size={32} /></div>
                      <div>
                        <h4 className="text-2xl font-black text-slate-900 leading-tight">{lab.name}</h4>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lab.labName} • {lab.date}</p>
                      </div>
                    </div>
                    {lab.reportAvailable === 'Yes' && <CheckCircle2 className="text-emerald-500" size={24} />}
                  </div>
                  <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-[2rem] items-center">
                     <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Result</p><p className={`text-2xl font-black ${lab.status === 'High' ? 'text-red-600' : lab.status === 'Low' ? 'text-blue-600' : 'text-emerald-600'}`}>{lab.result || 'Pending'}</p></div>
                     <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Normal Range</p><p className="text-sm font-black text-slate-600">{lab.normalRange || 'N/A'}</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
      case 'notifications': {
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
             {renderHeader(isHindi ? 'सूचनाएं' : 'System Notifications', <Bell size={32} />)}
             <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
                {myNotifs.length > 0 ? myNotifs.map(n => (
                   <div key={n.id} className="p-8 hover:bg-slate-50/50 transition-colors flex items-start gap-6">
                      <div className={`p-3 rounded-2xl ${
                        n.type === 'EMERGENCY' ? 'bg-red-50 text-red-600' :
                        n.type === 'SUCCESS' ? 'bg-emerald-50 text-emerald-600' :
                        n.type === 'ALERT' ? 'bg-orange-50 text-orange-600' :
                        'bg-blue-50 text-blue-600'
                      }`}><Bell size={24}/></div>
                      <div className="flex-1">
                         <div className="flex justify-between items-start">
                            <h4 className="text-xl font-black text-slate-900">{n.title}</h4>
                            <p className="text-xs font-bold text-slate-400">{n.date}</p>
                         </div>
                         <p className="text-slate-600 font-bold mt-2 leading-relaxed">{n.message}</p>
                      </div>
                   </div>
                )) : (
                  <div className="py-32 text-center opacity-30 font-black text-slate-400 uppercase tracking-widest">Inbox is clear</div>
                )}
             </div>
          </div>
        );
      }
      case 'messages': {
        const filteredMsgs = myMessages.filter(m => {
           if (msgTab === 'INBOX') return m.receiverId === patientId;
           if (msgTab === 'SENT') return m.senderId === patientId;
           if (msgTab === 'UNREAD') return m.receiverId === patientId; 
           return true;
        });

        const handleSendMessage = (e: React.FormEvent) => {
           e.preventDefault();
           if (!newMsg.to || !newMsg.body) return;
           triggerConfirm('ADD', () => {
             addMessage({
                id: `msg-${Date.now()}`,
                senderId: patientId,
                receiverId: newMsg.to,
                message: newMsg.body,
                timestamp: new Date().toISOString()
             });
             setViewState('HUB');
             setNewMsg({ to: '', subject: '', body: '' });
           });
        };

        if (viewState === 'MSG_COMPOSE') {
           return (
             <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                <button onClick={() => setViewState('HUB')} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-black text-xs uppercase tracking-widest transition-all"><ArrowLeft size={16} /> Back to Inbox</button>
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl">
                   <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3"><Mail className="text-blue-600" /> {lang === 'hi' ? 'नया संदेश' : 'Compose Message'}</h3>
                   <form onSubmit={handleSendMessage} className="space-y-6">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Send to</label>
                         <select value={newMsg.to} onChange={(e) => setNewMsg({...newMsg, to: e.target.value})} className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none cursor-pointer">
                            <option value="">Select Recipient</option>
                            <option value="DOCTOR_POOL">My Doctor (Dr. Rajesh)</option>
                            <option value="ADMIN">System Admin</option>
                            <option value="LAB_TECH">Lab Technician</option>
                            <option value="RECEPTION">Reception / Desk</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                         <input value={newMsg.subject} onChange={(e) => setNewMsg({...newMsg, subject: e.target.value})} className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none" placeholder="Clinical inquiry, report issue, etc." />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message Body</label>
                         <textarea value={newMsg.body} onChange={(e) => setNewMsg({...newMsg, body: e.target.value})} className="w-full p-6 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-bold outline-none h-48 resize-none" placeholder="Type your message here..." />
                      </div>
                      <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl flex items-center justify-center gap-3"><Send size={20} /> {lang === 'hi' ? 'संदेश भेजें' : 'Send Message'}</button>
                   </form>
                </div>
             </div>
           );
        }

        return (
          <div className="space-y-8 animate-in fade-in duration-500">
             {renderHeader(lang === 'hi' ? 'संदेश' : 'Secure Messages', <MessageSquare size={32} />)}
             <div className="flex flex-col lg:flex-row gap-10">
                <div className="w-full lg:w-72 space-y-3">
                   <button onClick={() => setViewState('MSG_COMPOSE')} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg mb-6 flex items-center justify-center gap-2 hover:bg-blue-700"><Plus size={18} /> {lang === 'hi' ? 'नया संदेश' : 'New Message'}</button>
                   {['INBOX', 'SENT', 'UNREAD', 'IMPORTANT'].map(t_btn => (
                      <button key={t_btn} onClick={() => setMsgTab(t_btn as any)} className={`w-full py-4 px-6 rounded-2xl text-left font-black text-xs uppercase tracking-widest transition-all ${msgTab === t_btn ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-400 hover:bg-slate-50'}`}>{t_btn}</button>
                   ))}
                </div>
                <div className="flex-1 bg-white rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                   <div className="flex-1 p-10 overflow-y-auto space-y-6 scrollbar-hide">
                      {filteredMsgs.length > 0 ? filteredMsgs.map(m => (
                        <div key={m.id} className={`flex ${m.senderId === patientId ? 'justify-end' : 'justify-start'}`}>
                           <div className={`max-w-[75%] p-8 rounded-[2.5rem] relative ${m.senderId === patientId ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-50 text-slate-700 rounded-bl-none border border-slate-100'}`}>
                              <div className="flex items-center justify-between gap-10 mb-3">
                                 <p className={`text-[10px] font-black uppercase tracking-widest ${m.senderId === patientId ? 'text-blue-100' : 'text-slate-400'}`}>{m.senderId === patientId ? 'Me (Patient)' : m.senderId}</p>
                                 <p className={`text-[9px] font-bold ${m.senderId === patientId ? 'text-blue-200' : 'text-slate-400'}`}>{new Date(m.timestamp).toLocaleString()}</p>
                              </div>
                              <p className="font-bold leading-relaxed">{m.message}</p>
                           </div>
                        </div>
                      )) : <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-4 opacity-50"><MessageSquare size={64} /><p className="font-black uppercase tracking-[0.3em]">No messages in this folder</p></div>}
                   </div>
                </div>
             </div>
          </div>
        );
      }
      case 'billing': {
        const filteredBills = myBills.filter(b => {
           if (billFilter === 'ALL') return true;
           return b.status === billFilter;
        });
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
             {renderHeader(lang === 'hi' ? 'बिलिंग' : 'Financial Desk', <Wallet size={32} />)}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Outstanding</p><p className="text-3xl font-black text-red-600">₹{myBills.filter(b => b.status === 'PENDING').reduce((acc, curr) => acc + curr.amount, 0)}</p></div>
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Paid</p><p className="text-3xl font-black text-emerald-600">₹{myBills.filter(b => b.status === 'PAID').reduce((acc, curr) => acc + curr.amount, 0)}</p></div>
                {/* Fix: used myClaims.length to fix 'Cannot find name claims' error */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Claims</p><p className="text-3xl font-black text-blue-600">{myClaims.length}</p></div>
             </div>
             <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-slate-100 w-fit mb-4">
                {['ALL', 'PAID', 'PENDING'].map(f => (
                   <button key={f} onClick={() => setBillFilter(f as any)} className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${billFilter === f ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>{f}</button>
                ))}
             </div>
             <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                      <thead><tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest"><th className="px-10 py-6">Bill ID & Date</th><th className="px-10 py-6">Service Detail</th><th className="px-10 py-6">Amount</th><th className="px-10 py-6 text-center">Status</th><th className="px-10 py-6 text-center">Receipt</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">
                         {filteredBills.map(bill => (
                            <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors">
                               <td className="px-10 py-8"><div><p className="font-black text-slate-900">{bill.id}</p><p className="text-xs font-bold text-slate-400">{bill.date}</p></div></td>
                               <td className="px-10 py-8"><div><p className="font-black text-slate-700">{bill.description}</p><p className="text-[10px] font-black text-blue-600 uppercase mt-1">Mode: {bill.paymentMode || 'N/A'}</p></div></td>
                               <td className="px-10 py-8 font-black text-slate-900 text-xl">₹{bill.amount}</td>
                               <td className="px-10 py-8">
                                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 ${bill.status === 'PAID' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>{bill.status}</span>
                               </td>
                               <td className="px-10 py-8 text-center">
                                  <button className="p-3 bg-slate-100 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all shadow-sm"><Download size={18} /></button>
                               </td>
                            </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>
          </div>
        );
      }
      default: return (
        <div className="py-32 text-center text-slate-400 font-black uppercase tracking-widest opacity-30 flex flex-col items-center gap-6">
           <Hospital size={64}/>
           Select a clinical node from the sidebar to begin
        </div>
      );
    }
  };

  return (
    <div className="pb-32 relative">
       {renderActiveTabContent()}
       {confirmModal && confirmModal.isOpen && (
         <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={() => !confirmModal.hideCancel && setConfirmModal(null)} />
           <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 text-center animate-in zoom-in-95 border border-slate-100">
             <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm"><AlertTriangle size={40} /></div>
             <h3 className="text-2xl font-black text-slate-900 mb-2">{confirmModal.title}</h3>
             <p className="text-sm font-bold text-slate-500 leading-relaxed mb-8">{confirmModal.message}</p>
             <div className="flex gap-3">
               {!confirmModal.hideCancel && <button onClick={() => setConfirmModal(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm uppercase transition-all hover:bg-slate-200">{t('common.cancel')}</button>}
               <button onClick={() => { confirmModal.onConfirm(); setConfirmModal(null); }} className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase shadow-lg hover:bg-blue-700">{confirmModal.confirmText || t('common.confirm')}</button>
             </div>
           </div>
         </div>
       )}
    </div>
  );
};

export default PatientPortal;
