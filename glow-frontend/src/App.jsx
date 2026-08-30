import { useState, useCallback } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { TransitProvider } from "./context/TransitContext";

// Core
import SplashScreen from "./components/SplashScreen";
import ErrorBoundary from "./components/ErrorBoundary";

// Persistent Role Layout Shells
import AdminLayout from "./components/AdminLayout";
import StudentLayout from "./components/StudentLayout";
import FinanceLayout from "./components/FinanceLayout";
import TransportLayout from "./components/TransportLayout";
import DriverLayout from "./components/DriverLayout";

// Landing & Universal Login
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

// ── Student pages ──────────────────────────────────────────
import StudentDashboard from "./pages/StudentDashboard";
import StudentMyBus from "./pages/StudentMyBus";
import StudentMyRoute from "./pages/StudentMyRoute";
import StudentSchedule from "./pages/StudentSchedule";
import StudentTransportPass from "./pages/StudentTransportPass";
import StudentFees from "./pages/StudentFees";
import StudentComplaints from "./pages/StudentComplaints";
import StudentEmergency from "./pages/StudentEmergency";
import StudentProfile from "./pages/StudentProfile";
import Notifications from "./pages/Notifications";
import LiveTracking from "./pages/LiveTracking";

// ── Driver pages ───────────────────────────────────────────
import DriverDashboard from "./pages/DriverDashboard";

// ── Super Admin pages ──────────────────────────────────────
import AdminDashboard from "./pages/AdminDashboard";
import AdminUserManagement from "./pages/AdminUserManagement";
import ManageFleet from "./pages/ManageFleet";
import ManageRoutes from "./pages/ManageRoutes";
import ManageDrivers from "./pages/ManageDrivers";
import ManageStudents from "./pages/ManageStudents";
import AdminSchedules from "./pages/AdminSchedules";
import AdminTracking from "./pages/AdminTracking";
import AdminFinanceOverview from "./pages/AdminFinanceOverview";
import AdminMaintenance from "./pages/AdminMaintenance";
import AdminComplaints from "./pages/AdminComplaints";
import AdminEmergencies from "./pages/AdminEmergencies";
import AdminReports from "./pages/AdminReports";
import AdminSettings from "./pages/AdminSettings";
import AdminProfile from "./pages/AdminProfile";

// ── Transport Manager pages ────────────────────────────────
import TransportDashboard from "./pages/TransportDashboard";
import StudentTransport from "./pages/StudentTransport";
import TransportReports from "./pages/TransportReports";

// ── Finance Admin pages ────────────────────────────────────
import FinanceDashboard from "./pages/FinanceDashboard";
import FinanceStudentsFees from "./pages/FinanceStudentsFees";
import FeeStructure from "./pages/FeeStructure";
import FinancePayments from "./pages/FinancePayments";
import PendingFees from "./pages/PendingFees";
import PaymentVerification from "./pages/PaymentVerification";
import FinanceRefunds from "./pages/FinanceRefunds";
import DiscountsScholarships from "./pages/DiscountsScholarships";
import ReceiptsInvoices from "./pages/ReceiptsInvoices";
import FinancialReports from "./pages/FinancialReports";
import FinanceAuditLogs from "./pages/FinanceAuditLogs";
import FinanceProfile from "./pages/FinanceProfile";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <TransitProvider>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}

      <BrowserRouter>
        <ErrorBoundary>
          <Routes>
            {/* ── Public Landing Page & Authentication ─────── */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/login/admin" element={<LoginPage />} />
            <Route path="/login/student" element={<LoginPage />} />
            <Route path="/login/driver" element={<LoginPage />} />

            {/* ── 1. Student Portal (Persistent Shell + Dynamic Views) ── */}
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="my-bus" element={<StudentMyBus />} />
              <Route path="my-route" element={<StudentMyRoute />} />
              <Route path="schedule" element={<StudentSchedule />} />
              <Route path="timetable" element={<StudentSchedule />} />
              <Route path="tracking" element={<LiveTracking />} />
              <Route path="pass" element={<StudentTransportPass />} />
              <Route path="fees" element={<StudentFees />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="complaints" element={<StudentComplaints />} />
              <Route path="emergency" element={<StudentEmergency />} />
              <Route path="profile" element={<StudentProfile />} />
            </Route>

            {/* ── 2. Driver Portal (Persistent Shell + Dynamic Views) ── */}
            <Route path="/driver" element={<DriverLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<DriverDashboard />} />
            </Route>

            {/* ── 3. Super Admin Portal (Persistent Shell + Dynamic Views) ── */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUserManagement />} />
              <Route path="students" element={<ManageStudents />} />
              <Route path="fleet" element={<ManageFleet />} />
              <Route path="drivers" element={<ManageDrivers />} />
              <Route path="routes" element={<ManageRoutes />} />
              <Route path="schedules" element={<AdminSchedules />} />
              <Route path="tracking" element={<AdminTracking />} />
              <Route path="finance" element={<AdminFinanceOverview />} />
              <Route path="maintenance" element={<AdminMaintenance />} />
              <Route path="complaints" element={<AdminComplaints />} />
              <Route path="emergencies" element={<AdminEmergencies />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>
            <Route path="/dashboard" element={<Navigate to="/admin/dashboard" replace />} />

            {/* ── 4. Transport Manager Portal (Persistent Shell + Dynamic Views) ── */}
            <Route path="/transport" element={<TransportLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<TransportDashboard />} />
              <Route path="fleet" element={<ManageFleet />} />
              <Route path="drivers" element={<ManageDrivers />} />
              <Route path="routes" element={<ManageRoutes />} />
              <Route path="schedules" element={<AdminSchedules />} />
              <Route path="tracking" element={<AdminTracking />} />
              <Route path="students" element={<StudentTransport />} />
              <Route path="maintenance" element={<AdminMaintenance />} />
              <Route path="complaints" element={<AdminComplaints />} />
              <Route path="emergencies" element={<AdminEmergencies />} />
              <Route path="reports" element={<TransportReports />} />
            </Route>

            {/* ── 5. Finance Admin Portal (Persistent Shell + Dynamic Views) ── */}
            <Route path="/finance" element={<FinanceLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<FinanceDashboard />} />
              <Route path="students" element={<FinanceStudentsFees />} />
              <Route path="fee-structure" element={<FeeStructure />} />
              <Route path="payments" element={<FinancePayments />} />
              <Route path="pending" element={<PendingFees />} />
              <Route path="verification" element={<PaymentVerification />} />
              <Route path="refunds" element={<FinanceRefunds />} />
              <Route path="discounts" element={<DiscountsScholarships />} />
              <Route path="receipts" element={<ReceiptsInvoices />} />
              <Route path="reports" element={<FinancialReports />} />
              <Route path="audit" element={<FinanceAuditLogs />} />
              <Route path="profile" element={<FinanceProfile />} />
            </Route>

            {/* ── Catch-all ────────────────────────────────── */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </TransitProvider>
  );
}

export default App;
