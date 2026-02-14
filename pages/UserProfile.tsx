
import React, { useState, useRef, useMemo } from 'react';
import { User, UserRole } from '../types';
import { 
  Camera, 
  Mail, 
  User as UserIcon, 
  MapPin, 
  Briefcase, 
  Save, 
  ShieldCheck, 
  ChevronRight,
  Fingerprint,
  Smartphone,
  Info,
  Lock as LockIcon,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface UserProfileProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onUpdate }) => {
  const { t, lang } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>( { ...user } );
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const completeness = useMemo(() => {
    const fields = [
      { key: 'name', label: t('profile.fields.name'), weight: 15 },
      { key: 'email', label: t('profile.fields.email'), weight: 15 },
      { key: 'phone', label: t('profile.fields.phone'), weight: 15 },
      { key: 'location', label: t('profile.fields.location'), weight: 15 },
      { key: 'bio', label: t('profile.fields.bio'), weight: 20 },
      { key: 'avatar', label: t('profile.fields.photo'), weight: 20 },
    ];

    let score = 0;
    const missing: { label: string; key: string }[] = [];

    fields.forEach(field => {
      const value = editedUser[field.key as keyof User];
      if (value && String(value).trim().length > 0) {
        score += field.weight;
      } else {
        missing.push({ label: field.label, key: field.key });
      }
    });

    return { score, missing };
  }, [editedUser, t]);

  const isDirty = useMemo(() => {
    return (
      editedUser.name !== user.name ||
      editedUser.email !== user.email ||
      editedUser.phone !== user.phone ||
      editedUser.location !== user.location ||
      editedUser.bio !== user.bio ||
      editedUser.avatar !== user.avatar
    );
  }, [editedUser, user]);

  const isIncomplete = (key: string) => {
    const val = editedUser[key as keyof User];
    return !val || String(val).trim().length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!isDirty) return;
    setSaveStatus('saving');
    setTimeout(() => {
      onUpdate(editedUser);
      setIsEditing(false);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const handleAvatarClick = () => {
    if (isEditing) fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setEditedUser(prev => ({ ...prev, avatar: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Completeness Bar */}
      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="relative shrink-0">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" strokeDasharray={364.4} strokeDashoffset={364.4 - (364.4 * completeness.score) / 100} className="text-blue-600 transition-all duration-700 ease-in-out" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-slate-900">{completeness.score}%</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('profile.completeness')}</span>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="text-amber-500" size={20} />
              {t('nav.profile')} {completeness.score === 100 ? t('profile.status.complete') : t('profile.status.improve')}
            </h3>
            <p className="text-slate-500 font-bold text-sm mt-1">
              {completeness.score === 100 ? t('profile.status.great') : t('profile.status.reason')}
            </p>
          </div>
          {completeness.missing.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {completeness.missing.map(item => (
                <button key={item.key} onClick={() => setIsEditing(true)} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-[10px] font-black uppercase tracking-wider">
                  <AlertCircle size={12} /> + {t('profile.status.add')} {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600 relative" />
        <div className="px-10 pb-10">
          <div className="flex flex-col md:flex-row items-end -mt-16 gap-6 mb-8">
            <div className="relative group" onClick={handleAvatarClick}>
              <div className={`w-32 h-32 rounded-[2.5rem] border-8 border-white shadow-xl bg-slate-100 flex items-center justify-center text-4xl font-black text-slate-400 overflow-hidden ${isEditing ? 'cursor-pointer' : ''}`}>
                {editedUser.avatar ? <img src={editedUser.avatar} className="w-full h-full object-cover" alt="Avatar" /> : editedUser.name.charAt(0)}
                {isEditing && <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Camera className="text-white" size={32} /></div>}
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
            </div>
            <div className="flex-1 space-y-1 mb-2">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{user.name}</h2>
              <p className="text-blue-600 font-black flex items-center gap-2">
                <ShieldCheck size={18} /> {t(`roles.${user.role}`)} • {user.department ? t(`depts.${user.department}`) : 'MediFlow Member'}
              </p>
            </div>
            <div className="mb-2">
              {!isEditing ? (
                <button onClick={() => setIsEditing(true)} className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-black transition-colors">{t('profile.editing')}</button>
              ) : (
                <div className="flex gap-3">
                  <button onClick={() => { setIsEditing(false); setEditedUser({ ...user }); }} className="px-6 py-3 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-colors">{t('common.cancel')}</button>
                  <button 
                    onClick={handleSave} 
                    disabled={!isDirty || saveStatus === 'saving'}
                    className={`px-8 py-3 rounded-2xl font-black text-sm flex items-center gap-2 transition-all ${
                      !isDirty || saveStatus === 'saving' 
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                      : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-100'
                    }`}
                  >
                    <Save size={18} />
                    {saveStatus === 'saving' ? t('common.loading') : t('common.save')}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><Info size={14} />{t('patients.profile.demographics')}</h3>
              <div className="space-y-4">
                {[
                  { name: 'name', label: t('profile.fields.name'), icon: <UserIcon /> },
                  { name: 'email', label: t('profile.fields.email'), icon: <Mail /> },
                  { name: 'phone', label: t('profile.fields.phone'), icon: <Smartphone /> }
                ].map(field => (
                  <div key={field.name} className="space-y-1.5">
                    <label className={`text-xs font-black ml-1 ${isEditing && isIncomplete(field.name) ? 'text-red-500' : 'text-slate-500'}`}>{field.label}</label>
                    <div className="relative">
                      <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${isEditing && isIncomplete(field.name) ? 'text-red-400' : 'text-slate-400'}`}>{field.icon}</div>
                      <input name={field.name} disabled={!isEditing} value={(editedUser as any)[field.name] || ''} onChange={handleInputChange} className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-2xl font-bold text-slate-700 outline-none transition-all ${isEditing ? isIncomplete(field.name) ? 'border-red-200 bg-red-50/20' : 'border-slate-100 bg-slate-50 focus:border-blue-500 focus:bg-white' : 'border-transparent bg-slate-50'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2"><Briefcase size={14} />{t('patients.profile.logistics')}</h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-500 ml-1">{t('profile.fields.location')}</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input name="location" disabled={!isEditing} value={editedUser.location || ''} onChange={handleInputChange} className={`w-full pl-12 pr-4 py-3.5 border-2 rounded-2xl font-bold text-slate-700 outline-none transition-all ${isEditing ? 'border-slate-100 bg-slate-50 focus:border-blue-500 focus:bg-white' : 'border-transparent bg-slate-50'}`} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-500 ml-1">{t('profile.fields.bio')}</label>
                  <textarea name="bio" disabled={!isEditing} value={editedUser.bio || ''} onChange={handleInputChange} placeholder={t('profile.fields.bioPlaceholder')} className={`w-full p-5 border-2 rounded-2xl font-bold text-slate-700 outline-none h-32 resize-none transition-all ${isEditing ? 'border-slate-100 bg-slate-50 focus:border-blue-500 focus:bg-white' : 'border-transparent bg-slate-50'}`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
