
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'hi' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => any;
}

const translations: Record<Language, Record<string, any>> = {
  hi: {
    common: {
      search: "खोजें...",
      cancel: "रद्द करें",
      save: "सहेजें",
      delete: "हटाएं",
      edit: "संपादित करें",
      update: "अपडेट करें",
      add: "जोड़ें",
      loading: "लोड हो रहा है...",
      hospitalName: "MediFlow डिजिटल हॉस्पिटल",
      confirm: "पुष्टि करें",
      close: "बंद करें",
      back: "वापस जाएं",
      next: "अगला",
      finish: "समाप्त",
      years: "वर्ष",
      status: "स्थिति",
      date: "तारीख",
      time: "समय",
      noData: "कोई डेटा उपलब्ध नहीं है",
      details: "विवरण",
      contact: "संपर्क",
      bloodGroup: "रक्त समूह",
      actions: "कार्रवाई",
      today: "आज"
    },
    landing: {
      nav: {
        login: "लॉगिन",
        emergency: "इमरजेंसी"
      },
      hero: {
        tagline: "नेक्स्ट-जेन हेल्थकेयर",
        title: "उन्नत डिजिटल स्वास्थ्य सेवा",
        subtitle: "स्मार्ट अस्पताल प्रबंधन प्लेटफ़ॉर्म",
        desc: "मरीजों और डॉक्टरों के लिए पूर्ण डिजिटल स्वास्थ्य प्रणाली",
        bookBtn: "अपॉइंटमेंट बुक करें",
        findBtn: "डॉक्टर खोजें"
      },
      services: {
        title: "हमारी विशिष्ट सेवाएं",
        subtitle: "आपकी उंगलियों पर विश्व स्तरीय चिकित्सा सुविधाएं",
        viewDetails: "पूरी जानकारी देखें",
        checkup: "हेल्थ चेकअप",
        pathology: "पैथोलॉजी सेवाएं",
        radiology: "रेडियोलॉजी इमेजिंग",
        icu: "आईसीयू और इमरजेंसी",
        nursing: "नर्सिंग केयर",
        maternal: "मातृ एवं शिशु देखभाल"
      },
      about: {
        tagline: "हमारे बारे में",
        title: "स्वास्थ्य सेवा का भविष्य",
        desc: "MediFlow एक आधुनिक अस्पताल प्रबंधन प्रणाली है जो चिकित्सा सेवाओं को सरल और डिजिटल बनाती है।",
        points: [
          "24/7 आपातकालीन सेवा",
          "अनुभवी विशेषज्ञ डॉक्टर",
          "डिजिटल हेल्थ रिकॉर्ड",
          "ऑनलाइन अपॉइंटमेंट बुकिंग"
        ]
      },
      doctors: {
        title: "विशेषज्ञ डॉक्टर",
        subtitle: "भोपाल और इंदौर के बेहतरीन विशेषज्ञों से जुड़े",
        experience: "का अनुभव",
        bookSlot: "स्लॉट बुक करें",
        allStaff: "सभी डॉक्टर देखें"
      },
      emergency: {
        title: "24x7 आपातकालीन सहायता",
        subtitle: "त्वरित एम्बुलेंस • पुलिस • तत्काल ट्रॉमा केयर",
        btn: "अभी कॉल करें: 108"
      },
      contact: {
        title: "हमसे संपर्क करें",
        subtitle: "हम आपकी सहायता के लिए यहां हैं",
        sendMsg: "संदेश भेजें",
        btn: "संदेश भेजें",
        address: "अरेरा कॉलोनी, मुख्य शाखा, भोपाल, म.प्र. 462001",
        phone: "+91 755 108 00",
        email: "desk@mediflow.in"
      },
      footer: {
        desc: "MediFlow एक संपूर्ण डिजिटल स्वास्थ्य प्रबंधन प्रणाली है जो चिकित्सा सेवाओं को आधुनिक और सुलभ बनाती है।",
        emergencyHub: "इमरजेंसी हब",
        callAmbulance: "एम्बुलेंस बुलाएं",
        services: "सेवाएं",
        quickLinks: "त्वरित लिंक",
        privacy: "गोपनीयता प्रोटोकॉल",
        terms: "उपयोग की शर्तें",
        clinicalPolicy: "क्लिनिकल डेटा नीति"
      }
    },
    auth: {
      loginTitle: "सुरक्षित लॉगिन",
      registerTitle: "नया पंजीकरण",
      guestBtn: "अतिथि उपयोगकर्ता (Guest User)",
      guestTitle: "अतिथि लॉगिन विवरण",
      forgotTitle: "पासवर्ड भूल गए?",
      resetTitle: "पासवर्ड रीसेट",
      roleLabel: "अपना रोल चुनें",
      emailMobile: "ईमेल या मोबाइल नंबर",
      password: "पासवर्ड",
      confirmPass: "पासवर्ड की पुष्टि करें",
      loginBtn: "साइन इन करें",
      registerBtn: "रजिस्टर करें",
      forgotBtn: "पासवर्ड भूल गए?",
      backToLogin: "वापस लॉगिन पर जाएं",
      invalidError: "कृपया सही ईमेल / मोबाइल / पासवर्ड दर्ज करें",
      roleError: "गलत रोल चुना गया है, कृपया सही रोल चुनें",
      emptyError: "सभी आवश्यक जानकारी भरें",
      pendingMsg: "आपका अनुरोध मैनेजमेंट को भेज दिया गया है। स्वीकृति के बाद आपको सूचित किया जाएगा, कृपया स्वीकृति की प्रतीक्षा करें।",
      duplicateError: "आपका अनुरोध पहले से लंबित है। कृपया प्रतीक्षा करें।",
      resetSuccess: "पासवर्ड सफलतापूर्वक रीसेट हो गया है। कृपया लॉगिन करें।",
      fullName: "पूरा नाम",
      age: "आयु",
      gender: "लिंग",
      bloodGroup: "रक्त समूह",
      address: "पता",
      specialization: "विशेषज्ञता",
      experience: "अनुभव (वर्ष)",
      qualification: "योग्यता",
      license: "लाइसेंस नंबर",
      deskId: "डेस्क आईडी",
      shiftTime: "शिफ्ट का समय",
      securityQ: "सुरक्षा प्रश्न",
      answer: "उत्तर",
      selectQ: "प्रश्न चुनें"
    },
    depts: {
      GENERAL_PHYSICIAN: "सामान्य चिकित्सक",
      CARDIOLOGIST: "हृदय रोग विशेषज्ञ",
      DERMATOLOGIST: "त्वचा रोग विशेषज्ञ",
      ORTHOPEDIC: "हड्डी रोग विशेषज्ञ",
      GYNECOLOGIST: "स्त्री रोग विशेषज्ञ",
      DENTIST: "दंत चिकित्सक",
      PEDIATRICS: "बाल रोग विशेषज्ञ",
      NEUROLOGIST: "न्यूरोलॉजिस्ट"
    },
    roles: {
      ADMIN: "प्रशासक",
      DOCTOR: "डॉक्टर",
      PATIENT: "मरीज",
      PHARMACIST: "फार्मासिस्ट",
      LAB_TECH: "लैब तकनीशियन",
      RECEPTIONIST: "रिसेप्शनिस्ट"
    },
    questions: [
      "माता का नाम (Mother's maiden name)",
      "पहले स्कूल का नाम (First school name)",
      "जन्म का शहर (Birth city)",
      "पसंदीदा शिक्षक (Favourite teacher)",
      "पहले पालतू जानवर का नाम (First pet name)"
    ],
    policies: {
      privacy: {
        title: "गोपनीयता प्रोटोकॉल",
        content: "MediFlow आपकी गोपनीयता को सर्वोच्च प्राथमिकता देता है। आपका डेटा एंड-टू-एंड एन्क्रिप्टेड है और केवल अधिकृत चिकित्सा कर्मियों द्वारा ही एक्सेस किया जा सकता है।"
      },
      clinical: {
        title: "क्लिनिकल डेटा नीति",
        content: "सभी क्लिनिकल डेटा HIPAA और राष्ट्रीय स्वास्थ्य मानकों के अनुसार संग्रहीत किए जाते हैं। हम आपकी सहमति के बिना डेटा साझा नहीं करते हैं।"
      },
      terms: {
        title: "उपयोग की शर्तें",
        content: "इस प्रणाली का उपयोग करके, आप हमारी सेवा की शर्तों से सहमत होते हैं। आपातकालीन स्थितियों में सीधे 108 पर कॉल करें।"
      }
    }
  },
  en: {
    common: {
      search: "Search...",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      update: "Update",
      add: "Add",
      loading: "Loading...",
      hospitalName: "MediFlow Digital Hospital",
      confirm: "Confirm",
      close: "Close",
      back: "Back",
      next: "Next",
      finish: "Finish",
      years: "Years",
      status: "Status",
      date: "Date",
      time: "Time",
      noData: "No data available",
      details: "Details",
      contact: "Contact",
      bloodGroup: "Blood Group",
      actions: "Actions",
      today: "Today"
    },
    landing: {
      nav: {
        login: "Login",
        emergency: "Emergency"
      },
      hero: {
        tagline: "Next-Gen Healthcare",
        title: "Advanced Digital Healthcare",
        subtitle: "Smart Hospital Management Platform",
        desc: "Complete digital healthcare ecosystem for patients and doctors",
        bookBtn: "Book Appointment",
        findBtn: "Find Doctor"
      },
      services: {
        title: "Our Specialized Services",
        subtitle: "World-class medical facilities at your fingertips",
        viewDetails: "View Details",
        checkup: "Health Checkup",
        pathology: "Diagnostic Pathology",
        radiology: "Advanced Radiology",
        icu: "ICU & Emergency",
        nursing: "Nursing Care",
        maternal: "Mother & Child Care"
      },
      about: {
        tagline: "About Us",
        title: "The Future of Healthcare",
        desc: "MediFlow is a state-of-the-art Hospital Management System designed to simplify and digitize medical services for a better patient experience.",
        points: [
          "24/7 Emergency Support",
          "Experienced Specialist Doctors",
          "Digital Health Records",
          "Online Appointment Booking"
        ]
      },
      doctors: {
        title: "Expert Doctors",
        subtitle: "Connected with the best specialists from Bhopal and Indore",
        experience: "Experience",
        bookSlot: "Book Slot",
        allStaff: "View All Doctors"
      },
      emergency: {
        title: "24x7 Emergency Support",
        subtitle: "Instant Ambulance • Police • Immediate Trauma Care",
        btn: "Call Now: 108"
      },
      contact: {
        title: "Contact Us",
        subtitle: "We are here to help you",
        sendMsg: "Send Message",
        btn: "Send Message",
        address: "Arera Colony, Main Branch, Bhopal, MP 462001",
        phone: "+91 755 108 00",
        email: "desk@mediflow.in"
      },
      footer: {
        desc: "MediFlow is a complete digital health management system making medical services modern and accessible.",
        emergencyHub: "Emergency Hub",
        callAmbulance: "Call Ambulance",
        services: "Services",
        quickLinks: "Quick Links",
        privacy: "Privacy Protocol",
        terms: "Terms of Node Use",
        clinicalPolicy: "Clinical Data Policy"
      }
    },
    auth: {
      loginTitle: "Secure Login",
      registerTitle: "New Registration",
      guestBtn: "Guest User",
      guestTitle: "Guest Login Details",
      forgotTitle: "Forgot Password?",
      resetTitle: "Reset Password",
      roleLabel: "Select Role",
      emailMobile: "Email or Mobile Number",
      password: "Password",
      confirmPass: "Confirm Password",
      loginBtn: "Sign In",
      registerBtn: "Register",
      forgotBtn: "Forgot Password?",
      backToLogin: "Back to Login",
      invalidError: "Please enter correct Email / Mobile / Password",
      roleError: "Wrong role selected. Please choose the correct role",
      emptyError: "Fill all required fields",
      pendingMsg: "Your request has been sent to management. You will be notified after approval.",
      duplicateError: "Your request is already pending. Please wait.",
      resetSuccess: "Password reset successful. Please login.",
      fullName: "Full Name",
      age: "Age",
      gender: "Gender",
      bloodGroup: "Blood Group",
      address: "Address",
      specialization: "Specialization",
      experience: "Experience (Years)",
      qualification: "Qualification",
      license: "License Number",
      deskId: "Desk ID",
      shiftTime: "Shift Time",
      securityQ: "Security Question",
      answer: "Answer",
      selectQ: "Select Question"
    },
    depts: {
      GENERAL_PHYSICIAN: "General Physician",
      CARDIOLOGIST: "Cardiologist",
      DERMATOLOGIST: "Dermatologist",
      ORTHOPEDIC: "Orthopedic",
      GYNECOLOGIST: "Gynecologist",
      DENTIST: "Dentist",
      PEDIATRICS: "Pediatrics",
      NEUROLOGIST: "Neurologist"
    },
    roles: {
      ADMIN: "Administrator",
      DOCTOR: "Doctor",
      PATIENT: "Patient",
      PHARMACIST: "Pharmacist",
      LAB_TECH: "Lab Technician",
      RECEPTIONIST: "Receptionist"
    },
    questions: [
      "Mother's maiden name",
      "First school name",
      "Birth city",
      "Favourite teacher",
      "First pet name"
    ],
    policies: {
      privacy: {
        title: "Privacy Protocol",
        content: "MediFlow prioritizes your privacy above all. Your data is end-to-end encrypted and accessible only by authorized medical personnel."
      },
      clinical: {
        title: "Clinical Data Policy",
        content: "All clinical data is stored according to HIPAA and national health standards. We do not share data without your explicit consent."
      },
      terms: {
        title: "Terms of Node Use",
        content: "By using this system, you agree to our terms of service. In emergency situations, call 108 directly."
      }
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('mediflow_lang');
    return (saved === 'en' || saved === 'hi') ? (saved as Language) : 'en';
  });

  useEffect(() => {
    localStorage.setItem('mediflow_lang', lang);
  }, [lang]);

  const t = (path: string): any => {
    const keys = path.split('.');
    let current: any = translations[lang];
    for (const key of keys) {
      if (!current || current[key] === undefined) {
        let fallback: any = translations['en'];
        let foundFallback = true;
        for (const fkey of keys) {
          if (!fallback || fallback[fkey] === undefined) {
            foundFallback = false;
            break;
          }
          fallback = fallback[fkey];
        }
        if (foundFallback) return fallback;
        return keys[keys.length - 1];
      }
      current = current[key];
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
