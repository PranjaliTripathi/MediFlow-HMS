
import React, { useState } from 'react';
import { Sparkles, Send, BrainCircuit, ShieldCheck, Stethoscope } from 'lucide-react';
import { getDiagnosticHelp } from '../services/gemini';
import { useLanguage } from '../contexts/LanguageContext';

const AIAssistant: React.FC = () => {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    const analysis = await getDiagnosticHelp(input);
    setResult(analysis);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <BrainCircuit className="text-white" size={32} />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">{t('aiAssistant.title')}</h2>
          </div>
          <p className="text-blue-100 opacity-90">{t('aiAssistant.tagline')}</p>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <ShieldCheck className="text-blue-600 shrink-0 mt-1" size={20} />
              <p className="text-xs text-blue-800 leading-relaxed font-bold">{t('aiAssistant.card1')}</p>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-2xl border border-purple-100">
              <Stethoscope className="text-purple-600 shrink-0 mt-1" size={20} />
              <p className="text-xs text-purple-800 leading-relaxed font-bold">{t('aiAssistant.card2')}</p>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <Sparkles className="text-emerald-600 shrink-0 mt-1" size={20} />
              <p className="text-xs text-emerald-800 leading-relaxed font-bold">{t('aiAssistant.card3')}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-black text-slate-700 ml-1">{t('aiAssistant.label')}</label>
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('aiAssistant.placeholder')}
                className="w-full h-40 p-6 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none text-slate-800 leading-relaxed font-bold"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className={`absolute bottom-4 right-4 flex items-center space-x-2 px-6 py-3 rounded-xl font-black shadow-lg transition-all ${
                  loading || !input.trim() 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>{t('aiAssistant.analyzing')}</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>{t('aiAssistant.btn')}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {result && (
            <div className="animate-in slide-in-from-top-4 fade-in duration-500">
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-inner">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center">
                    <Sparkles className="text-blue-600 mr-2" size={20} />
                    {t('aiAssistant.report')}
                  </h3>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('aiAssistant.confidential')}</span>
                </div>
                <div className="prose prose-slate max-w-none">
                  <div className="whitespace-pre-wrap text-slate-700 leading-relaxed font-black">
                    {result}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 text-center px-4">
        <p className="text-xs text-slate-400 font-bold">
          {t('aiAssistant.disclaimer')}
        </p>
      </div>
    </div>
  );
};

export default AIAssistant;
