
import { UserRole, User, Department, Patient, Appointment, MedicalRecord, Notification, LabReport, BillingRecord, Medication, FamilyMember, InsuranceClaim, DataAuditRecord, HealthPackage, LabTest, RadiologyScan, Medicine, Supplier, PharmacyBill, LabMachine, SampleRecord, RadiologyEntry, Bed, Token, Referral, HealthTip } from './types';

export const DEPARTMENTS: Department[] = ['CARDIOLOGIST', 'ORTHOPEDIC', 'GENERAL_PHYSICIAN', 'PEDIATRICS', 'GYNECOLOGIST', 'DENTIST', 'DERMATOLOGIST', 'NEUROLOGIST'];

// --- DOCTORS (5 per Dept = 40 Total) ---
const createDoctors = (): User[] => {
  const depts: Department[] = ['CARDIOLOGIST', 'ORTHOPEDIC', 'GENERAL_PHYSICIAN', 'PEDIATRICS', 'GYNECOLOGIST', 'DENTIST', 'DERMATOLOGIST', 'NEUROLOGIST'];
  const cities = ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'];
  const docs: User[] = [];

  depts.forEach((dept, dIdx) => {
    for (let i = 1; i <= 5; i++) {
      const id = `doc-${dept.toLowerCase()}-${i}`;
      const city = cities[(dIdx + i) % cities.length];
      docs.push({
        id,
        name: `Dr. ${['Arjun', 'Sanjay', 'Deepak', 'Anjali', 'Meera', 'Vikram', 'Rohan', 'Sneha', 'Manoj', 'Kavita'][Math.floor(Math.random() * 10)]} ${['Sharma', 'Verma', 'Gupta', 'Singh', 'Mishra', 'Yadav'][Math.floor(Math.random() * 6)]}`,
        email: `${id}@mediflow.in`,
        role: UserRole.DOCTOR,
        department: dept,
        city: city,
        experience: `${8 + i} Years`,
        status: 'AVAILABLE',
        availability: '09:00 AM - 05:00 PM',
        location: `${city} Main Branch`,
        bio: `Specialized ${dept.replace('_', ' ')} with extensive clinical experience in ${city}.`,
        qualifications: ['MBBS', i > 3 ? 'MD' : 'MS'],
        consultationFee: 500 + (i * 100)
      });
    }
  });
  return docs;
};

export const BHOPAL_DOCTORS: User[] = createDoctors();

// --- PATIENTS (10 Total) ---
export const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', name: 'Ram Prakash', age: 28, gender: 'MALE', bloodGroup: 'O+', phone: '9826012345', email: 'ram@mail.in', address: 'Arera Colony, Bhopal', lastVisit: '2024-05-10', status: 'OUTPATIENT' },
  { id: 'P002', name: 'Suresh Kumar', age: 45, gender: 'MALE', bloodGroup: 'B+', phone: '9425022334', email: 'suresh@mail.in', address: 'Vijay Nagar, Indore', lastVisit: '2024-05-12', status: 'OUTPATIENT' },
  { id: 'P003', name: 'Ankita Singh', age: 32, gender: 'FEMALE', bloodGroup: 'A+', phone: '9111055667', email: 'ankita@mail.in', address: 'Wright Town, Jabalpur', lastVisit: '2024-05-15', status: 'INPATIENT' },
  { id: 'P004', name: 'Vikash Yadav', age: 55, gender: 'MALE', bloodGroup: 'AB+', phone: '9893011223', email: 'vikash@mail.in', address: 'City Centre, Gwalior', lastVisit: '2024-05-18', status: 'CRITICAL' },
  { id: 'P005', name: 'Priya Mishra', age: 24, gender: 'FEMALE', bloodGroup: 'O-', phone: '7000122334', email: 'priya@mail.in', address: 'Mahakal Marg, Ujjain', lastVisit: '2024-05-20', status: 'OUTPATIENT' },
  { id: 'P006', name: 'Manoj Verma', age: 38, gender: 'MALE', bloodGroup: 'B-', phone: '9406088990', email: 'manoj@mail.in', address: 'Indrapuri, Bhopal', lastVisit: '2024-05-21', status: 'OUTPATIENT' },
  { id: 'P007', name: 'Sneha Gupta', age: 29, gender: 'FEMALE', bloodGroup: 'A-', phone: '9827011445', email: 'sneha@mail.in', address: 'New Palasia, Indore', lastVisit: '2024-05-22', status: 'INPATIENT' },
  { id: 'P008', name: 'Rahul Soni', age: 42, gender: 'MALE', bloodGroup: 'O+', phone: '9981055443', email: 'rahul@mail.in', address: 'Civic Centre, Jabalpur', lastVisit: '2024-05-23', status: 'OUTPATIENT' },
  { id: 'P009', name: 'Deepa Jain', age: 31, gender: 'FEMALE', bloodGroup: 'B+', phone: '9300011224', email: 'deepa@mail.in', address: 'Lashkar, Gwalior', lastVisit: '2024-05-24', status: 'OUTPATIENT' },
  { id: 'P010', name: 'Amit Tiwari', age: 48, gender: 'MALE', bloodGroup: 'AB-', phone: '7551080099', email: 'amit@mail.in', address: 'Freeganj, Ujjain', lastVisit: '2024-05-25', status: 'CRITICAL' }
];

