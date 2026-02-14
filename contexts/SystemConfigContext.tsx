
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SystemConfig, UserRole, ModuleDefinition, CMSContentItem, RoleConfig, User } from '../types';

interface SystemConfigContextType {
  config: SystemConfig;
  getResolvedConfig: (user: User) => SystemConfig;
  updateTheme: (updates: Partial<SystemConfig['theme']>) => void;
  upsertModule: (module: ModuleDefinition) => void;
  deleteModule: (id: string) => void;
  upsertCMS: (item: CMSContentItem) => void;
  deleteCMS: (id: string) => void;
  updateRoleConfig: (role: UserRole, updates: Partial<RoleConfig>) => void;
  updateUserOverride: (userId: string, disabledModules: string[]) => void;
  resetToDefault: () => void;
  importConfig: (json: string) => void;
  toggleMaintenance: (state: boolean) => void;
  setSystemLock: (state: boolean) => void;
  lastBroadcast: number;
}

const STORAGE_KEY = 'mf_system_config_v7_audit';

const DEFAULT_CMS: CMSContentItem[] = [
  { id: 'cms1', key: 'landing.hero.title', page: 'Landing', section: 'Hero', type: 'TITLE', en: 'Advanced Digital Healthcare', hi: 'उन्नत डिजिटल स्वास्थ्य सेवा', visible: true, priority: 1, lastUpdated: new Date().toISOString(), version: 1 },
  { id: 'cms2', key: 'landing.hero.desc', page: 'Landing', section: 'Hero', type: 'DESC', en: 'Complete digital healthcare ecosystem for patients and doctors.', hi: 'मरीजों और डॉक्टरों के लिए पूर्ण डिजिटल स्वास्थ्य प्रणाली।', visible: true, priority: 2, lastUpdated: new Date().toISOString(), version: 1 },
  { id: 'cms3', key: 'landing.emergency.phone', page: 'Landing', section: 'Emergency', type: 'TEXT', en: '+91 755 108 00', hi: '+91 755 108 00', visible: true, priority: 3, lastUpdated: new Date().toISOString(), version: 1 }
];

const INITIAL_MODULES: ModuleDefinition[] = [
  { id: 'dashboard', name: 'Dashboard', description: 'Real-time hospital statistics', type: 'PAGE', allowedRoles: [UserRole.ADMIN, UserRole.DOCTOR], enabled: true, icon: 'LayoutDashboard', order: 1, routePath: '/', visibility: 'SIDEBAR', permissions: ['VIEW'], labels: { hi: 'डैशबोर्ड', en: 'Dashboard' } },
  { id: 'records', name: 'Records', description: 'Medical record management', type: 'PAGE', allowedRoles: [UserRole.ADMIN, UserRole.DOCTOR], enabled: true, icon: 'FileText', order: 7, routePath: '/admin/records', visibility: 'SIDEBAR', permissions: ['VIEW', 'EDIT'], labels: { hi: 'रिकॉर्ड्स', en: 'Records' } },
  { id: 'sync', name: 'Data Sync', description: 'Real-time deploy and content management', type: 'PAGE', allowedRoles: [UserRole.ADMIN], enabled: true, icon: 'RefreshCcw', order: 14, routePath: '/admin/data-sync', visibility: 'SIDEBAR', permissions: ['VIEW', 'EDIT'], labels: { hi: 'डेटा और सिंक', en: 'Data Sync' } },
];

const DEFAULT_CONFIG: SystemConfig = {
  version: '7.1.0-AUDIT-CMS',
  lastUpdate: new Date().toISOString(),
  maintenanceMode: false,
  systemLock: false,
  theme: {
    primaryColor: '#2563eb',
    secondaryColor: '#4f46e5',
    backgroundColor: '#f8fafc',
    textColor: '#0f172a',
    buttonColor: '#2563eb',
    borderRadius: '1.5rem',
    fontSize: '16px',
    fontFamily: "'Inter', sans-serif",
    darkMode: false,
  },
  modules: INITIAL_MODULES,
  cms: DEFAULT_CMS,
  roleConfigs: {
    [UserRole.ADMIN]: { disabledModules: [], featureFlags: { powerUser: true }, permissions: ['VIEW', 'EDIT', 'APPROVE', 'DISABLE', 'TRANSFER', 'MEDICAL', 'REPORTS', 'BILLING', 'INVENTORY'] },
    [UserRole.DOCTOR]: { disabledModules: [], featureFlags: {}, permissions: ['VIEW', 'EDIT', 'MEDICAL'] },
    [UserRole.PATIENT]: { disabledModules: [], featureFlags: {}, permissions: ['VIEW'] },
    [UserRole.PHARMACIST]: { disabledModules: [], featureFlags: {}, permissions: ['VIEW', 'EDIT', 'INVENTORY'] },
    [UserRole.LAB_TECH]: { disabledModules: [], featureFlags: {}, permissions: ['VIEW', 'EDIT', 'REPORTS'] },
    [UserRole.RECEPTIONIST]: { disabledModules: [], featureFlags: {}, permissions: ['VIEW', 'EDIT', 'BILLING'] },
  },
  userOverrides: {},
  globalFeatures: {
    aiDiagnostics: true,
    chatEnabled: true,
    registrationEnabled: true,
  },
  automationTriggers: []
};

