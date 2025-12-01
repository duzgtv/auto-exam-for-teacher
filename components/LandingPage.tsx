
import React, { useState } from 'react';
import { CheckCircle2, Zap, Shield, BarChart3, ArrowRight, Star, School, BrainCircuit, Cloud, Quote, Menu, X } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="bg-indigo-600 p-2 rounded-lg text-white group-hover:scale-105 transition-transform">
              <BrainCircuit size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              AutoGrade AI
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition relative group">
              Tính năng
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
            </a>
            <a href="#pricing" className="hover:text-indigo-600 transition relative group">
              Bảng giá
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
            </a>
            <a href="#testimonials" className="hover:text-indigo-600 transition relative group">
              Khách hàng
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all group-hover:w-full"></span>
            </a>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button onClick={onLogin} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 px-3 py-2 transition-colors">
              Đăng nhập
            </button>
            <button onClick={onLogin} className="text-sm font-semibold bg-indigo-600 text-white px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:-translate-y-0.5">
              Dùng thử miễn phí
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={onLogin} 
              className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg"
            >
              Đăng nhập
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-xl animate-in slide-in-from-top-5 z-40">
            <div className="flex flex-col p-4 space-y-2">
              <button 
                onClick={() => scrollToSection('features')}
                className="text-left px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center justify-between"
              >
                Tính năng <ArrowRight size={16} className="text-slate-400"/>
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="text-left px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center justify-between"
              >
                Bảng giá <ArrowRight size={16} className="text-slate-400"/>
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="text-left px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg flex items-center justify-between"
              >
                Khách hàng <ArrowRight size={16} className="text-slate-400"/>
              </button>
              <div className="pt-2">
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); onLogin(); }}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold text-center shadow-md active:scale-95 transition-transform"
                >
                  Dùng thử miễn phí ngay
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6 border border-indigo-100">
              <Zap size={14} /> Công nghệ AI Gemini 2.5 Mới nhất
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Chấm thi tự động <br/>
              <span className="text-indigo-600">chỉ trong 3 giây</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Giải phóng giáo viên khỏi hàng giờ chấm bài thủ công. AutoGrade AI sử dụng trí tuệ nhân tạo để chấm điểm, phân tích và tạo đề thi với độ chính xác tuyệt đối.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <button onClick={onLogin} className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2">
                Bắt đầu ngay <ArrowRight size={20} />
              </button>
              <a 
                href="#features" 
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Xem tính năng
              </a>
            </div>
            <div className="mt-8 flex items-center justify-center md:justify-start gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                ))}
              </div>
              <p>Được tin dùng bởi +5,000 giáo viên</p>
            </div>
          </div>
          <div className="flex-1 relative w-full max-w-lg md:max-w-none">
            <div className="relative rounded-2xl shadow-2xl border border-slate-200 bg-white p-2 z-10 rotate-1 hover:rotate-0 transition duration-500">
               <img 
                 src="https://images.unsplash.com/photo-1555421689-3f034debb7a6?q=80&w=2070&auto=format&fit=crop" 
                 alt="App Screenshot" 
                 className="rounded-xl w-full h-auto"
               />
               <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce hidden sm:flex">
                  <div className="bg-emerald-100 p-2 rounded-full text-emerald-600">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-semibold">Đã chấm xong</p>
                    <p className="text-lg font-bold text-slate-800">45/45 Bài</p>
                  </div>
               </div>
            </div>
            {/* Decor elements */}
            <div className="absolute top-0 right-0 w-40 h-40 sm:w-72 sm:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-8 left-0 w-40 h-40 sm:w-72 sm:h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Công cụ toàn diện cho giáo dục</h2>
            <p className="text-slate-600 text-lg">Không chỉ là chấm điểm, chúng tôi cung cấp giải pháp trọn gói từ việc tạo đề, quản lý lớp học đến phân tích kết quả.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap size={32} />,
                title: "Chấm thần tốc",
                desc: "Xử lý 100 bài thi chỉ trong 1 phút. Hỗ trợ chụp ảnh hàng loạt và nhận diện chữ viết tay chính xác.",
                color: "text-amber-500 bg-amber-50"
              },
              {
                icon: <BrainCircuit size={32} />,
                title: "Tạo đề bằng AI",
                desc: "Chỉ cần nhập chủ đề, AI sẽ soạn thảo bộ đề trắc nghiệm kèm đáp án và lời giải chi tiết.",
                color: "text-indigo-500 bg-indigo-50"
              },
              {
                icon: <Cloud size={32} />,
                title: "Deploy Miễn Phí",
                desc: "Hỗ trợ chạy miễn phí trên Netlify/Vercel hoặc cài đặt lên VPS riêng. Dữ liệu hoàn toàn trong tay bạn.",
                color: "text-emerald-500 bg-emerald-50"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition hover:-translate-y-1 flex flex-col items-start">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Bảng giá linh hoạt</h2>
            <p className="text-slate-600 text-lg">Chọn gói phù hợp với nhu cầu giảng dạy của bạn</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="border border-slate-200 rounded-2xl p-8 flex flex-col hover:border-indigo-300 transition-colors">
              <div className="mb-4">
                <span className="text-sm font-bold uppercase tracking-wider text-slate-500">Cơ bản</span>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">0đ</span>
                  <span className="text-slate-500">/tháng</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 size={18} className="text-indigo-600"/> 50 bài chấm/tháng</li>
                <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 size={18} className="text-indigo-600"/> Tạo 5 đề thi/tháng</li>
                <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 size={18} className="text-indigo-600"/> Xuất báo cáo cơ bản</li>
              </ul>
              <button onClick={onLogin} className="w-full py-3 rounded-xl font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition">
                Đăng ký miễn phí
              </button>
            </div>

            {/* Pro Plan */}
            <div className="border-2 border-indigo-600 rounded-2xl p-8 flex flex-col relative shadow-xl transform md:-translate-y-4 bg-white z-10">
              <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase">Phổ biến nhất</div>
              <div className="mb-4">
                <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">Giáo viên</span>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">99.000đ</span>
                  <span className="text-slate-500">/tháng</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-800 font-medium"><CheckCircle2 size={18} className="text-indigo-600"/> Không giới hạn số bài chấm</li>
                <li className="flex items-center gap-3 text-slate-800 font-medium"><CheckCircle2 size={18} className="text-indigo-600"/> Tạo đề thi không giới hạn</li>
                <li className="flex items-center gap-3 text-slate-800 font-medium"><CheckCircle2 size={18} className="text-indigo-600"/> Xuất file Word/Excel</li>
                <li className="flex items-center gap-3 text-slate-800 font-medium"><CheckCircle2 size={18} className="text-indigo-600"/> Lưu trữ lịch sử lớp học</li>
              </ul>
              <button onClick={onLogin} className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
                Dùng thử 7 ngày
              </button>
            </div>

            {/* School Plan */}
            <div className="border border-slate-200 rounded-2xl p-8 flex flex-col hover:border-indigo-300 transition-colors">
              <div className="mb-4">
                <span className="text-sm font-bold uppercase tracking-wider text-slate-500">Trường học</span>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">Liên hệ</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 size={18} className="text-indigo-600"/> Tài khoản quản trị Admin</li>
                <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 size={18} className="text-indigo-600"/> Tích hợp API hệ thống</li>
                <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 size={18} className="text-indigo-600"/> Đào tạo & Hỗ trợ 24/7</li>
              </ul>
              <button className="w-full py-3 rounded-xl font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition">
                Liên hệ tư vấn
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Giáo viên nói gì về chúng tôi?</h2>
            <p className="text-slate-600 text-lg">Sự hài lòng của thầy cô là động lực phát triển của AutoGrade</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                 <div className="flex gap-1 text-amber-400 mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                 </div>
                 <p className="text-slate-700 mb-6 italic leading-relaxed">
                    <Quote className="inline text-indigo-200 mb-2 mr-1" size={20}/>
                    Từ ngày dùng AutoGrade, tôi tiết kiệm được 2 tiếng mỗi ngày. Không còn phải ngồi dò từng câu trắc nghiệm nữa, AI chấm cực nhanh và chính xác.
                 </p>
                 <div className="flex items-center gap-4">
                    <img src="https://i.pravatar.cc/100?img=32" className="w-12 h-12 rounded-full ring-2 ring-indigo-50" alt="Teacher" />
                    <div>
                       <p className="font-bold text-slate-900">Cô Minh Thu</p>
                       <p className="text-sm text-slate-500">GV Toán, THPT Chuyên Hà Nội</p>
                    </div>
                 </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                 <div className="flex gap-1 text-amber-400 mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                 </div>
                 <p className="text-slate-700 mb-6 italic leading-relaxed">
                    <Quote className="inline text-indigo-200 mb-2 mr-1" size={20}/>
                    Tính năng tạo đề thi thật sự ấn tượng. Chỉ cần nhập chủ đề, tôi có ngay một đề kiểm tra 15 phút chất lượng để ôn tập cho học sinh.
                 </p>
                 <div className="flex items-center gap-4">
                    <img src="https://i.pravatar.cc/100?img=11" className="w-12 h-12 rounded-full ring-2 ring-indigo-50" alt="Teacher" />
                    <div>
                       <p className="font-bold text-slate-900">Thầy Tuấn Anh</p>
                       <p className="text-sm text-slate-500">Trung tâm Luyện thi Star</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4 text-white">
              <BrainCircuit size={24} />
              <span className="text-lg font-bold">AutoGrade AI</span>
            </div>
            <p className="text-sm text-slate-400">Giải pháp công nghệ giáo dục hàng đầu Việt Nam.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Sản phẩm</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Chấm thi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tạo đề thi</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Bảng giá</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Công ty</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Về chúng tôi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Liên hệ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Đăng ký nhận tin</h4>
            <div className="flex gap-2">
              <input type="email" placeholder="Email của bạn" className="bg-slate-800 border-none rounded-lg px-3 py-2 w-full focus:ring-1 focus:ring-indigo-500 text-sm" />
              <button className="bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 font-medium">Gửi</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