// --- FAMILY MEMBERS (5 per Patient = 50 Total) ---
const createFamily = (): FamilyMember[] => {
  const families: FamilyMember[] = [];
  MOCK_PATIENTS.forEach(p => {
    const relations = ['Spouse', 'Son', 'Daughter', 'Father', 'Mother'];
    relations.forEach((rel, i) => {
      families.push({
        id: `FM-${p.id}-${i}`,
        parentId: p.id,
        name: `${rel} of ${p.name.split(' ')[0]}`,
        age: i === 0 ? p.age : (i < 3 ? Math.max(5, p.age - 25) : p.age + 25),
        gender: (rel === 'Spouse' && p.gender === 'MALE') || rel === 'Mother' || rel === 'Daughter' ? 'FEMALE' : 'MALE',
        relation: rel,
        bloodGroup: p.bloodGroup,
        allergies: i % 2 === 0 ? ['Dust'] : [],
        chronicDiseases: i > 3 ? ['Hypertension'] : []
      });
    });
  });
  return families;
};
export const MOCK_FAMILY_MEMBERS = createFamily();

// --- STAFF (5 each) ---
export const MOCK_PHARMACISTS: User[] = [1,2,3,4,5].map(i => ({
  id: `PHAR-00${i}`, name: `Pharmacist ${['Ravi', 'Shilpa', 'Aman', 'Kiran', 'Raj'][i-1]} MP`, email: `phar${i}@mediflow.in`, role: UserRole.PHARMACIST, licenseNumber: `MP-PH-992${i}`, experience: `${5+i}y`, phone: `982600000${i}`, status: 'AVAILABLE'
}));

export const MOCK_LAB_TECHS: User[] = [1,2,3,4,5].map(i => ({
  id: `LAB-00${i}`, name: `Tech ${['Megha', 'Anil', 'Suresh', 'Pooja', 'Vinay'][i-1]} MP`, email: `lab${i}@mediflow.in`, role: UserRole.LAB_TECH, qualifications: ['B.MLT'], experience: `${4+i}y`, phone: `911100000${i}`, status: 'AVAILABLE'
}));

export const MOCK_RECEPTIONISTS: User[] = [1,2,3,4,5].map(i => ({
  id: `RECP-00${i}`, name: `Receptionist ${['Aarti', 'Golu', 'Preeti', 'Karan', 'Deepa'][i-1]} MP`, email: `rec${i}@mediflow.in`, role: UserRole.RECEPTIONIST, deskId: `FRONT-0${i}`, shiftTime: '09:00 - 17:00', phone: `700000000${i}`, status: 'AVAILABLE'
}));

// --- RECORDS & LOGS (Linked to Patients/Doctors) ---
export const MOCK_MEDICAL_RECORDS: MedicalRecord[] = MOCK_PATIENTS.map((p, i) => ({
  id: `R-${100+i}`, patientId: p.id, date: '2024-05-10', doctorName: BHOPAL_DOCTORS[i % 40].name, diagnosis: 'Seasonal Flu', treatment: 'Antivirals & Rest', medicines: 'Paracetamol 500mg', hospital: 'MediFlow MP Hub', notes: 'Stable patient node.'
}));

export const MOCK_MEDS: Medication[] = MOCK_PATIENTS.map((p, i) => ({
  id: `M-${100+i}`, patientId: p.id, name: 'Vitamin C 500mg', prescribedBy: BHOPAL_DOCTORS[i % 40].name, startDate: '2024-05-20', dosage: '1-0-1', timing: ['MORNING', 'NIGHT'], status: 'ACTIVE', duration: '10 Days'
}));

export const MOCK_LAB_REPORTS: LabReport[] = MOCK_PATIENTS.map((p, i) => ({
  id: `L-${100+i}`, patientId: p.id, patientName: p.name, name: 'CBC Profile', type: 'BLOOD', date: '2024-05-25', status: 'VERIFIED', priority: 'NORMAL', result: 'Normal', doctorName: BHOPAL_DOCTORS[i % 40].name
}));

export const MOCK_AUDIT_LOGS: DataAuditRecord[] = MOCK_PATIENTS.map((p, i) => ({
  id: `AUD-${100+i}`, patientId: p.id, dataType: 'BP', oldValue: '120/80', newValue: '130/85', updatedBy: 'Duty Nurse', role: 'Staff', updateDate: '2024-05-25', updateTime: '10:00 AM'
}));

