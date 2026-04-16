import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Subsidies from "./pages/Subsidies";
import MoistureMonitor from "./pages/MoistureMonitor";
import MarketInsights from "./pages/MarketInsights";
import SoilLabTest from "./pages/SoilLabTest";
import IoTPlan from "./pages/IoTPlan";
import Community from "./pages/Community";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isOnboarded } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (!isOnboarded) return <Navigate to="/onboarding" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
  const { user, isOnboarded } = useAuth();
  return (
    <Routes>
      <Route path="/auth" element={user ? <Navigate to={isOnboarded ? '/dashboard' : '/onboarding'} replace /> : <Auth />} />
      <Route path="/onboarding" element={user ? (isOnboarded ? <Navigate to="/dashboard" replace /> : <Onboarding />) : <Navigate to="/auth" replace />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/subsidies" element={<ProtectedRoute><Subsidies /></ProtectedRoute>} />
      <Route path="/moisture" element={<ProtectedRoute><MoistureMonitor /></ProtectedRoute>} />
      <Route path="/market" element={<ProtectedRoute><MarketInsights /></ProtectedRoute>} />
      <Route path="/soil-test" element={<ProtectedRoute><SoilLabTest /></ProtectedRoute>} />
      <Route path="/iot-plan" element={<ProtectedRoute><IoTPlan /></ProtectedRoute>} />
      <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/" element={<Navigate to={user ? (isOnboarded ? '/dashboard' : '/onboarding') : '/auth'} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
