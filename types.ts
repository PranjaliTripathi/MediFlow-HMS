
export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT',
  PHARMACIST = 'PHARMACIST',
  LAB_TECH = 'LAB_TECH',
  RECEPTIONIST = 'RECEPTIONIST'
}

export type Department = 
  | 'GENERAL_PHYSICIAN'
  | 'CARDIOLOGIST'
  | 'DERMATOLOGIST'
  | 'ORTHOPEDIC'
  | 'GYNECOLOGIST'
  | 'DENTIST'
  | 'PEDIATRICS'
  | 'NEUROLOGIST';

export interface SecurityQuestion {
  id: string;
  question: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  age?: number;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  department?: Department;
  specialization?: string;
  experience?: string;
  qualifications?: string[];
  location?: string;
  address?: string;
  bloodGroup?: string;
  emergencyContact?: string;
  licenseNumber?: string;
  deskId?: string;
  shiftTime?: string;
  labType?: string;
  securityQuestions?: { questionId: string; answer: string }[];
  status?: 'AVAILABLE' | 'BUSY' | 'OFFLINE';
  lastLogin?: string;
  createdAt?: string;
  disabledInfo?: DisabledInfo;
  city?: string;
  availability?: string;
  bio?: string;
  consultationFee?: number;
  scheduleControls?: any;
}

export interface RegistrationRequest {
  id: string;
  userData: Partial<User>;
  role: UserRole;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestDate: string;
  requestTime: string;
  rejectionReason?: string;
}

export interface DisabledInfo {
  disabledBy: string;
  date: string;
  time: string;
  reason: string;
  active: boolean;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  bloodGroup: string;
  phone: string;
  email?: string;
  address: string;
  lastVisit: string;
  emergencyContact?: string;
  aadhaar?: string;
  status: 'INPATIENT' | 'OUTPATIENT' | 'CRITICAL';
  disabledInfo?: DisabledInfo;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  doctorName: string;
  diagnosis: string;
  treatment: string;
  medicines?: string;
  duration?: string;
  hospital?: string;
  notes?: string;
  attachments?: string[];
  disabledInfo?: DisabledInfo;
}

export interface Medicine {
  id: string;
  name: string;
  batchNo: string;
  expiryDate: string;
  quantity: number;
  mrp: number;
  purchasePrice: number;
  manufacturer: string;
  rackLocation: string;
  lowStockLevel: number;
  supplierId?: string;
  disabledInfo?: DisabledInfo;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  gstin: string;
  address: string;
  medicineSupplied?: string[];
  purchaseHistory?: { date: string; amount: number; invoiceId: string }[];
  paymentStatus?: 'CLEARED' | 'PENDING' | 'OVERDUE';
  disabledInfo?: DisabledInfo;
}

export interface DispenseLog {
  id: string;
  patientId: string;
  patientName: string;
  medicineId: string;
  medicineName: string;
  qty: number;
  timestamp: string;
  pharmacistName: string;
}

export interface PharmacyBill {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  items: Array<{ medicineId: string; name: string; qty: number; price: number }>;
  subTotal: number;
  gst: number;
  total: number;
  status: 'PAID' | 'PENDING' | 'REFUNDED';
  paymentMode: string;
}

export interface LabReport {
  id: string;
  patientId: string;
  patientName?: string;
  name: string;
  type: string;
  date: string;
  status: 'PENDING' | 'ACCEPTED' | 'PROCESSING' | 'READY' | 'COMPLETED' | 'VERIFIED' | 'REJECTED';
  priority: 'NORMAL' | 'URGENT' | 'CRITICAL' | 'STAT';
  result?: string;
  isAbnormal?: boolean;
  isCritical?: boolean;
  verifiedBy?: string;
  disabledInfo?: DisabledInfo;
  doctorName?: string;
  technicianRemarks?: string;
  doctorComments?: string;
  labName?: string;
  normalRange?: string;
  reportAvailable?: string;
}