const SystemConfigContextValue = createContext<SystemConfigContextType | undefined>(undefined);

export const SystemConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SystemConfig>(() => safeParse(STORAGE_KEY, DEFAULT_CONFIG));
  const [lastBroadcast, setLastBroadcast] = useState(Date.now());

  function safeParse<T>(key: string, fallback: T): T {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch { return fallback; }
  }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    const root = document.documentElement;
    root.style.setProperty('--mf-primary', config.theme.primaryColor);
    root.style.setProperty('--mf-secondary', config.theme.secondaryColor);
    root.style.setProperty('--mf-bg', config.theme.backgroundColor);
    root.style.setProperty('--mf-text', config.theme.textColor);
    root.style.setProperty('--mf-btn-bg', config.theme.buttonColor);
    root.style.setProperty('--mf-radius', config.theme.borderRadius);
    root.style.setProperty('--mf-font-size', config.theme.fontSize);
  }, [config]);

  const deploy = (updates: Partial<SystemConfig>) => {
    setConfig(prev => ({ ...prev, ...updates, lastUpdate: new Date().toISOString() }));
    setLastBroadcast(Date.now());
  };

  const getResolvedConfig = useCallback((user: User): SystemConfig => {
    const rolePolicy = config.roleConfigs[user.role] || { disabledModules: [], featureFlags: {} };
    const userPolicy = config.userOverrides[user.id] || { disabledModules: [] };
    const unionDisabled = new Set([...(rolePolicy.disabledModules || []), ...(userPolicy.disabledModules || [])]);
    return {
      ...config,
      modules: config.modules.map(m => ({ ...m, enabled: m.enabled && !unionDisabled.has(m.id) }))
    };
  }, [config]);

  const updateTheme = (updates: Partial<SystemConfig['theme']>) => deploy({ theme: { ...config.theme, ...updates } });
  const upsertModule = (m: ModuleDefinition) => deploy({ modules: config.modules.some(x => x.id === m.id) ? config.modules.map(x => x.id === m.id ? m : x) : [...config.modules, m] });
  const deleteModule = (id: string) => deploy({ modules: config.modules.filter(m => m.id !== id) });
  
  const upsertCMS = (item: CMSContentItem) => {
    deploy({ 
      cms: config.cms.some(x => x.key === item.key) 
        ? config.cms.map(x => x.key === item.key ? { ...item, lastUpdated: new Date().toISOString(), version: (x.version || 1) + 1 } : x) 
        : [...config.cms, { ...item, id: `cms-${Date.now()}`, lastUpdated: new Date().toISOString(), version: 1 }] 
    });
  };
  
  const deleteCMS = (id: string) => deploy({ cms: config.cms.filter(c => c.id !== id) });
  const updateRoleConfig = (role: UserRole, updates: Partial<RoleConfig>) => deploy({ roleConfigs: { ...config.roleConfigs, [role]: { ...config.roleConfigs[role], ...updates } } });
  const updateUserOverride = (userId: string, disabledModules: string[]) => deploy({ userOverrides: { ...config.userOverrides, [userId]: { disabledModules } } });
  const resetToDefault = () => deploy(DEFAULT_CONFIG);
  const importConfig = (json: string) => { try { const p = JSON.parse(json); if(p.version) deploy(p); } catch {} };
  
  const toggleMaintenance = (state: boolean) => deploy({ maintenanceMode: state });
  const setSystemLock = (state: boolean) => deploy({ systemLock: state });

  return (
    <SystemConfigContextValue.Provider value={{ 
      config, getResolvedConfig, updateTheme, upsertModule, deleteModule, 
      upsertCMS, deleteCMS, updateRoleConfig, updateUserOverride, 
      resetToDefault, importConfig, toggleMaintenance, setSystemLock, lastBroadcast 
    }}>
      {children}
    </SystemConfigContextValue.Provider>
  );
};

export const useSystemConfig = () => {
  const ctx = useContext(SystemConfigContextValue);
  if (!ctx) throw new Error("useSystemConfig must be used within SystemConfigProvider");
  return ctx;
};
