
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  User, Patient, Appointment, Department, UserRole, MedicalRecord, ChatMessage, 
  Medication, LabReport, BillingRecord, Notification, 
  Medicine, Supplier, PharmacyBill, DispenseLog, RegistrationRequest, 
  DataAuditRecord, SystemLog, Bed, Token, Referral, HealthProfile, InsuranceClaim, RadiologyEntry, HealthPackage, LabTest, RadiologyScan, FamilyMember
} from '../types';
import { 
  BHOPAL_DOCTORS, MOCK_PATIENTS, MOCK_APPOINTMENTS, DEPARTMENTS as INITIAL_DEPARTMENTS, 
  MOCK_MEDICAL_RECORDS, MOCK_MEDS, MOCK_AUDIT_LOGS, MOCK_MEDICINES, MOCK_SUPPLIERS, MOCK_PHARMACY_BILLS,
  MOCK_BEDS, MOCK_TOKENS, MOCK_HEALTH_PACKAGES, MOCK_LAB_TESTS, MOCK_RADIOLOGY_SCANS,
  MOCK_PHARMACISTS, MOCK_LAB_TECHS, MOCK_RECEPTIONISTS, MOCK_FAMILY_MEMBERS, MOCK_LAB_REPORTS, MOCK_BILLING
} from '../constants';

interface DataContextType {
  users: User[];
  registrationRequests: RegistrationRequest[];
  doctors: User[];
  patients: Patient[];
  appointments: Appointment[];
  medicalRecords: MedicalRecord[];
  departments: Department[];
  messages: ChatMessage[];
  medications: Medication[];
  labReports: LabReport[];
  billingRecords: BillingRecord[];
  notifications: Notification[];
  auditLogs: DataAuditRecord[];
  logs: SystemLog[];
  medicines: Medicine[];
  suppliers: Supplier[];
  pharmacyBills: PharmacyBill[];
  dispenseLogs: DispenseLog[];
  beds: Bed[];
  tokens: Token[];
  referrals: Referral[];
  healthProfiles: Record<string, HealthProfile>;
  claims: InsuranceClaim[];
  radiologyEntries: RadiologyEntry[];
  healthPackages: HealthPackage[];
  labTests: LabTest[];
  radiologyScans: RadiologyScan[];
  familyMembers: FamilyMember[];
  syncStatus: { lastSync: string; errors: string[] };

  registerUser: (data: Partial<User>, role: UserRole) => any;
  approveRequest: (requestId: string) => void;
  rejectRequest: (requestId: string, reason: string) => void;
  updateUser: (user: Partial<User> & { id: string }) => void;
  updateDoctor: (doc: User) => void;
  addDoctor: (doc: User) => void;
  updatePatient: (pat: Patient) => void;
  addPatient: (pat: Patient) => void;
  updateMedicalRecord: (record: MedicalRecord) => void;
  addAppointment: (apt: Appointment) => void;
  updateAppointment: (apt: Appointment) => void;
  deleteAppointment: (id: string) => void;
  addMedication: (med: Medication) => void;
  updateMedication: (med: Medication) => void;
  deleteMedication: (id: string) => void;
  addLabReport: (report: LabReport) => void;
  updateLabReport: (report: LabReport) => void;
  deleteLabReport: (id: string) => void;
  addNotification: (notif: Notification) => void;
  addMessage: (msg: ChatMessage) => void;
  addLog: (action: string, user: string, role?: string, module?: string, type?: SystemLog['type'], oldValue?: string, newValue?: string, isCritical?: boolean) => void;
  clearLogs: () => void;
  forceSync: () => void;
  verifyResetUser: (id: string) => User | undefined;
  resetUserPassword: (id: string, pass: string) => void;
  
  addMedicine: (m: Medicine) => void;
  updateMedicine: (m: Medicine) => void;
  addSupplier: (s: Supplier) => void;
  updateSupplier: (s: Supplier) => void;
  addDispenseLog: (log: DispenseLog) => void;
  addPharmacyBill: (bill: PharmacyBill) => void;
  addBillingRecord: (bill: BillingRecord) => void;
  updateBillingRecord: (bill: BillingRecord) => void;

  updateBed: (bed: Bed) => void;
  updateToken: (tk: Token) => void;
  addToken: (tk: Token) => void;
  addReferral: (ref: Referral) => void;