export interface BillingRecord {
  id: string;
  patientId: string;
  date: string;
  amount: number;
  status: 'PAID' | 'PENDING' | 'OVERDUE' | 'REFUNDED';
  description: string;
  paymentMode?: string;
  gst?: number;
  disabledInfo?: DisabledInfo;
}

export interface Medication {
  id: string;
  patientId: string;
  name: string;
  dosage: string;
  frequency?: string;
  timing: string[];
  status: 'ACTIVE' | 'COMPLETED' | 'STOPPED' | 'Ongoing' | 'ISSUED' | 'PARTIAL';
  prescribedBy: string;
  startDate: string;
  endDate?: string;
  duration: string;
  instructions?: string;
  disabledInfo?: DisabledInfo;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'INFO' | 'ALERT' | 'SUCCESS' | 'EMERGENCY' | 'MEDICINE' | 'APPOINTMENT' | 'SYSTEM' | 'CUSTOM';
  senderId?: string;
}

export interface ModuleDefinition {
  id: string;
  name: string;
  description: string;
  type: 'PAGE' | 'TOOL';
  allowedRoles: UserRole[];
  enabled: boolean;
  icon: string;
  order: number;
  routePath: string;
  visibility: 'SIDEBAR' | 'HIDDEN';
  permissions: string[];
  labels: { hi: string; en: string; };
}

export interface CMSContentItem {
  id: string;
  key: string;
  page: string;
  section: string;
  type: 'TEXT' | 'LABEL' | 'BUTTON' | 'TITLE' | 'DESC' | 'PLACEHOLDER' | 'ERROR';
  hi: string;
  en: string;
  visible: boolean;
  canOverride?: boolean;
  priority: number;
  allowedRoles?: UserRole[];
  lastUpdated: string;
  version: number;
}

export interface RoleConfig {
  disabledModules: string[];
  featureFlags: Record<string, boolean>;
  themeOverride?: Partial<SystemConfig['theme']>;
  permissions?: string[];
}

export interface SystemConfig {
  version: string;
  lastUpdate: string;
  maintenanceMode: boolean;
  systemLock: boolean;
  maintenanceSchedule?: {
    start: string;
    end: string;
    description: string;
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    textColor: string;
    buttonColor: string;
    borderRadius: string;
    fontSize: string;
    fontFamily: string;
    darkMode: boolean;
  };
  modules: ModuleDefinition[];
  cms: CMSContentItem[];
  roleConfigs: Record<UserRole, RoleConfig>;
  userOverrides: Record<string, { disabledModules: string[] }>;
  globalFeatures: {
    aiDiagnostics: boolean;
    chatEnabled: boolean;
    registrationEnabled: boolean;
  };
  automationTriggers: any[];
}

export interface SystemLog {
  id: string;
  action: string;
  user: string;
  userId?: string;
  role: string;
  timestamp: string;
  date: string;
  time: string;
  module: string;
  type: 'ACTIVITY' | 'SECURITY' | 'SYSTEM' | 'AUDIT';
  oldValue?: string;
  newValue?: string;
  isCritical?: boolean;
  location?: string;
}

export interface DataAuditRecord {
  id: string;
  patientId: string;
  dataType: string;
  oldValue: string;
  newValue: string;
  updatedBy: string;
  role: string;
  updateDate: string;
  updateTime: string;
  notes?: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  date: string;
  time: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'PENDING' | 'REJECTED' | 'ACCEPTED';
  type: string;
  reason?: string;
  location?: string;
  priority?: 'NORMAL' | 'URGENT' | 'CRITICAL';
  disabledInfo?: DisabledInfo;
  providerName?: string;
  amount?: number;
  serviceCategory?: string;
  notes?: string;
  rejectReason?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
}

export interface MedicalDocument {
  id: string;
  patientId: string;
  name: string;
  type: string;
  date: string;
  url: string;
}

export interface VaccinationRecord {
  id: string;
  name: string;
  date: string;
  dose: string;
}