export const MOCK_BILLING: BillingRecord[] = MOCK_PATIENTS.map((p, i) => ({
  id: `INV-${100+i}`, patientId: p.id, date: '2024-05-25', amount: 500 + (i * 100), status: 'PAID', description: 'Consultation Fee', paymentMode: 'UPI'
}));

// Placeholder for remaining logic-heavy constants
export const MOCK_BEDS: Bed[] = [
  { id: 'B-101', ward: 'General Wing A', type: 'GENERAL', status: 'OCCUPIED', patientId: 'P001', patientName: 'Ram Prakash' },
  { id: 'B-102', ward: 'General Wing A', type: 'GENERAL', status: 'AVAILABLE' },
  { id: 'ICU-1', ward: 'Critical Care', type: 'ICU', status: 'AVAILABLE' },
  { id: 'ICU-2', ward: 'Critical Care', type: 'ICU', status: 'OCCUPIED', patientId: 'P004', patientName: 'Vikash Yadav' },
  { id: 'PVT-501', ward: 'Premium Tower', type: 'PRIVATE', status: 'AVAILABLE' },
];

export const MOCK_TOKENS: Token[] = [
  { id: 'TK-001', patientId: 'P001', patientName: 'Ram Prakash', doctorId: 'doc-cardiologist-1', doctorName: 'Dr. Arjun Sharma', status: 'CALLED', time: '10:00 AM', type: 'APPOINTMENT' },
];

export const MOCK_APPOINTMENTS: Appointment[] = MOCK_PATIENTS.map((p, i) => ({
  id: `APT-${100+i}`, doctorId: BHOPAL_DOCTORS[i % 40].id, doctorName: BHOPAL_DOCTORS[i % 40].name, patientId: p.id, date: '2024-06-01', time: '10:30 AM', status: 'SCHEDULED', type: 'Checkup'
}));

export const MOCK_MEDICINES: Medicine[] = [
  { id: 'med1', name: 'Paracetamol 500mg', batchNo: 'B-881', expiryDate: '2025-12-31', quantity: 450, mrp: 15, purchasePrice: 10, manufacturer: 'Cipla', rackLocation: 'A-12', lowStockLevel: 50 },
  { id: 'med2', name: 'Vitamin D3', batchNo: 'B-223', expiryDate: '2024-11-20', quantity: 200, mrp: 25, purchasePrice: 18, manufacturer: 'Sun Pharma', rackLocation: 'B-04', lowStockLevel: 20 },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  { id: 'sup1', name: 'Medica Distributors Bhopal', contactPerson: 'Arun Jain', phone: '9827011223', email: 'arun@medica.com', gstin: '23AAAAA0000A1Z5', address: 'MP Nagar, Bhopal' },
];

export const MOCK_PHARMACY_BILLS: PharmacyBill[] = [];
export const MOCK_LAB_MACHINES: LabMachine[] = [{ id: 'LM1', name: 'Sysmex XN-350', status: 'ACTIVE', lastService: '2024-01-01', calibrationDate: '2024-05-01', errorLogs: [] }];
export const MOCK_SAMPLES: SampleRecord[] = [];
export const MOCK_RADIOLOGY: RadiologyEntry[] = [];
export const MOCK_LAB_TESTS: LabTest[] = [{ id: 'T1', name: 'CBC', price: 500, description: 'Complete Blood Count', category: 'Hematology', purpose: 'General health', whoNeeds: 'Everyone', preparation: 'None', precautions: 'None', duration: '15m', reportAvailability: 'Same Day', sampleType: 'Blood', riskLevel: 'SAFE' }];
export const MOCK_HEALTH_PACKAGES: HealthPackage[] = [{ id: 'PK1', name: 'Full MP Body Checkup', price: 2500, testsIncluded: ['CBC', 'HbA1c'], duration: '1 Hour', description: 'Complete screening' }];
export const MOCK_RADIOLOGY_SCANS: RadiologyScan[] = [{ id: 'RS1', name: 'Chest X-Ray', price: 600, instructions: 'Remove metal', duration: '10m', purpose: 'Lungs check', whoNeeds: 'All', preparation: 'None', precautions: 'Inform if pregnant', reportAvailability: '2 Hours', sampleType: 'Scan', riskLevel: 'SAFE' }];
/* Added HealthTip type to fix the missing name error on line 142 */
export const MOCK_HEALTH_TIPS: HealthTip[] = [{ id: '1', title: 'MP Heat Safety', description: 'Drink plenty of water during MP summers.', category: 'GENERAL', isFavorite: false }];
export const MOCK_NEW_CARE_SERVICES = [
  { id: 'S1', name: 'MP Mother Care', nameHi: 'मदर केयर', price: 1500, duration: 'Daily', purpose: 'Maternal support', preparation: 'None', whoNeeds: 'Mothers' }
];
