
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserRole, User } from './types';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import PatientHome from './pages/PatientHome';
import AIAssistant from './pages/AIAssistant';
import PatientPortal from './pages/PatientPortal';
import UserProfile from './pages/UserProfile';
import DoctorDirectory from './pages/DoctorDirectory';
import DoctorProfile from './pages/DoctorProfile';
import LandingPage from './pages/LandingPage';
import LoginPage from './components/Auth/LoginPage';

// Doctor Module
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import DoctorPatients from './pages/doctor/DoctorPatients';
import DoctorLabs from './pages/doctor/DoctorLabs';
import DoctorSettings from './pages/doctor/DoctorSettings';

// Pharmacist Module
import PharmacistDashboard from './pages/pharmacist/PharmacistDashboard';
import PrescriptionManager from './pages/pharmacist/PrescriptionManager';
import MedicineInventory from './pages/pharmacist/MedicineInventory';
import MedicineDispense from './pages/pharmacist/MedicineDispense';
import PharmacyBilling from './pages/pharmacist/PharmacyBilling';

// Lab Tech Module
import LabDashboard from './pages/lab/LabDashboard';
import TestRequestQueue from './pages/lab/TestRequestQueue';
import SampleCollection from './pages/lab/SampleCollection';
import TestProcessing from './pages/lab/TestProcessing';
import ReportEntry from './pages/lab/ReportEntry';
import ReportVerification from './pages/lab/ReportVerification';
import PatientTestHistory from './pages/lab/PatientTestHistory';

// Receptionist Module
import ReceptionistDashboard from './pages/receptionist/ReceptionistDashboard';
import PatientRegistration from './pages/receptionist/PatientRegistration';
import AppointmentBooking from './pages/receptionist/AppointmentBooking';
import DigitalCheckIn from './pages/receptionist/DigitalCheckIn';
import WalkInPatients from './pages/receptionist/WalkInPatients';
import OPDQueue from './pages/receptionist/OPDQueue';
import ReceptionistPatientList from './pages/receptionist/ReceptionistPatientList';
import ReceptionistBilling from './pages/receptionist/ReceptionistBilling';
import BedManagement from './pages/receptionist/BedManagement';

// Admin Modules
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUserManagement from './pages/admin/AdminUserManagement';
import AdminDoctorManagement from './pages/admin/DoctorManagement';
import AdminPatientManagement from './pages/admin/PatientManagement';
import AdminAppointmentControl from './pages/admin/AppointmentManagement';
import AdminServicesControl from './pages/admin/AdminServicesControl';
import AdminMedicalRecords from './pages/admin/AdminMedicalRecords';
import AdminLabControl from './pages/admin/LabManagement';
import AdminPharmacyControl from './pages/admin/PharmacyManagement';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminPermissions from './pages/admin/AdminPermissions';
import AdminDataSync from './pages/admin/SystemControl';
import AdminAuditLogs from './pages/admin/ActivityLogs';
import AdminSettings from './pages/admin/AdminSettings';
import AdminUserApprovals from './pages/admin/AdminUserApprovals';
import DepartmentManagement from './pages/admin/DepartmentManagement';

// Detail Pages
import AdminDoctorProfileView from './pages/admin/DoctorProfileView';
import AdminPatientProfileView from './pages/admin/PatientProfileView';
import AdminAppointmentDetailView from './pages/admin/AppointmentDetailView';
import AdminUserProfileView from './pages/admin/UserProfileView';
import AdminPatientMedicalProfile from './pages/admin/PatientMedicalProfile';