export interface FamilyMember {
  id: string;
  parentId: string;
  name: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  relation: string;
  bloodGroup: string;
  allergies?: string[];
  chronicDiseases?: string[];
  medications?: string[];
  vaccinations?: VaccinationRecord[];
}

export interface InsuranceClaim {
  id: string;
  patientId: string;
  provider: string;
  policyNumber: string;
  amount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

export interface MentalHealthLog {
  id: string;
  patientId: string;
  date: string;
  mood: string;
  notes: string;
}

export interface FitnessLog {
  id: string;
  patientId: string;
  date: string;
  activity: string;
  duration: number;
  calories: number;
}

export interface HealthTip {
  id: string;
  title: string;
  description: string;
  category: string;
  isFavorite: boolean;
}

export interface ExpenseRecord {
  id: string;
  patientId: string;
  date: string;
  category: string;
  amount: number;
  description: string;
}

export interface HealthPackage {
  id: string;
  name: string;
  price: number;
  testsIncluded: string[];
  duration: string;
  description: string;
  purpose?: string;
  purposeHi?: string;
  whoNeeds?: string;
  whoNeedsHi?: string;
  preparation?: string;
  preparationHi?: string;
  precautions?: string;
  precautionsHi?: string;
  reportAvailability?: string;
  reportAvailabilityHi?: string;
  sampleType?: string;
  riskLevel?: string;
}

export interface LabTest {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  purpose: string;
  whoNeeds: string;
  preparation: string;
  precautions: string;
  duration: string;
  reportAvailability: string;
  sampleType: string;
  riskLevel: string;
}

export interface RadiologyScan {
  id: string;
  name: string;
  price: number;
  instructions: string;
  duration: string;
  purpose: string;
  whoNeeds: string;
  preparation: string;
  precautions: string;
  reportAvailability: string;
  sampleType: string;
  riskLevel: string;
}

export interface LabMachine {
  id: string;
  name: string;
  status: 'ACTIVE' | 'FAULT' | 'MAINTENANCE';
  lastService: string;
  calibrationDate: string;
  errorLogs: any[];
}

export interface SampleRecord {
  id: string;
  patientId: string;
  patientName: string;
  testName: string;
  sampleType: string;
  collectionTime: string;
  technicianName: string;
  status: 'COLLECTED' | 'REJECTED' | 'PROCESSING';
  disabledInfo?: DisabledInfo;
}

export interface RadiologyEntry {
  id: string;
  patientId: string;
  patientName: string;
  scanType: 'X-RAY' | 'CT' | 'MRI' | 'ULTRASOUND';
  date: string;
  reportText: string;
  technicianNote: string;
  disabledInfo?: DisabledInfo;
}

export interface Bed {
  id: string;
  ward: string;
  type: string;
  status: 'OCCUPIED' | 'AVAILABLE';
  patientId?: string;
  patientName?: string;
}

export interface Token {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  status: 'CALLED' | 'WAITING' | 'CHECKED' | 'SKIPPED';
  time: string;
  type: 'APPOINTMENT' | 'WALK-IN';
}

export interface Referral {
  id: string;
  patientId: string;
  fromDoctorId: string;
  toDoctorId: string;
  fromDept: string;
  toDept: string;
  reason: string;
  date: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

export interface LifestyleInfo {
  smoking: string;
  alcohol: string;
  exercise: string;
  dietType?: string;
  sleepHours?: number;
  stressLevel?: string;
  waterIntake?: number;
  physicalActivity?: string;
}

export interface HealthProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  bloodGroup: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  height: string;
  weight: string;
  allergies: string[];
  chronicDiseases: string[];
  pastSurgeries: string[];
  currentMedications: string[];
  familyMedicalHistory: string[];
  emergencyContacts: EmergencyContact[];
  vaccinations: VaccinationRecord[];
  insurance: { provider: string; policyNumber: string; expiry: string };
  donorStatus: { isBloodDonor: boolean; isOrganDonor: boolean; consent: boolean; bloodDonorNeeded: boolean };
  lifestyle: LifestyleInfo;
}
