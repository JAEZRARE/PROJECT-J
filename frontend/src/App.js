import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import DiscoverPage from "./pages/DiscoverPage";
import ProfilePage from "./pages/ProfilePage";
import ConnectionsPage from "./pages/ConnectionsPage";
import MessagesPage from "./pages/MessagesPage";
import PersonalityTestPage from "./pages/PersonalityTestPage";

function App() {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <BrowserRouter>
          <Header />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 max-w-4xl mx-auto p-6">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/discover" element={<DiscoverPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/connections" element={<ConnectionsPage />} />
                <Route path="/messages" element={<MessagesPage />} />
                <Route path="/personality-test" element={<PersonalityTestPage />} />
              </Routes>
            </main>
          </div>
          <Toaster />
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;