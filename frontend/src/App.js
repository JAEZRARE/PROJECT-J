import React, { Suspense, lazy } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";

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
      <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <BrowserRouter>
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 max-w-4xl mx-auto p-6">
              <Suspense fallback={
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                  <span className="ml-2 text-gray-600">Carregando...</span>
                </div>
              }>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/discover" element={<DiscoverPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/connections" element={<ConnectionsPage />} />
                  <Route path="/messages" element={<MessagesPage />} />
                  <Route path="/live-stream" element={<LiveStreamPage />} />
                  <Route path="/personality-test" element={<PersonalityTestPage />} />
                  <Route path="/fan-club/:artistId" element={<FanClubPage />} />
                </Routes>
              </Suspense>
            </main>
          </div>
          <Toaster />
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;