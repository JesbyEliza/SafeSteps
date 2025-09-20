import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./styles/main.css"; // Import main CSS for health app styling
import Index from "./pages/Index";
import LandingPage from "./pages/LandingPage";
import NotFound from "./pages/NotFound";
import AppLayout from "./components/layout/AppLayout";
import Analytics from "./pages/Analytics";
import Workouts from "./pages/Workouts";
import MentalWellness from "./pages/MentalWellness";
import Calendar from "./pages/Calendar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Web3Login from "./pages/Web3Login";
import Web3Register from "./pages/Web3Register";
import Web3Auth from "./pages/Web3Auth";
import Web3AuthLogin from "./pages/Web3AuthLogin";
import ConnectDevice from "./pages/ConnectDevice";
import AICoachChat from "./pages/AICoachChat";
import LiveWorkout from "./pages/LiveWorkout";
import Achievements from "./pages/Achievements";
import ChildSafetyDataVault from "./pages/ChildSafetyDataVault";
import ChildSafetyRecords from "./pages/ChildSafetyRecords";
import ChildSafetyActivities from "./pages/ChildSafetyActivities";
import ChildSafetyWorkout from "./pages/ChildSafetyWorkout";
import ChildSafetyStatsDashboard from "./pages/ChildSafetyStatsDashboard";
import ChildSafetyProgress from "./pages/ChildSafetyProgress";
import ChildSafetyAchievements from "./pages/ChildSafetyAchievements";
import ChildSafetySchedule from "./pages/ChildSafetySchedule";
import ChildSafetyFitness from "./pages/ChildSafetyFitness";
import ChildSafetyAnalytics from "./pages/ChildSafetyAnalytics";
import ChildSafetyAIFeatures from "./pages/ChildSafetyAIFeatures";
import ChildSafetyVoiceAssistant from "./pages/ChildSafetyVoiceAssistant";
import ChildSafetyVideoAnalysis from "./pages/ChildSafetyVideoAnalysis";
import ChildSafetyAICoach from "./pages/ChildSafetyAICoach";
import ChildSafetyAISummary from "./pages/ChildSafetyAISummary";
import ChildSafetyScreenTime from "./pages/ChildSafetyScreenTime";
import ChildSafetyStudyTime from "./pages/ChildSafetyStudyTime";
import ChildSafetyOutdoorActivities from "./pages/ChildSafetyOutdoorActivities";
import ChildSafetySleepAnalysis from "./pages/ChildSafetySleepAnalysis";
import ChildSafetyEmergencyContacts from "./pages/ChildSafetyEmergencyContacts";
import ChildSafetyRules from "./pages/ChildSafetyRules";
import ChildSafetyIncidentReporting from "./pages/ChildSafetyIncidentReporting";
import ChildSafetyEducation from "./pages/ChildSafetyEducation";
import ChildSafetyParentalControls from "./pages/ChildSafetyParentalControls";
import AboutUs from "./pages/AboutUs";
import ChildSafetyPrivacy from "./pages/ChildSafetyPrivacy";
import AIVideoAnalysis from "./pages/AIVideoAnalysis";
import AIVoiceAssistant from "./pages/AIVoiceAssistant";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Web3AuthProvider } from "./contexts/Web3AuthContext";
import FitnessProgress from "./pages/FitnessProgress";
import HealthReport from "./pages/HealthReport";
import LiveStatsDashboard from "./pages/LiveStatsDashboard";
import HydrationTracker from "./pages/HydrationTracker";
import ChildHealthMonitor from "./pages/ChildHealthMonitor";
import SafetyAlertSystem from "./pages/SafetyAlertSystem";
import ChildSafetyInsights from "./pages/ChildSafetyInsights";
import SafetyActivityFeed from "./pages/SafetyActivityFeed";
import SleepInsights from "./pages/SleepInsights";
import HeartRate from "./pages/HeartRate";
import DailySchedule from "./pages/DailySchedule";
import DashboardCustomize from "./pages/DashboardCustomize";
import Dashboard from "./pages/Dashboard";
import LocationTracking from "./pages/LocationTracking";
import SafetyZones from "./pages/SafetyZones";
import EmergencyAlerts from "./pages/EmergencyAlerts";
import DeviceStatus from "./pages/DeviceStatus";

const queryClient = new QueryClient();

