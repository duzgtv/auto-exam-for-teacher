
import React, { useState, useEffect } from 'react';
import { AppState, AppMode } from './types';
import GradingView, { BatchResultItem } from './components/GradingView';
import ResultsReport from './components/ResultsReport';
import ExamGenerator from './components/ExamGenerator';
import LandingPage from './components/LandingPage';
import DashboardLayout from './components/DashboardLayout';
import DeploymentGuide from './components/DeploymentGuide';
import CostCalculator from './components/CostCalculator';
import { X } from 'lucide-react';

// Simulated User Interface
interface User {
  name: string;
  email: string;
  plan: string;
}

const App: React.FC = () => {
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true);

  // App Logic State
  const [appMode, setAppMode] = useState<AppMode>(AppMode.GRADING);
  const [appState, setAppState] = useState<AppState>(AppState.GRADING);
  const [results, setResults] = useState<BatchResultItem[]>([]);

  useEffect(() => {
     // Safe check for process.env
     const apiKey = process.env.API_KEY;
     if (!apiKey) {
         console.error("WARNING: API_KEY is missing from environment variables.");
     }

     // Check for existing session in LocalStorage
     const savedUser = localStorage.getItem('ag_user_session');
     if (savedUser) {
       try {
         setUser(JSON.parse(savedUser));
         setIsLoggedIn(true);
       } catch (e) {
         console.error("Session parse error", e);
         localStorage.removeItem('ag_user_session');
       }
     }
     setIsLoadingSession(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate Login
    const fakeUser = {
      name: "Nguyễn Văn An",
      email: "thaygiao.an@truonghoc.edu.vn",
      plan: "Pro"
    };
    
    setUser(fakeUser);
    setIsLoggedIn(true);
    setShowAuthModal(false);
    localStorage.setItem('ag_user_session', JSON.stringify(fakeUser));
  };

  const handleSocialLogin = (provider: string) => {
    // Simulate Social Login
    const fakeUser = {
      name: `Người dùng ${provider}`,
      email: `user@${provider.toLowerCase()}.com`,
      plan: "Pro"
    };

    setUser(fakeUser);
    setIsLoggedIn(true);
    setShowAuthModal(false);
    localStorage.setItem('ag_user_session', JSON.stringify(fakeUser));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setResults([]);
    setAppState(AppState.GRADING);
    localStorage.removeItem('ag_user_session');
  };

  const handleGradingComplete = (batchResults: BatchResultItem[]) => {
    setResults(batchResults);
    setAppState(AppState.RESULTS);
  };

  const resetToGrading = () => {
    setResults([]);
    setAppState(AppState.GRADING);
  };

  if (isLoadingSession) {
    return <div className="h-screen w-screen flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>;
  }

  // If not logged in, show Landing Page
  if (!isLoggedIn) {
    return (
      <>
        <LandingPage onLogin={() => setShowAuthModal(true)} />
        
        {/* Simple Auth Modal */}
        {showAuthModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-6 relative">
                <button 
                  onClick={() => setShowAuthModal(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={20} />
                </button>
                
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Chào mừng trở lại</h2>
                <p className="text-slate-500 text-sm mb-6">Đăng nhập để tiếp tục sử dụng AutoGrade AI</p>
                
                {/* Social Login Buttons */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button 
                    onClick={() => handleSocialLogin('Google')}
                    className="flex items-center justify-center gap-2 p-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition font-medium text-slate-700 text-sm group"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </button>
                  <button 
                    onClick={() => handleSocialLogin('Facebook')}
                    className="flex items-center justify-center gap-2 p-2.5 border border-slate-200 rounded-lg hover:bg-[#1877F2]/5 hover:border-[#1877F2]/30 transition font-medium text-slate-700 text-sm group"
                  >
                    <svg className="w-5 h-5 text-[#1877F2] fill-current" viewBox="0 0 24 24">
                        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.66-2.797 3.547v1.204h3.609l-.442 3.667h-3.167v7.98H9.101C9.101 24.491 9.101 23.691 9.101 23.691z" />
                    </svg>
                    Facebook
                  </button>
                </div>

                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-slate-500">hoặc đăng nhập bằng email</span>
                    </div>
                </div>
                
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" required placeholder="teacher@school.edu.vn" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu</label>
                    <input type="password" required placeholder="••••••••" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" />
                  </div>
                  <button type="submit" className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
                    Đăng nhập
                  </button>
                </form>
                
                <div className="mt-6 text-center text-sm text-slate-500">
                  Chưa có tài khoản? <a href="#" className="text-indigo-600 font-semibold hover:underline">Đăng ký ngay</a>
                </div>
              </div>
              <div className="bg-slate-50 p-4 text-center text-xs text-slate-400 border-t border-slate-100">
                Bằng việc đăng nhập, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật.
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // If logged in, show Dashboard Layout
  return (
    <DashboardLayout 
      currentMode={appMode} 
      onModeChange={(mode) => {
        setAppMode(mode);
        // Reset internal states when switching modes if needed
        if (mode === AppMode.GRADING) resetToGrading();
      }}
      onLogout={handleLogout}
      user={user!}
    >
      {/* GRADING APP LOGIC */}
      <div className={appMode === AppMode.GRADING ? 'block' : 'hidden'}>
          {appState === AppState.GRADING && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <GradingView 
                      onGradingComplete={handleGradingComplete}
                  />
              </div>
          )}

          {appState === AppState.RESULTS && results.length > 0 && (
              <div className="animate-in zoom-in-95 duration-300">
                  <ResultsReport 
                      results={results}
                      onReset={resetToGrading}
                  />
              </div>
          )}
      </div>

      {/* GENERATOR APP LOGIC */}
      <div className={appMode === AppMode.GENERATOR ? 'block' : 'hidden'}>
          <ExamGenerator />
      </div>

      {/* COST CALCULATOR */}
      <div className={appMode === AppMode.COST_ESTIMATOR ? 'block' : 'hidden'}>
          <CostCalculator />
      </div>

      {/* DEPLOYMENT GUIDE */}
      <div className={appMode === AppMode.DEPLOY ? 'block' : 'hidden'}>
          <DeploymentGuide />
      </div>
    </DashboardLayout>
  );
};

export default App;
