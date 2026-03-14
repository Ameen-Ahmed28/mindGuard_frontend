/**
 * Main Application Component.
 * Sets up routing and global context providers.
 * 
 * Design: Calming healthcare-focused UI with soft sage greens and lavender.
 * Optimized for users who may be experiencing stress or anxiety.
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { PendulumGame } from './components/game/PendulumGame';
import { PHQ9Form } from './components/phq9/PHQ9Form';
import { VoiceRecorder } from './components/voice/VoiceRecorder';
import { ResultsDisplay } from './components/results/ResultsDisplay';
import { RatingForm } from './components/rating/RatingForm';
import { HistoryPage } from './pages/HistoryPage';
import { PrivacyPage } from './pages/PrivacyPage';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-cream text-stone font-sans relative">
          {/* Animated Background */}
          <div className="animated-bg" aria-hidden="true">
            <div className="floating-bubble floating-bubble-1"></div>
            <div className="floating-bubble floating-bubble-2"></div>
            <div className="floating-bubble floating-bubble-3"></div>
          </div>
          
          {/* Content wrapper - relative to appear above animated background */}
          <div className="relative z-10">
            {/* Global Disclaimer Banner - Soft, non-intrusive */}
            <div className="bg-primary-50 border-b border-primary-100 py-2.5 px-4 text-center">
              <p className="text-sm text-stone-dark">
                <span className="text-warning-dark font-medium">ℹ️</span>
                {' '}This is a screening tool, not a clinical diagnosis.{' '}
                <a href="/privacy" className="text-primary-600 hover:text-primary-700 font-medium underline underline-offset-2">
                  Learn more
                </a>
              </p>
            </div>
          
          {/* Main Content */}
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<HomePage />} />
            
            {/* Authentication */}
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            {/* Assessment Flow */}
            <Route path="/game" element={<PendulumGame />} />
            <Route path="/assessment" element={<PHQ9Form />} />
            <Route path="/voice" element={<VoiceRecorder />} />
            <Route path="/results" element={<ResultsDisplay />} />
            <Route path="/rating" element={<RatingForm />} />
            
            {/* History & Privacy */}
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            
            {/* 404 Fallback - Calming design */}
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center p-4">
                  <div className="text-center max-w-md">
                    {/* Decorative element */}
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-50 flex items-center justify-center">
                      <span className="text-4xl">🌿</span>
                    </div>
                    <h1 className="text-3xl font-display font-bold text-stone-dark mb-3">
                      Page Not Found
                    </h1>
                    <p className="text-stone mb-8">
                      The page you're looking for doesn't exist. Let's get you back on track.
                    </p>
                    <a
                      href="/"
                      className="btn-primary inline-block"
                    >
                      Return Home
                    </a>
                  </div>
                </div>
              }
            />
          </Routes>
          
          {/* Footer - Warm and supportive */}
          <footer className="py-8 px-4 bg-white border-t border-cream-300 mt-auto">
            <div className="max-w-4xl mx-auto text-center">
              {/* Supportive message */}
              <div className="mb-4 p-4 bg-primary-50 rounded-xl inline-block">
                <p className="text-sm text-stone">
                  <span className="text-primary-600 font-medium">💚</span>
                  {' '}Remember: This is a screening tool, not a diagnosis. 
                  Please consult a healthcare professional for medical advice.
                </p>
              </div>
              
              {/* Crisis helpline - prominent but calm */}
              <div className="mb-6 p-4 bg-warning-light/30 rounded-xl">
                <p className="text-stone-dark font-medium">
                  If you're in crisis, please reach out:
                </p>
                <p className="text-lg font-bold text-primary-700 mt-1">
                  📞 KIRAN Helpline: 1800-599-0019
                </p>
                <p className="text-lg font-bold text-primary-700 mt-1">
                  📞 Tamil Nadu Govt. Mental Health Helpline: 104102 / 104112
                </p>
              </div>
              
              {/* Navigation links */}
              <div className="flex justify-center gap-6 text-sm">
                <a href="/privacy" className="text-stone hover:text-primary-600 transition-colors">
                  Privacy Policy
                </a>
              </div>
              
              {/* Copyright */}
              <p className="text-xs text-stone-light mt-6">
                © {new Date().getFullYear()} Mental Health Screening Tool. Made with care for your wellbeing.
              </p>
            </div>
          </footer>
          </div>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
