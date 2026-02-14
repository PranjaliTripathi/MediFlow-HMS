
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Stethoscope, 
  Download, 
  Share2, 
  ChevronLeft, 
  Home,
  BellRing,
  MapPin,
  IdCard,
  User as UserIcon
} from 'lucide-react';

const AppointmentConfirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, doctor, patientName } = location.state || {};

  // Handle case where direct navigation occurs without state
  if (!booking || !doctor) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">कोई डेटा नहीं मिला</h2>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold"
        >
          होम पर जाएं
        </button>
      </div>
    );
  }

  const receiptId = `BK-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="max-w-4xl mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-colors"
        >
          <ChevronLeft size={20} />
          वापस जाएं
        </button>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full border border-emerald-100">
          <CheckCircle2 size={18} />
          <span className="text-sm font-black uppercase tracking-wider">बुकिंग सफल</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Success Header & Receipt */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-50 border border-slate-100 overflow-hidden">
            <div className="bg-blue-600 p-12 text-white text-center space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full -ml-32 -mb-32 blur-3xl" />
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl rotate-3">
                  <CheckCircle2 size={48} />
                </div>
                <h1 className="text-4xl font-black mb-2">अपॉइंटमेंट कन्फर्म है!</h1>
                <p className="text-blue-100 text-lg font-medium">आपका स्लॉट सुरक्षित कर लिया गया है।</p>
              </div>
            </div>

            <div className="p-10 space-y-10">
              {/* Receipt Body */}
              <div className="space-y-8">
                <div className="flex justify-between items-start border-b border-slate-100 pb-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">मरीज का नाम</p>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500">
                        {patientName.charAt(0)}
                      </div>
                      <h3 className="text-2xl font-black text-slate-900">{patientName}</h3>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">रसीद संख्या</p>
                    <p className="text-lg font-black text-blue-600 font-mono">{receiptId}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                        <Calendar size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.15em] mb-1">तारीख</p>
                        <p className="text-lg font-black text-slate-900">{booking.date}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0">
                        <Clock size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.15em] mb-1">समय</p>
                        <p className="text-lg font-black text-slate-900">{booking.time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                        <Stethoscope size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.15em] mb-1">विशेषज्ञ डॉक्टर</p>
                        <p className="text-lg font-black text-slate-900">{doctor.name}</p>
                        <p className="text-sm text-slate-500 font-bold">{doctor.department}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shrink-0">
                        <IdCard size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.15em] mb-1">परामर्श का प्रकार</p>
                        <p className="text-lg font-black text-slate-900">{booking.type}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-start gap-4">
                  <div className="p-2 bg-white rounded-xl text-blue-600 border border-slate-100">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.15em] mb-1">स्थान</p>
                    <p className="text-sm font-bold text-slate-700 leading-relaxed">
                      MediFlow मुख्य शाखा, {doctor.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
                <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 transition-all">
                  <Download size={18} />
                  रसीद डाउनलोड करें
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-50 transition-all">
                  <Share2 size={18} />
                  विवरण शेयर करें
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Next Steps & Tips */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <BellRing size={20} className="text-blue-600" />
              अगले कदम
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-black text-xs">1</div>
                <p className="text-sm text-slate-600 font-bold leading-relaxed">समय से 10 मिनट पहले अस्पताल पहुँचें।</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-black text-xs">2</div>
                <p className="text-sm text-slate-600 font-bold leading-relaxed">अपना पहचान पत्र और पिछले मेडिकल रिकॉर्ड साथ लाएं।</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-black text-xs">3</div>
                <p className="text-sm text-slate-600 font-bold leading-relaxed">रजिस्ट्रेशन काउंटर पर रसीद दिखाएं।</p>
              </div>
            </div>
            
            <button className="w-full py-4 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-sm hover:bg-indigo-100 transition-all">
              कैलेंडर में जोड़ें
            </button>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <Home size={20} />
              </div>
              <h3 className="text-lg font-black">कहाँ जाना चाहते हैं?</h3>
            </div>
            <div className="grid grid-cols-1 gap-3">
              <button 
                onClick={() => navigate('/')}
                className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-black text-sm text-left px-6 border border-white/10 transition-all flex items-center justify-between group"
              >
                <span>डैशबोर्ड पर जाएं</span>
                <ChevronLeft size={18} className="rotate-180 opacity-0 group-hover:opacity-100 transition-all" />
              </button>
              <button 
                onClick={() => navigate('/patient-portal')}
                className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-black text-sm text-left px-6 border border-white/10 transition-all flex items-center justify-between group"
              >
                <span>पेशेंट पोर्टल देखें</span>
                <ChevronLeft size={18} className="rotate-180 opacity-0 group-hover:opacity-100 transition-all" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentConfirmation;
