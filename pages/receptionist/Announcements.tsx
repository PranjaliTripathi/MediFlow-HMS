
import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Speaker, Plus, Trash2, Edit3, Clock, AlertCircle, Info, Megaphone, Calendar, ShieldAlert } from 'lucide-react';

const Announcements: React.FC = () => {
  const { lang, t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isHindi = lang === 'hi';

  const [notices, setNotices] = useState([
    { id: 1, title: 'Blood Donation Camp', titleHi: 'रक्तदान शिविर', content: 'Scheduled for next Sunday at Main Hall.', contentHi: 'अगले रविवार को मुख्य हॉल में निर्धारित।', type: 'GENERAL', date: '2024-05-28' },
    { id: 2, title: 'Maintenance Notice', titleHi: 'रखरखाव सूचना', content: 'MRI Room #2 offline for calibration.', contentHi: 'MRI रूम #2 कैलिब्रेशन के लिए बंद है।', type: 'URGENT', date: '2024-05-25' },
    { id: 3, title: 'New Specialist Joined', titleHi: 'नए विशेषज्ञ जुड़े', content: 'Welcoming Dr. Anjali Verma (Cardiology).', contentHi: 'डॉ. अंजलि वर्मा (कार्डियोलॉजी) का स्वागत है।', type: 'INFO', date: '2024-05-24' },
  ]);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newNotice = {
      id: Date.now(),
      title: fd.get('title') as string,
      titleHi: fd.get('titleHi') as string,
      content: fd.get('content') as string,
      contentHi: fd.get('contentHi') as string,
      type: fd.get('type') as any,
      date: new Date().toISOString().split('T')[0]
    };
    setNotices([newNotice, ...notices]);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t('reception.nav.notice')}</h1>
          <p className="text-slate-500 font-bold">{isHindi ? 'अस्पताल घोषणाएँ और सूचना बोर्ड' : 'Hospital announcements and broadcast node management'}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-black transition-all">
          <Plus size={20} /> {isHindi ? 'नई घोषणा' : 'Post Broadcast'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {notices.map(notice => (
          <div key={notice.id} className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between">
             <div className="space-y-6">
                <div className="flex justify-between items-start">
                   <div className={`p-4 rounded-2xl shadow-sm ${
                      notice.type === 'URGENT' ? 'bg-red-50 text-red-600' :
                      notice.type === 'INFO' ? 'bg-blue-50 text-blue-600' :
                      'bg-emerald-50 text-emerald-600'
                   }`}><Megaphone size={24}/></div>
                   <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border-2 ${
                      notice.type === 'URGENT' ? 'bg-red-50 text-red-600 border-red-100 animate-pulse' :
                      notice.type === 'INFO' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-emerald-50 text-emerald-600 border-emerald-100'
                   }`}>{notice.type}</span>
                </div>
                <div>
                   <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{isHindi ? notice.titleHi : notice.title}</h3>
                   <p className="text-xs font-bold text-slate-400 mt-2 flex items-center gap-1 uppercase tracking-widest"><Calendar size={12}/> {notice.date}</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                   <p className="text-sm font-bold text-slate-600 leading-relaxed italic">{isHindi ? notice.contentHi : notice.content}</p>
                </div>
             </div>
             <div className="mt-8 flex gap-2">
                <button className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all hover:bg-slate-200">Archive</button>
                <button onClick={() => setNotices(notices.filter(n => n.id !== notice.id))} className="p-3 text-slate-300 hover:text-red-500 rounded-xl transition-all"><Trash2 size={18}/></button>
             </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <form onSubmit={handleAdd} className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-12 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 space-y-8">
             <h2 className="text-3xl font-black text-slate-900 tracking-tight">New Broadcast Node</h2>
             <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Title (English)</label>
                      <input name="title" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Title (Hindi)</label>
                      <input name="titleHi" required className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Content Buffer (EN)</label>
                   <textarea name="content" required className="w-full p-5 bg-slate-50 rounded-[2rem] font-bold outline-none h-24 resize-none shadow-inner" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Content Buffer (HI)</label>
                   <textarea name="contentHi" required className="w-full p-5 bg-slate-50 rounded-[2rem] font-bold outline-none h-24 resize-none shadow-inner" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Broadcast Type</label>
                   <select name="type" className="w-full p-4 bg-slate-50 rounded-2xl font-bold outline-none shadow-inner cursor-pointer appearance-none">
                      <option value="GENERAL">General Notice</option>
                      <option value="URGENT">Urgent Alert</option>
                      <option value="INFO">Informational</option>
                   </select>
                </div>
             </div>
             <button type="submit" className="w-full py-6 bg-slate-900 text-white rounded-3xl font-black text-xl shadow-xl flex items-center justify-center gap-3 group active:scale-95">Deploy Notice <Speaker size={24}/></button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Announcements;
