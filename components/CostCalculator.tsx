
import React, { useState } from 'react';
import { Calculator, DollarSign, Users, Zap, Server, CheckCircle2, Info, Code2, Layers, Cpu, Layout, Globe, Briefcase, Cloud } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend } from 'recharts';

type Tab = 'operational' | 'development';

const CostCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('operational');

  // --- OPERATIONAL INPUTS ---
  const [students, setStudents] = useState(40);
  const [examsPerMonth, setExamsPerMonth] = useState(4);
  const [generatorUsage, setGeneratorUsage] = useState(10);
  
  // --- DEVELOPMENT CONSTANTS ---
  const HOURLY_RATE_JUNIOR = 15; // USD/hr
  const HOURLY_RATE_SENIOR = 45; // USD/hr
  const [hourlyRate, setHourlyRate] = useState(HOURLY_RATE_SENIOR);

  // --- OPERATIONAL FORMULA (Gemini 2.5 Flash) ---
  const INPUT_TOKENS = 1300;
  const OUTPUT_TOKENS = 4600; 
  
  const COST_PER_GRADE_USD = (INPUT_TOKENS / 1000000 * 0.075) + (OUTPUT_TOKENS / 1000000 * 0.30);
  const totalGradingRequests = students * examsPerMonth;
  
  // Free Tier Logic: 1500 requests per day
  const FREE_REQUESTS_PER_MONTH = 1500 * 30; // 45,000
  const isFreeTierEligible = totalGradingRequests < FREE_REQUESTS_PER_MONTH;
  
  const totalAiCostUSD = isFreeTierEligible ? 0 : (totalGradingRequests * COST_PER_GRADE_USD);
  const exchangeRate = 25000;
  const totalAiCostVND = Math.ceil(totalAiCostUSD * exchangeRate);

  const operationalChartData = [
    { name: 'Tuần 1', cost: totalAiCostVND / 4 },
    { name: 'Tuần 2', cost: (totalAiCostVND / 4) * 2 },
    { name: 'Tuần 3', cost: (totalAiCostVND / 4) * 3 },
    { name: 'Tuần 4', cost: totalAiCostVND },
  ];

  // --- DEVELOPMENT FEATURES BREAKDOWN ---
  const features = [
    { name: 'UI/UX & Landing Page', hours: 24, icon: <Layout size={18} />, desc: 'Thiết kế responsive, dark mode, animations' },
    { name: 'Core AI Engine (OMR)', hours: 32, icon: <Cpu size={18} />, desc: 'Tích hợp Gemini, Prompt Engineering, Xử lý ảnh' },
    { name: 'Camera & Canvas Logic', hours: 16, icon: <Zap size={18} />, desc: 'WebRTC, cắt ảnh, vẽ canvas thời gian thực' },
    { name: 'Dashboard System', hours: 20, icon: <Layers size={18} />, desc: 'Authentication giả lập, Sidebar, Routing' },
    { name: 'Data Visualization', hours: 12, icon: <BarChart size={18} />, desc: 'Biểu đồ Recharts, Phân tích dữ liệu, Xuất Excel' },
    { name: 'Infrastructure', hours: 8, icon: <Server size={18} />, desc: 'Vite config, TypeScript setup, Deployment scripts' },
  ];

  const totalHours = features.reduce((acc, f) => acc + f.hours, 0);
  const totalDevCost = totalHours * hourlyRate;
  
  const devChartData = features.map(f => ({
    name: f.name,
    value: f.hours * hourlyRate * exchangeRate
  }));

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 pb-12">
      <div className="bg-slate-900 rounded-2xl p-8 text-white mb-8 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-600 rounded-xl shadow-lg shadow-emerald-900/50">
              <Calculator size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Chi Phí & Định Giá</h1>
              <p className="text-slate-400 text-lg">
                Minh bạch hoàn toàn về chi phí vận hành hàng tháng và giá trị công nghệ.
              </p>
            </div>
          </div>
          
          <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
             <button
                onClick={() => setActiveTab('operational')}
                className={`px-4 py-2 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'operational' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
             >
                <Server size={16}/> Chi phí Vận hành
             </button>
             <button
                onClick={() => setActiveTab('development')}
                className={`px-4 py-2 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                  activeTab === 'development' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
             >
                <Code2 size={16}/> Giá trị Mã nguồn
             </button>
          </div>
        </div>
      </div>

      {/* --- TAB 1: OPERATIONAL COST --- */}
      {activeTab === 'operational' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-left-4">
           {/* Left: Inputs */}
           <div className="lg:col-span-4 space-y-6">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
               <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                 <Zap size={20} className="text-emerald-600"/> Quy mô sử dụng
               </h3>
               <div className="space-y-6">
                 <div>
                   <label className="flex justify-between text-sm font-medium text-slate-700 mb-2">
                     <span>Sĩ số học sinh</span><span className="text-emerald-600 font-bold">{students}</span>
                   </label>
                   <input type="range" min="10" max="1000" step="10" value={students} onChange={(e) => setStudents(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"/>
                 </div>
                 <div>
                   <label className="flex justify-between text-sm font-medium text-slate-700 mb-2">
                     <span>Bài thi / em / tháng</span><span className="text-emerald-600 font-bold">{examsPerMonth}</span>
                   </label>
                   <input type="range" min="1" max="50" value={examsPerMonth} onChange={(e) => setExamsPerMonth(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"/>
                 </div>
                 
                 <div className="pt-4 border-t border-slate-100">
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Tổng lượt chấm/tháng:</span>
                        <span className="font-bold text-slate-800">{totalGradingRequests.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Hạn mức Free (Gemini):</span>
                        <span className="font-bold text-slate-800">45,000</span>
                    </div>
                 </div>
               </div>
             </div>
             
             <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-900 text-sm flex gap-3">
                 <Cloud className="shrink-0 text-blue-600" size={20} />
                 <div>
                     <h4 className="font-bold mb-1">Hosting Miễn Phí</h4>
                     <p>Nếu deploy lên <strong>Vercel</strong> hoặc <strong>Netlify</strong>, chi phí server hàng tháng của bạn là <strong>0đ</strong>.</p>
                 </div>
             </div>
           </div>

           {/* Right: Cloud Costs */}
           <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Server Cost */}
                 <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
                    <div className="p-3 bg-slate-100 text-slate-600 rounded-full mb-3"><Server size={24}/></div>
                    <h3 className="text-slate-500 font-medium uppercase text-xs tracking-wider mb-1">Chi phí Server / Web</h3>
                    <div className="text-3xl font-extrabold text-slate-900 mb-2">0 <span className="text-sm font-medium text-slate-400">VNĐ</span></div>
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">Gói Hobby (Free)</span>
                 </div>

                 {/* AI Cost */}
                 <div className={`p-6 rounded-2xl border-2 transition-all relative overflow-hidden flex flex-col items-center text-center ${isFreeTierEligible ? 'bg-white border-emerald-500 shadow-md' : 'bg-white border-indigo-500 shadow-md'}`}>
                    {isFreeTierEligible && <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase">Miễn phí</div>}
                    <div className={`p-3 rounded-full mb-3 ${isFreeTierEligible ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'}`}><Zap size={24}/></div>
                    <h3 className="text-slate-500 font-medium uppercase text-xs tracking-wider mb-1">Chi phí AI (Gemini)</h3>
                    <div className={`text-3xl font-extrabold mb-2 ${isFreeTierEligible ? 'text-emerald-600' : 'text-indigo-600'}`}>
                       {totalAiCostVND.toLocaleString()} <span className="text-sm font-medium text-slate-400">VNĐ</span>
                    </div>
                    {isFreeTierEligible ? (
                        <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold">Đang dùng Gói Free</span>
                    ) : (
                        <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">Pay-as-you-go</span>
                    )}
                 </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                 <h4 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wide flex justify-between">
                     <span>Dự báo dòng tiền</span>
                     <span className="text-slate-400 font-normal normal-case">Đơn vị: VNĐ</span>
                 </h4>
                 <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={operationalChartData}>
                        <defs>
                            <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(val) => val >= 1000000 ? `${val/1000000}tr` : `${val/1000}k`} />
                        <Tooltip 
                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                            formatter={(value: number) => [`${Math.ceil(value).toLocaleString()} đ`, 'Chi phí tích lũy']} 
                        />
                        <Area type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCost)" />
                        </AreaChart>
                    </ResponsiveContainer>
                 </div>
                 <p className="text-xs text-slate-500 mt-4 text-center italic">
                     *Chi phí thực tế có thể thay đổi tùy thuộc vào độ dài đề thi và độ phức tạp của hình ảnh.
                 </p>
              </div>
           </div>
        </div>
      )}

      {/* --- TAB 2: DEVELOPMENT VALUE --- */}
      {activeTab === 'development' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in slide-in-from-right-4">
           {/* Left: Settings */}
           <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                     <Users size={20} className="text-indigo-600"/> Cấu hình nhân sự
                  </h3>
                  
                  <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Mức lương lập trình viên (USD/giờ)</label>
                        <select 
                           value={hourlyRate}
                           onChange={(e) => setHourlyRate(Number(e.target.value))}
                           className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-indigo-500 font-medium"
                        >
                           <option value={15}>$15/h - Junior / Freelancer (Việt Nam)</option>
                           <option value={30}>$30/h - Mid-level Dev</option>
                           <option value={45}>$45/h - Senior Dev / Studio nhỏ</option>
                           <option value={80}>$80/h - Global Agency (Mỹ/Âu)</option>
                        </select>
                     </div>
                     <div className="p-4 bg-indigo-50 rounded-lg text-sm text-indigo-800 border border-indigo-100">
                        <p className="mb-2 font-bold">Tổng thời gian ước tính: {totalHours} giờ</p>
                        <p>Dựa trên độ phức tạp của các tính năng: AI Integration, Real-time Camera, Data Visualization và Responsive Design.</p>
                     </div>
                  </div>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg">
                 <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Tổng giá trị dự án</h3>
                 <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300 mb-2">
                    ${totalDevCost.toLocaleString()}
                 </div>
                 <div className="text-xl text-slate-300 font-medium border-t border-slate-700 pt-2 mt-2">
                    ≈ {(totalDevCost * exchangeRate).toLocaleString()} VNĐ
                 </div>
                 <p className="text-xs text-slate-500 mt-4 italic">
                    *Đây là số tiền bạn đã tiết kiệm được nhờ sử dụng AI để tạo ra ứng dụng này thay vì thuê ngoài.
                 </p>
              </div>
           </div>

           {/* Right: Breakdown */}
           <div className="lg:col-span-8 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                 <h3 className="font-bold text-slate-800 mb-6">Chi tiết các hạng mục công việc</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {features.map((item, idx) => (
                       <div key={idx} className="p-4 rounded-lg border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 transition-colors group">
                          <div className="flex justify-between items-start mb-2">
                             <div className="flex items-center gap-2 font-bold text-slate-700 group-hover:text-indigo-700">
                                <div className="p-1.5 bg-slate-100 rounded text-slate-500 group-hover:bg-white group-hover:text-indigo-600">{item.icon}</div>
                                {item.name}
                             </div>
                             <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">{item.hours}h</span>
                          </div>
                          <p className="text-xs text-slate-500 pl-9">{item.desc}</p>
                          <div className="mt-2 pl-9 text-sm font-bold text-slate-900">
                             ${(item.hours * hourlyRate).toLocaleString()}
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Chart */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-80">
                 <h4 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wide">Phân bổ ngân sách (VNĐ)</h4>
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={devChartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                       <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                       <XAxis type="number" hide />
                       <YAxis dataKey="name" type="category" width={150} tick={{fontSize: 12}} />
                       <Tooltip formatter={(value: number) => [`${value.toLocaleString()} đ`, 'Chi phí']} />
                       <Bar dataKey="value" fill="#4f46e5" radius={[0, 4, 4, 0]}>
                          {devChartData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={['#6366f1', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#64748b'][index % 6]} />
                          ))}
                       </Bar>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CostCalculator;
