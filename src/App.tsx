import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// Doctor imports
import DoctorRegister from "./pages/doctor/DoctorRegister";
import DoctorLogin from "./pages/doctor/DoctorLogin";
import DoctorLayout from "./components/layouts/DoctorLayout";
import DoctorHome from "./pages/doctor/DoctorHome";
import AddPatient from "./pages/doctor/AddPatient";
import PatientProgress from "./pages/doctor/PatientProgress";
import SearchProgress from "./pages/doctor/SearchProgress";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import SchedulePage from "./pages/doctor/SchedulePage";

// Patient imports
import PatientRegister from "./pages/patient/PatientRegister";
import PatientLogin from "./pages/patient/PatientLogin";
import PatientLayout from "./components/layouts/PatientLayout";
import PatientHome from "./pages/patient/PatientHome";
import PatientSchedule from "./pages/patient/PatientSchedule";
import PatientHistory from "./pages/patient/PatientHistory";
import PatientPoints from "./pages/patient/PatientPoints";
import PatientProfile from "./pages/patient/PatientProfile";
import PatientDoctor from "./pages/patient/PatientDoctor";

const queryClient = new QueryClient();

const ProtectedRoute = ({
  children,
  role,
}: {
  children: React.ReactNode;
  role: "doctor" | "patient";
}) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Doctor Routes */}
            <Route path="/doctor/register" element={<DoctorRegister />} />
            <Route path="/doctor/login" element={<DoctorLogin />} />
            <Route
              path="/doctor"
              element={
                <ProtectedRoute role="doctor">
                  <DoctorLayout />
                </ProtectedRoute>
              }
            >
              <Route path="home" element={<DoctorHome />} />
              <Route path="add-patient" element={<AddPatient />} />
              <Route path="progress" element={<PatientProgress />} />
              <Route path="search-progress" element={<SearchProgress />} />
              <Route path="profile" element={<DoctorProfile />} />
              <Route path="schedule/:patientId" element={<SchedulePage />} />
            </Route>

            {/* Patient Routes */}
            <Route path="/patient/register" element={<PatientRegister />} />
            <Route path="/patient/login" element={<PatientLogin />} />
            <Route
              path="/patient"
              element={
                <ProtectedRoute role="patient">
                  <PatientLayout />
                </ProtectedRoute>
              }
            >
              <Route path="home" element={<PatientHome />} />
              <Route path="schedule" element={<PatientSchedule />} />
              <Route path="history" element={<PatientHistory />} />
              <Route path="points" element={<PatientPoints />} />
              <Route path="profile" element={<PatientProfile />} />
              <Route path="doctor" element={<PatientDoctor />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
