
import React, { useState } from 'react';
import { Server, UploadCloud, CheckCircle2, AlertTriangle, Copy, Globe, CloudLightning, Github, Box, FileCode, Terminal, ChevronDown, ChevronUp, AlertCircle, MousePointerClick, Cloud, FolderOpen, Monitor, Save, GitBranch, RefreshCw } from 'lucide-react';

type Tab = 'github_desktop' | 'github_web' | 'google_idx';

const DeploymentGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('github_desktop');
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Đã sao chép: " + text);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500 pb-10">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white mb-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
            <Github size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">Hướng Dẫn Deploy & Sửa Code</h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Cách đưa ứng dụng lên mạng và quy trình sửa code chuyên nghiệp mà không cần cài đặt phần mềm.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-1 bg-slate-100 p-1 rounded-xl mb-8 max-w-4xl mx-auto">
        <button
          onClick={() => setActiveTab('github_desktop')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-lg transition-all ${
            activeTab === 'github_desktop'
              ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Monitor size={18} />
          Cách 1: GitHub Desktop
        </button>
        <button
          onClick={() => setActiveTab('google_idx')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-lg transition-all ${
            activeTab === 'google_idx'
              ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Cloud size={18} />
          Cách 2: Google Project IDX
        </button>
        <button
          onClick={() => setActiveTab('github_web')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-lg transition-all ${
            activeTab === 'github_web'
              ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <MousePointerClick size={18} />
          Cách 3: Web Upload
        </button>
      </div>

      {/* CONTENT: GITHUB DESKTOP */}
      {activeTab === 'github_desktop' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg flex gap-3 text-indigo-800 text-sm mb-2">
             <CheckCircle2 className="shrink-0" size={20} />
             <div>
               <strong>Khuyên dùng cho máy tính cá nhân:</strong> GitHub Desktop giúp bạn đồng bộ thư mục trên máy với GitHub. Sửa file xong chỉ cần bấm nút là lên mạng.
             </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold">1</div>
              <h3 className="font-bold text-lg text-slate-800">Cài đặt & Kết nối</h3>
            </div>
            <div className="p-6">
              <ol className="list-decimal list-inside space-y-3 text-slate-600">
                <li>Tải và cài đặt <a href="https://desktop.github.com/" target="_blank" className="text-indigo-600 font-bold hover:underline">GitHub Desktop</a>.</li>
                <li>Mở ứng dụng -> Đăng nhập GitHub.</li>
                <li>Vào menu <strong>File</strong> &rarr; <strong>Add Local Repository...</strong></li>
                <li>Chọn thư mục chứa code này. Bấm <strong>Create a repository here</strong> nếu được hỏi.</li>
                <li>Bấm <strong>Publish repository</strong> -> Đặt tên -> Bỏ tích "Private" -> Publish.</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* CONTENT: GOOGLE PROJECT IDX (EDIT ONLINE) */}
      {activeTab === 'google_idx' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-300">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex gap-3 text-emerald-800 text-sm mb-2">
             <Cloud className="shrink-0" size={20} />
             <div>
               <strong>Sửa code trực tiếp trên Google:</strong> Đây là cách tốt nhất nếu máy bạn lỗi hoặc bạn muốn sửa code mọi lúc mọi nơi mà không cần cài đặt gì.
             </div>
          </div>

          {/* Phase 1: Setup */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold">1</div>
              <h3 className="font-bold text-lg text-slate-800">Mở dự án trên Google</h3>
            </div>
            <div className="p-6">
              <ol className="list-decimal list-inside space-y-3 text-slate-600">
                <li>Đảm bảo bạn đã có Repo trên GitHub (Dùng Cách 3 để upload lần đầu nếu chưa có).</li>
                <li>Truy cập <a href="https://idx.google.com" target="_blank" className="text-indigo-600 font-bold hover:underline">idx.google.com</a>.</li>
                <li>Chọn <strong>"Import a repo"</strong>.</li>
                <li>Dán link GitHub của bạn vào và bấm <strong>Import</strong>.</li>
                <li>Google sẽ tạo một "máy tính ảo" và mở code của bạn lên (giống hệt VS Code).</li>
              </ol>
            </div>
          </div>

          {/* Phase 2: Workflow */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden border-l-4 border-l-indigo-500">
             <div className="bg-indigo-50 p-4 border-b border-indigo-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">2</div>
              <h3 className="font-bold text-lg text-indigo-900">Quy trình Sửa Code & Tự Động Cập Nhật</h3>
            </div>
            <div className="p-6 space-y-6">
               <p className="text-slate-600">Đây là cách bạn sửa code mà <strong>không cần upload lại file</strong>:</p>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                          <FileCode size={20} className="text-blue-500"/> Bước 1: Sửa
                      </div>
                      <p className="text-sm text-slate-600">Sửa nội dung file trực tiếp trên giao diện IDX. Bấm Ctrl+S để lưu.</p>
                  </div>

                  <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                          <GitBranch size={20} className="text-orange-500"/> Bước 2: Commit
                      </div>
                      <p className="text-sm text-slate-600">
                          Bấm icon <strong>Source Control</strong> (nhánh cây bên trái). Nhập ghi chú (vd: "Sửa màu sắc") rồi bấm <strong>Commit</strong>.
                      </p>
                  </div>

                  <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2 font-bold text-slate-800 mb-2">
                          <RefreshCw size={20} className="text-green-500"/> Bước 3: Sync
                      </div>
                      <p className="text-sm text-slate-600">
                          Bấm nút <strong>Sync Changes</strong> (hoặc Push). Code sẽ bay về GitHub -> Vercel tự động cập nhật web sau 1 phút.
                      </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENT: GITHUB WEB (MANUAL) */}
      {activeTab === 'github_web' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold">1</div>
              <h3 className="font-bold text-lg text-slate-800">Upload Thủ Công</h3>
            </div>
            <div className="p-6 space-y-4">
               <p className="text-slate-600 italic">Dùng cách này nếu bạn chưa quen dùng Git/IDX.</p>
               <ol className="list-decimal list-inside space-y-3 text-slate-600">
                 <li>Vào repo trên <a href="https://github.com" target="_blank" className="text-indigo-600 font-bold hover:underline">GitHub</a>.</li>
                 <li>Bấm <strong>Add file</strong> &rarr; <strong>Upload files</strong>.</li>
                 <li>Kéo thả file đã sửa từ máy tính vào.</li>
                 <li>Bấm <strong>Commit changes</strong>.</li>
               </ol>
            </div>
          </div>
        </div>
      )}

      {/* Vercel Info */}
      <div className="mt-8 p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-800 flex gap-3">
         <CloudLightning size={20} className="shrink-0" />
         <div>
            <strong>Hệ thống tự động:</strong> Dù bạn dùng cách nào (Desktop, IDX hay Web Upload), miễn là code lên được GitHub, trang web của bạn (trên Vercel/Netlify) sẽ tự động cập nhật phiên bản mới nhất ngay lập tức.
         </div>
      </div>
    </div>
  );
};

export default DeploymentGuide;
