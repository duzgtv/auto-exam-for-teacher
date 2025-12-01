
import React, { useState } from 'react';
import { AppMode } from '../types';
import { LayoutDashboard, FileEdit, PenTool, Settings, LogOut, UserCircle, Crown, Rocket, Server, CloudLightning, Calculator } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onLogout: () => void;
  user: { name: string; email: string; plan: string };
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  currentMode, 
  onModeChange, 
  onLogout,
  user 
}) => {
  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col z-20">
        <div className="p-6 border-b border-slate-100">
           <div className="flex items-center gap-2 text-indigo-600">
             <div className="p-1.5 bg-indigo-100 rounded-md">
               <LayoutDashboard size={20} />
             </div>
             <span className="text-lg font-extrabold tracking-tight text-slate-900">AutoGrade</span>
           </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Ứng dụng</div>
          
          <button 
            onClick={() => onModeChange(AppMode.GRADING)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentMode === AppMode.GRADING 
              ? 'bg-indigo-50 text-indigo-700' 
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <FileEdit size={18} className={currentMode === AppMode.GRADING ? 'text-indigo-600' : 'text-slate-400'} />
            Chấm thi tự động
          </button>

          <button 
            onClick={() => onModeChange(AppMode.GENERATOR)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentMode === AppMode.GENERATOR 
              ? 'bg-indigo-50 text-indigo-700' 
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <PenTool size={18} className={currentMode === AppMode.GENERATOR ? 'text-indigo-600' : 'text-slate-400'} />
            Tạo đề thi AI
          </button>

          <div className="px-2 mt-8 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Hệ thống</div>

          <button 
            onClick={() => onModeChange(AppMode.COST_ESTIMATOR)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentMode === AppMode.COST_ESTIMATOR 
              ? 'bg-indigo-50 text-indigo-700' 
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Calculator size={18} className={currentMode === AppMode.COST_ESTIMATOR ? 'text-indigo-600' : 'text-slate-400'} />
            Tính toán chi phí
          </button>

          <button 
            onClick={() => onModeChange(AppMode.DEPLOY)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentMode === AppMode.DEPLOY 
              ? 'bg-indigo-50 text-indigo-700' 
              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <CloudLightning size={18} className={currentMode === AppMode.DEPLOY ? 'text-indigo-600' : 'text-slate-400'} />
            Hướng dẫn Deploy (Free)
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all">
            <Settings size={18} className="text-slate-400" />
            Cấu hình chung
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          {/* Plan Badge */}
          <div className="mb-4 p-3 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-xl text-white shadow-lg shadow-indigo-200">
            <div className="flex items-center gap-2 mb-1">
              <Crown size={16} className="text-amber-300" fill="currentColor" />
              <span className="text-xs font-bold uppercase">{user.plan} Plan</span>
            </div>
            <p className="text-xs text-indigo-100">Hạn dùng đến: 30/12/2025</p>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
              <UserCircle size={24} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 text-sm font-medium text-red-600 hover:bg-red-50 p-2 rounded-lg transition"
          >
            <LogOut size={16} /> Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header (Visible only on small screens) */}
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between">
            <div className="font-bold text-indigo-600 flex items-center gap-2">
               <LayoutDashboard size={20} /> AutoGrade
            </div>
            <button onClick={onLogout} className="text-slate-500"><LogOut size={20}/></button>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 scroll-smooth">
           <div className="max-w-6xl mx-auto">
              {children}
           </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