import { LanguageProvider } from './contexts/LanguageContext';
import { DataProvider } from './contexts/DataContext';
import { SystemConfigProvider } from './contexts/SystemConfigContext';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('mf_user_repaired');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('mf_user_repaired', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('mf_user_repaired');
    window.location.hash = '#/';
  };

  return (
    <LanguageProvider>
      <DataProvider>
        <SystemConfigProvider>
          <HashRouter>
            <Routes>
              {/* PUBLIC LANDING PAGE */}
              <Route path="/" element={
                user ? (
                   user.role === UserRole.ADMIN ? <Navigate to="/admin/dashboard" replace /> :
                   user.role === UserRole.DOCTOR ? <Navigate to="/doctor/dashboard" replace /> :
                   user.role === UserRole.PHARMACIST ? <Navigate to="/pharmacy/dashboard" replace /> :
                   user.role === UserRole.LAB_TECH ? <Navigate to="/lab/dashboard" replace /> :
                   user.role === UserRole.RECEPTIONIST ? <Navigate to="/reception/dashboard" replace /> :
                   <Navigate to="/patient/home" replace />
                ) : <LandingPage />
              } />

              {/* AUTH FLOW */}
              <Route path="/login" element={
                user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />
              } />

              {/* AUTHENTICATED ROUTES WRAPPED IN LAYOUT */}
              <Route path="/*" element={
                user ? (
                  <Layout user={user} onLogout={handleLogout}>
                    <Routes>
                      {/* Dashboard View (Cross-role) */}
                      <Route path="dashboard" element={<Dashboard currentUser={user} />} />

                      {/* Patient Module */}
                      <Route path="patient/home" element={<PatientHome currentUser={user} />} />
                      <Route path="patient-portal" element={<PatientPortal currentUser={user} />} />
                      <Route path="patient/:tab" element={<PatientPortal currentUser={user} />} />
                      <Route path="doctors" element={<DoctorDirectory />} />
                      <Route path="doctor/:id" element={<DoctorProfile />} />
                      
                      {/* Doctor Module */}
                      <Route path="doctor/dashboard" element={<DoctorDashboard currentUser={user} />} />
                      <Route path="doctor/appointments" element={<DoctorAppointments currentUser={user} />} />
                      <Route path="doctor/patients" element={<DoctorPatients currentUser={user} />} />
                      <Route path="doctor/labs" element={<DoctorLabs currentUser={user} />} />
                      <Route path="doctor/settings" element={<DoctorSettings user={user} onUpdate={handleLogin} />} />
                      <Route path="doctor/profile" element={<UserProfile user={user} onUpdate={handleLogin} />} />

                      {/* Pharmacist Module */}
                      <Route path="pharmacy/dashboard" element={<PharmacistDashboard />} />
                      <Route path="pharmacy/prescriptions" element={<PrescriptionManager />} />
                      <Route path="pharmacy/inventory" element={<MedicineInventory />} />
                      <Route path="pharmacy/dispense" element={<MedicineDispense />} />
                      <Route path="pharmacy/billing" element={<PharmacyBilling />} />
                      <Route path="pharmacy/profile" element={<UserProfile user={user} onUpdate={handleLogin} />} />

                      {/* Lab Technician Module */}
                      <Route path="lab/dashboard" element={<LabDashboard />} />
                      <Route path="lab/queue" element={<TestRequestQueue />} />
                      <Route path="lab/collection" element={<SampleCollection />} />
                      <Route path="lab/processing" element={<TestProcessing />} />
                      <Route path="lab/entry" element={<ReportEntry />} />
                      <Route path="lab/verification" element={<ReportVerification />} />
                      <Route path="lab/history" element={<PatientTestHistory />} />
                      <Route path="lab/profile" element={<UserProfile user={user} onUpdate={handleLogin} />} />

                      {/* Receptionist Module */}
                      <Route path="reception/dashboard" element={<ReceptionistDashboard />} />
                      <Route path="reception/registration" element={<PatientRegistration />} />
                      <Route path="reception/booking" element={<AppointmentBooking />} />
                      <Route path="reception/checkin" element={<DigitalCheckIn />} />
                      <Route path="reception/walkin" element={<WalkInPatients />} />
                      <Route path="reception/queue" element={<OPDQueue />} />
                      <Route path="reception/list" element={<ReceptionistPatientList />} />
                      <Route path="reception/billing" element={<ReceptionistBilling />} />
                      <Route path="reception/beds" element={<BedManagement />} />
                      <Route path="reception/profile" element={<UserProfile user={user} onUpdate={handleLogin} />} />

                      {/* Admin Master Modules */}
                      <Route path="admin/dashboard" element={<AdminDashboard />} />
                      <Route path="admin/users" element={<AdminUserManagement />} />
                      <Route path="admin/user/:id" element={<AdminUserProfileView />} />
                      <Route path="admin/user/:id/edit" element={<AdminUserProfileView editMode={true} />} />
                      <Route path="admin/approvals" element={<AdminUserApprovals />} />
                      <Route path="admin/doctors" element={<AdminDoctorManagement />} />
                      <Route path="admin/doctor/:id" element={<AdminDoctorProfileView />} />
                      <Route path="admin/patients" element={<AdminPatientManagement />} />
                      <Route path="admin/patient/:id" element={<AdminPatientProfileView />} />
                      <Route path="admin/appointments" element={<AdminAppointmentControl />} />
                      <Route path="admin/appointment/:id" element={<AdminAppointmentDetailView />} />
                      <Route path="admin/services" element={<AdminServicesControl />} />
                      <Route path="admin/records" element={<AdminMedicalRecords />} />
                      <Route path="admin/medical-profile/:id" element={<AdminPatientMedicalProfile />} />
                      <Route path="admin/billing" element={<ReceptionistBilling />} />
                      <Route path="admin/lab-control" element={<AdminLabControl />} />
                      <Route path="admin/pharmacy-control" element={<AdminPharmacyControl />} />
                      <Route path="admin/notifications" element={<AdminNotifications />} />
                      <Route path="admin/permissions" element={<AdminPermissions />} />
                      <Route path="admin/data-sync" element={<AdminDataSync />} />
                      <Route path="admin/audit-logs" element={<AdminAuditLogs />} />
                      <Route path="admin/settings" element={<AdminSettings />} />
                      <Route path="admin/departments" element={<DepartmentManagement />} />
                      <Route path="admin/profile" element={<UserProfile user={user} onUpdate={handleLogin} />} />

                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Layout>
                ) : <Navigate to="/login" replace />
              } />
            </Routes>
          </HashRouter>
        </SystemConfigProvider>
      </DataProvider>
    </LanguageProvider>
  );
};

export default App;
