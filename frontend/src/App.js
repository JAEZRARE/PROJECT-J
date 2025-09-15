import React, { Suspense, lazy } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./contexts/ThemeContext";
import ModernHeader from "./components/layout/ModernHeader";

// Importação direta da nova homepage
import ModernHomePage from "./pages/ModernHomePage";

// Lazy load páginas menos críticas para otimizar performance
const DiscoverPage = lazy(() => import("./pages/DiscoverPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const ConnectionsPage = lazy(() => import("./pages/ConnectionsPage"));
const MessagesPage = lazy(() => import("./pages/MessagesPage"));
const LiveStreamPage = lazy(() => import("./pages/LiveStreamPage"));
const PersonalityTestPage = lazy(() => import("./pages/PersonalityTestPage"));
const FanClubPage = lazy(() => import("./pages/FanClubPage"));

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 transition-all duration-500">
        <BrowserRouter>
          <ModernHeader />
          <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
              <div className="flex flex-col items-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent"></div>
                <span className="text-lg font-medium text-gray-600 dark:text-gray-400">Carregando...</span>
              </div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<ModernHomePage />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/connections" element={<ConnectionsPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/live-stream" element={<LiveStreamPage />} />
              <Route path="/personality-test" element={<PersonalityTestPage />} />
              <Route path="/fan-club/:artistId" element={<FanClubPage />} />
            </Routes>
          </Suspense>
          <Toaster />
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;