// Protected route component that uses AuthContext
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Wrapper component to provide auth context
const AppWithAuth = () => (
  <BrowserRouter>
    <AuthProvider>
      <Web3AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/web3-login" element={<Web3Login />} />
          <Route path="/web3-register" element={<Web3Register />} />
          <Route path="/web3-auth" element={<Web3Auth />} />
          <Route path="/web3-auth-login" element={<Web3AuthLogin />} />
          <Route path="/connect-device" element={<ConnectDevice />} />
          
          {/* Non-auth but with drawer layout */}
          <Route path="/about" element={
            <AppLayout>
              <AboutUs />
            </AppLayout>
          } />
          
          {/* Dashboard - Protected route */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          {/* Additional routes for navigation */}
          <Route path="/location-tracking" element={
            <ProtectedRoute>
              <AppLayout>
                <LocationTracking />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/safety-zones" element={
            <ProtectedRoute>
              <AppLayout>
                <SafetyZones />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/emergency-alerts" element={
            <ProtectedRoute>
              <AppLayout>
                <EmergencyAlerts />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/device-status" element={
            <ProtectedRoute>
              <AppLayout>
                <DeviceStatus />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/health-hub" element={
            <ProtectedRoute>
              <AppLayout>
                <Index />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/nutrition" element={
            <ProtectedRoute>
              <AppLayout>
                <Index />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/ai-features" element={
            <AppLayout>
              <Index />
            </AppLayout>
          } />
          <Route path="/ai-summary" element={
            <AppLayout>
              <ChildSafetyAISummary />
            </AppLayout>
          } />
          <Route path="/tools" element={
            <AppLayout>
              <Index />
            </AppLayout>
          } />
          <Route path="/child-safety-privacy" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyPrivacy />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-records" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyRecords />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-activities" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyActivities />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-workout" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyWorkout />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-stats-dashboard" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyStatsDashboard />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-progress" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyProgress />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-achievements" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAchievements />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-schedule" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetySchedule />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-fitness" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyFitness />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-analytics" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAnalytics />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-ai-features" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAIFeatures />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-voice-assistant" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyVoiceAssistant />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-video-analysis" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyVideoAnalysis />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-ai-coach" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAICoach />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-ai-summary" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAISummary />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-screen-time" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyScreenTime />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-study-time" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyStudyTime />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-outdoor-activities" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyOutdoorActivities />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-sleep-analysis" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetySleepAnalysis />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-emergency-contacts" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyEmergencyContacts />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-rules" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyRules />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-incident-reporting" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyIncidentReporting />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-education" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyEducation />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-parental-controls" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyParentalControls />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-health-monitor" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildHealthMonitor />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/safety-alert-system" element={
            <ProtectedRoute>
              <AppLayout>
                <SafetyAlertSystem />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-insights" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyInsights />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/safety-activity-feed" element={
            <ProtectedRoute>
              <AppLayout>
                <SafetyActivityFeed />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/analytics" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAnalytics />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/workouts" element={
            <ProtectedRoute>
              <AppLayout>
                <Workouts />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/fitness-progress" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyFitness />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/mental-wellness" element={
            <ProtectedRoute>
              <AppLayout>
                <MentalWellness />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/calendar" element={
            <ProtectedRoute>
              <AppLayout>
                <Calendar />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/chat" element={
            <ProtectedRoute>
              <AppLayout>
                <AICoachChat />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/live-workout" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyWorkout />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/achievements" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAchievements />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/child-safety-data-vault" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyDataVault />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/profile-settings" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyPrivacy />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/ai-video-analysis" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyVideoAnalysis />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/ai-voice-assistant" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyVoiceAssistant />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/health-report" element={
            <ProtectedRoute>
              <AppLayout>
                <HealthReport />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/live-stats-dashboard" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyStatsDashboard />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/hydration-tracker" element={
            <ProtectedRoute>
              <AppLayout>
                <HydrationTracker />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/sleep-insights" element={
            <ProtectedRoute>
              <AppLayout>
                <SleepInsights />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/heart-rate" element={
            <ProtectedRoute>
              <AppLayout>
                <HeartRate />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/daily-schedule" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetySchedule />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/ai-coach-chat" element={
            <ProtectedRoute>
              <AppLayout>
                <ChildSafetyAICoach />
              </AppLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/customize" element={
            <ProtectedRoute>
              <AppLayout>
                <DashboardCustomize />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={
            <AppLayout>
              <NotFound />
            </AppLayout>
          } />
        </Routes>
      </Web3AuthProvider>
    </AuthProvider>
  </BrowserRouter>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppWithAuth />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