  updateHealthProfile: (patientId: string, profile: HealthProfile) => void;
  addFamilyMember: (member: FamilyMember) => void;
  updateFamilyMember: (member: FamilyMember) => void;
  deleteFamilyMember: (id: string) => void;
  addRadiologyEntry: (entry: RadiologyEntry) => void;
  updateRadiologyEntry: (entry: RadiologyEntry) => void;
  addAuditLog: (log: Partial<DataAuditRecord>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize from Constants (Database Simulation)
  const [users, setUsers] = useState<User[]>(() => [
    ...BHOPAL_DOCTORS, ...MOCK_PHARMACISTS, ...MOCK_LAB_TECHS, ...MOCK_RECEPTIONISTS
  ]);
  const [registrationRequests, setRegistrationRequests] = useState<RegistrationRequest[]>([]);
  const [doctors, setDoctors] = useState<User[]>(BHOPAL_DOCTORS);
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(MOCK_MEDICAL_RECORDS);
  const [medications, setMedications] = useState<Medication[]>(MOCK_MEDS);
  const [labReports, setLabReports] = useState<LabReport[]>(MOCK_LAB_REPORTS);
  const [billingRecords, setBillingRecords] = useState<BillingRecord[]>(MOCK_BILLING);
  const [medicines, setMedicines] = useState<Medicine[]>(MOCK_MEDICINES);
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  const [pharmacyBills, setPharmacyBills] = useState<PharmacyBill[]>(MOCK_PHARMACY_BILLS);
  const [dispenseLogs, setDispenseLogs] = useState<DispenseLog[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [auditLogs, setAuditLogs] = useState<DataAuditRecord[]>(MOCK_AUDIT_LOGS);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [beds, setBeds] = useState<Bed[]>(MOCK_BEDS);
  const [tokens, setTokens] = useState<Token[]>(MOCK_TOKENS);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [healthProfiles, setHealthProfiles] = useState<Record<string, HealthProfile>>({});
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [radiologyEntries, setRadiologyEntries] = useState<RadiologyEntry[]>([]);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(MOCK_FAMILY_MEMBERS);
  
  const [healthPackages] = useState<HealthPackage[]>(MOCK_HEALTH_PACKAGES);
  const [labTests] = useState<LabTest[]>(MOCK_LAB_TESTS);
  const [radiologyScans] = useState<RadiologyScan[]>(MOCK_RADIOLOGY_SCANS);
  const [departments] = useState<Department[]>(INITIAL_DEPARTMENTS);
  
  const [syncStatus, setSyncStatus] = useState({ lastSync: new Date().toISOString(), errors: [] });

  const addLog = useCallback((action: string, user: string, role: string = 'Unknown', module: string = 'System', type: SystemLog['type'] = 'ACTIVITY', oldValue?: string, newValue?: string, isCritical: boolean = false) => {
    const now = new Date();
    const newLog: SystemLog = { 
      id: `L-${Date.now()}`, action, user: user || 'Anonymous', role: role || 'Public', module, type, oldValue, newValue, isCritical, timestamp: now.toLocaleString(), date: now.toISOString().split('T')[0], time: now.toLocaleTimeString()
    };
    setLogs(prev => [newLog, ...prev]);
  }, []);

  const forceSync = () => {
    setSyncStatus(prev => ({ ...prev, lastSync: new Date().toISOString() }));
    addLog('System-wide data synchronization forced.', 'Master Admin', 'ADMIN', 'Data Sync', 'SYSTEM');
  };

  const clearLogs = () => setLogs([]);

  const verifyResetUser = (id: string) => users.find(u => u.email === id || u.phone === id);

  const resetUserPassword = (id: string, pass: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, password: pass } : u));
    addLog(`Password override for ${id}`, 'System', 'SYSTEM', 'Auth', 'SECURITY', '********', 'RESET', true);
  };

  const addNotification = (notif: Notification) => setNotifications(prev => [notif, ...prev]);

  const registerUser = (userData: Partial<User>, role: UserRole) => {
    if (role === UserRole.PATIENT) {
      const newUser = { ...userData, id: `P-${Date.now()}`, role, createdAt: new Date().toISOString() } as User;
      setUsers(prev => [...prev, newUser]);
      setPatients(prev => [...prev, { id: newUser.id, name: newUser.name, age: newUser.age || 0, gender: newUser.gender || 'MALE', bloodGroup: newUser.bloodGroup || 'O+', phone: newUser.phone || '', address: newUser.address || '', lastVisit: 'New', status: 'OUTPATIENT' }]);
      addLog(`New Patient Registered: ${newUser.name}`, 'System', 'SYSTEM', 'Auth', 'ACTIVITY');
      return { success: true, message: 'AUTO_APPROVED' };
    }
    const req: RegistrationRequest = { id: `REQ-${Date.now()}`, userData, role, status: 'PENDING', requestDate: new Date().toLocaleDateString(), requestTime: new Date().toLocaleTimeString() };
    setRegistrationRequests(prev => [req, ...prev]);
    return { success: true, message: 'PENDING_APPROVAL', data: req };
  };

  const approveRequest = (id: string) => {
    const req = registrationRequests.find(r => r.id === id);
    if (!req) return;
    const newUser = { ...req.userData, id: `${req.role.slice(0, 2)}-${Date.now()}`, role: req.role, createdAt: new Date().toISOString() } as User;
    setUsers(prev => [...prev, newUser]);
    if (req.role === UserRole.DOCTOR) setDoctors(prev => [...prev, newUser]);
    setRegistrationRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'APPROVED' } : r));
    addLog(`Registration approved: ${newUser.name}`, 'Admin', 'ADMIN', 'Approvals', 'AUDIT');
  };

  const rejectRequest = (id: string, reason: string) => {
    setRegistrationRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'REJECTED', rejectionReason: reason } : r));
  };

  const updateUser = (u: Partial<User> & { id: string }) => setUsers(prev => prev.map(user => user.id === u.id ? { ...user, ...u } : user));
  const updateDoctor = (doc: User) => setDoctors(prev => prev.map(d => d.id === doc.id ? doc : d));
  const addDoctor = (doc: User) => setDoctors(prev => [...prev, doc]);
  const updatePatient = (pat: Patient) => setPatients(prev => prev.map(p => p.id === pat.id ? pat : p));
  const addPatient = (pat: Patient) => setPatients(prev => [...prev, pat]);
  const updateMedicalRecord = (record: MedicalRecord) => setMedicalRecords(prev => prev.map(r => r.id === record.id ? record : r));
  const addAppointment = (apt: Appointment) => setAppointments(prev => [apt, ...prev]);
  const updateAppointment = (apt: Appointment) => setAppointments(prev => prev.map(a => a.id === apt.id ? apt : a));
  const deleteAppointment = (id: string) => setAppointments(prev => prev.filter(a => a.id !== id));
  const addMedication = (med: Medication) => setMedications(prev => [med, ...prev]);
  const updateMedication = (med: Medication) => setMedications(prev => prev.map(m => m.id === med.id ? med : m));
  const deleteMedication = (id: string) => setMedications(prev => prev.filter(m => m.id !== id));
  const addLabReport = (report: LabReport) => setLabReports(prev => [report, ...prev]);
  const updateLabReport = (report: LabReport) => setLabReports(prev => prev.map(r => r.id === report.id ? report : r));
  const deleteLabReport = (id: string) => setLabReports(prev => prev.filter(r => r.id !== id));
  const addMessage = (msg: ChatMessage) => setMessages(prev => [...prev, msg]);
  const addMedicine = (m: Medicine) => setMedicines(prev => [...prev, m]);
  const updateMedicine = (m: Medicine) => setMedicines(prev => prev.map(item => item.id === m.id ? m : item));
  const addSupplier = (s: Supplier) => setSuppliers(prev => [...prev, s]);
  const updateSupplier = (s: Supplier) => setSuppliers(prev => prev.map(item => item.id === s.id ? s : item));
  const addDispenseLog = (log: DispenseLog) => setDispenseLogs(prev => [log, ...prev]);
  const addPharmacyBill = (bill: PharmacyBill) => setPharmacyBills(prev => [bill, ...prev]);
  const addBillingRecord = (bill: BillingRecord) => setBillingRecords(prev => [bill, ...prev]);
  const updateBillingRecord = (bill: BillingRecord) => setBillingRecords(prev => prev.map(b => b.id === bill.id ? bill : b));
  const updateBed = (bed: Bed) => setBeds(prev => prev.map(b => b.id === bed.id ? bed : b));
  const updateToken = (tk: Token) => setTokens(prev => prev.map(t => t.id === tk.id ? tk : t));
  const addToken = (tk: Token) => setTokens(prev => [...prev, tk]);
  const addReferral = (ref: Referral) => setReferrals(prev => [...prev, ref]);
  const updateHealthProfile = (pid: string, prof: HealthProfile) => setHealthProfiles(prev => ({ ...prev, [pid]: prof }));
  const addFamilyMember = (m: FamilyMember) => setFamilyMembers(prev => [m, ...prev]);
  const updateFamilyMember = (m: FamilyMember) => setFamilyMembers(prev => prev.map(f => f.id === m.id ? m : f));
  const deleteFamilyMember = (id: string) => setFamilyMembers(prev => prev.filter(f => f.id !== id));
  const addRadiologyEntry = (e: RadiologyEntry) => setRadiologyEntries(prev => [e, ...prev]);
  const updateRadiologyEntry = (e: RadiologyEntry) => setRadiologyEntries(prev => prev.map(r => r.id === e.id ? e : r));
  const addAuditLog = (log: Partial<DataAuditRecord>) => setAuditLogs(prev => [{ id: `AUD-${Date.now()}`, ...log } as DataAuditRecord, ...prev]);

  return (
    <DataContext.Provider value={{ 
      users, registrationRequests, doctors, patients, appointments, medicalRecords, 
      departments, messages, medications, labReports, billingRecords, 
      notifications, auditLogs, logs, medicines, suppliers, pharmacyBills, dispenseLogs,
      beds, tokens, referrals, healthProfiles, claims, radiologyEntries, healthPackages, labTests, radiologyScans, familyMembers, syncStatus,
      registerUser, approveRequest, rejectRequest, updateUser, updateDoctor, addDoctor, updatePatient, addPatient,
      updateMedicalRecord, addAppointment, updateAppointment, deleteAppointment, addMedication, 
      updateMedication, deleteMedication, addLabReport, updateLabReport, deleteLabReport, addNotification, addMessage, addLog, 
      clearLogs, forceSync, verifyResetUser, resetUserPassword, addMedicine, updateMedicine, addSupplier, updateSupplier, 
      addDispenseLog, addPharmacyBill, addBillingRecord, updateBillingRecord, updateBed, updateToken, addToken, addReferral,
      updateHealthProfile, addFamilyMember, updateFamilyMember, deleteFamilyMember, addRadiologyEntry, updateRadiologyEntry, addAuditLog
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};
