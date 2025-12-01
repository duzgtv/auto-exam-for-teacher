
import React, { useState } from 'react';
import { GradingResult, GradedQuestion } from '../types';
import { BatchResultItem } from './GradingView';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';
import { CheckCircle, XCircle, RotateCcw, Download, Lightbulb, Users, User, FileText, Camera, BarChart3, FileSpreadsheet, AlertTriangle } from 'lucide-react';

interface ResultsReportProps {
  results: BatchResultItem[];
  onReset: () => void;
}

type ViewMode = 'stats' | 'detail';

const ResultsReport: React.FC<ResultsReportProps> = ({ results, onReset }) => {
  // If multiple files, default to stats view. If single file, default to detail view.
  const [viewMode, setViewMode] = useState<ViewMode>(results.length > 1 ? 'stats' : 'detail');
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const currentItem = results[selectedIndex];
  const result = currentItem?.result;
  const examImage = currentItem?.image;

  // --- Derived Data for Detail View ---
  const detailChartData = result ? [
    { name: 'Đúng', value: result.rawScore },
    { name: 'Sai/Khác', value: result.totalQuestions - result.rawScore },
  ] : [];
  
  const COLORS = ['#10B981', '#EF4444'];

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-emerald-600';
    if (score >= 6.5) return 'text-indigo-600';
    if (score >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  // --- Derived Data for Class Stats ---
  const averageScore = Math.round(results.reduce((acc, item) => acc + item.result.score, 0) / results.length * 10) / 10;
  const sortedResults = [...results].sort((a, b) => b.result.score - a.result.score);
  const highestScore = sortedResults.length > 0 ? sortedResults[0].result.score : 0;

  // Calculate Distribution for Bar Chart
  const distributionData = [
    { name: '0-4 (Yếu)', count: 0, fill: '#EF4444' },
    { name: '4-6.5 (TB)', count: 0, fill: '#EAB308' },
    { name: '6.5-8 (Khá)', count: 0, fill: '#6366F1' },
    { name: '8-10 (Giỏi)', count: 0, fill: '#10B981' },
  ];

  results.forEach(item => {
    const s = item.result.score;
    if (s < 4) distributionData[0].count++;
    else if (s < 6.5) distributionData[1].count++;
    else if (s < 8) distributionData[2].count++;
    else distributionData[3].count++;
  });

  const handleExportCSV = () => {
    const headers = ["STT,Tên học sinh,Điểm số,Số câu đúng,Tổng câu hỏi,File ảnh"];
    const rows = results.map((item, idx) => {
      return `${idx + 1},"${item.result.studentName}",${item.result.score},${item.result.rawScore},${item.result.totalQuestions},"${item.fileName}"`;
    });

    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "ket_qua_cham_thi.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Top Navigation / Header */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap items-center justify-between border border-indigo-100">
          <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Users size={24} />
              </div>
              <div>
                  <h3 className="font-bold text-gray-800">
                      {results.length > 1 ? `Lớp học (${results.length} bài)` : 'Kết quả chấm thi'}
                  </h3>
                  <p className="text-sm text-gray-500">AutoGrade AI</p>
              </div>
          </div>

          {results.length > 1 && (
            <div className="flex items-center gap-2 mt-4 sm:mt-0">
                <button 
                    onClick={() => setViewMode('stats')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                        viewMode === 'stats' 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'bg-white text-gray-600 hover:bg-gray-50 border'
                    }`}
                >
                    <BarChart3 size={18} /> Tổng quan & Đồ thị
                </button>
                <button 
                    onClick={() => setViewMode('detail')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                        viewMode === 'detail' 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'bg-white text-gray-600 hover:bg-gray-50 border'
                    }`}
                >
                    <User size={18} /> Chi tiết từng em
                </button>
            </div>
          )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-180px)] min-h-[600px]">
        
        {/* Sidebar List (Always visible if > 1 result) */}
        {results.length > 1 && (
            <div className="lg:col-span-3 bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-full">
                <div className="p-4 bg-gray-50 border-b border-gray-200 font-semibold text-gray-700 flex justify-between items-center">
                    <span>Danh sách</span>
                    <span className="text-xs bg-gray-200 px-2 py-1 rounded-full text-gray-600">{results.length}</span>
                </div>
                <div className="overflow-y-auto flex-1 p-2 space-y-2">
                    {results.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                setSelectedIndex(idx);
                                setViewMode('detail');
                            }}
                            className={`w-full text-left p-3 rounded-lg flex items-center justify-between transition-all ${
                                idx === selectedIndex && viewMode === 'detail'
                                ? 'bg-indigo-50 border-indigo-200 shadow-sm ring-1 ring-indigo-300' 
                                : 'hover:bg-gray-50 border border-transparent'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                                    getScoreColor(item.result.score).replace('text-', 'bg-').replace('600', '500')
                                }`}>
                                    {idx + 1}
                                </div>
                                <div className="truncate max-w-[120px]">
                                    <div className="font-medium text-gray-800 text-sm truncate">{item.result.studentName}</div>
                                    <div className="text-xs text-gray-500 truncate">{item.fileName}</div>
                                </div>
                            </div>
                            <div className={`font-bold ${getScoreColor(item.result.score)}`}>
                                {item.result.score}
                            </div>
                        </button>
                    ))}
                </div>
                <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <button 
                        onClick={onReset}
                        className="w-full py-2 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
                    >
                        <RotateCcw size={16} className="inline mr-2" /> Chấm bài mới
                    </button>
                </div>
            </div>
        )}

        {/* Main Content Area */}
        <div className={`${results.length > 1 ? 'lg:col-span-9' : 'lg:col-span-12'} h-full overflow-y-auto pr-1`}>
            
            {/* MODE: STATS DASHBOARD */}
            {viewMode === 'stats' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
                    {/* Summary Cards */}
                    <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="text-sm text-gray-500 uppercase font-bold mb-1">Sĩ số</div>
                            <div className="text-3xl font-bold text-gray-800">{results.length}</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="text-sm text-gray-500 uppercase font-bold mb-1">Điểm TB</div>
                            <div className={`text-3xl font-bold ${getScoreColor(averageScore)}`}>{averageScore}</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="text-sm text-gray-500 uppercase font-bold mb-1">Cao nhất</div>
                            <div className="text-3xl font-bold text-emerald-600">{highestScore}</div>
                        </div>
                         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center">
                            <button 
                                onClick={handleExportCSV}
                                className="flex flex-col items-center gap-2 text-indigo-600 hover:text-indigo-800 transition"
                            >
                                <div className="p-2 bg-indigo-50 rounded-full">
                                    <FileSpreadsheet size={24} />
                                </div>
                                <span className="font-bold text-sm">Xuất Excel / CSV</span>
                            </button>
                        </div>
                    </div>

                    {/* Score Distribution Chart */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md h-96 flex flex-col">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <BarChart3 size={20} className="text-indigo-500"/>
                            Phổ điểm lớp học
                        </h3>
                        <div className="flex-1 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={distributionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                                    <Tooltip 
                                        cursor={{fill: 'transparent'}}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="count" name="Số lượng" radius={[4, 4, 0, 0]}>
                                        {distributionData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Students */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md">
                         <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <User size={20} className="text-emerald-500"/>
                            Top học sinh xuất sắc
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {sortedResults.slice(0, 6).map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className="font-bold text-gray-400">#{idx + 1}</div>
                                        <div className="font-medium text-gray-800">{item.result.studentName}</div>
                                    </div>
                                    <div className="font-bold text-emerald-600">{item.result.score} đ</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* MODE: DETAIL VIEW */}
            {viewMode === 'detail' && result && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full animate-in slide-in-from-right-4 duration-300">
                    {/* Detail Left: Score & Chart */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-xl shadow-md p-6 text-center border-t-4 border-indigo-500">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <User size={20} className="text-indigo-500"/>
                                <h2 className="text-xl font-bold text-gray-800">{result.studentName}</h2>
                            </div>
                            
                            <div className="my-6 flex items-center justify-center">
                                <div className="relative w-40 h-40 flex items-center justify-center">
                                    <div className={`text-5xl font-black ${getScoreColor(result.score)}`}>
                                        {result.score}
                                    </div>
                                    <span className="absolute bottom-8 text-xs text-gray-400 uppercase font-semibold">Điểm số</span>
                                </div>
                            </div>

                            <p className="text-gray-600 italic mb-4 text-sm px-2">"{result.feedback}"</p>
                            
                            <div className="flex justify-center gap-4 text-sm font-medium text-gray-600 bg-gray-50 p-3 rounded-lg">
                                <span className="flex items-center gap-1"><CheckCircle size={16} className="text-emerald-500"/> {result.rawScore} Đúng</span>
                                <span className="flex items-center gap-1"><XCircle size={16} className="text-red-500"/> {result.totalQuestions - result.rawScore} Sai</span>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-md p-6 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                <Pie
                                    data={detailChartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={70}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {detailChartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip />
                                <Legend verticalAlign="bottom" height={36}/>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                         
                        {/* Only show Reset button here if standalone (no list) */}
                        {results.length === 1 && (
                            <button 
                                onClick={onReset}
                                className="w-full py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 transition flex items-center justify-center gap-2 shadow-lg"
                            >
                                <RotateCcw size={20} /> Chấm bài tiếp theo
                            </button>
                        )}
                    </div>

                    {/* Detail Right: Question List */}
                    <div className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-[800px]">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                <FileText size={18} className="text-indigo-500"/>
                                Chi tiết bài làm
                            </h3>
                            <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded border">{result.totalQuestions} câu hỏi</span>
                        </div>
                        
                        <div className="overflow-y-auto p-4 flex-1 bg-gray-50/50">
                            <div className="grid grid-cols-1 gap-4">
                                {result.details.map((q: GradedQuestion, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`p-4 rounded-lg border shadow-sm transition-all hover:shadow-md bg-white ${
                                            q.correctAnswer === "N/A" 
                                              ? 'border-l-4 border-l-gray-300 border-gray-100' // Neutral style for N/A
                                              : q.isCorrect 
                                                ? 'border-l-4 border-l-emerald-500 border-gray-100' 
                                                : 'border-l-4 border-l-red-500 border-gray-100'
                                        }`}
                                    >
                                        <div className="flex items-start gap-3 mb-3">
                                            <div className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm border ${
                                                q.correctAnswer === "N/A"
                                                  ? 'bg-gray-100 text-gray-500 border-gray-300'
                                                  : q.isCorrect 
                                                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                                                    : 'bg-red-50 text-red-600 border-red-200'
                                            }`}>
                                                {q.questionNumber}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-700">
                                                    <span className="text-gray-400 mr-2">Câu hỏi:</span>
                                                    {q.snippet}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-lg mb-3 border border-slate-100">
                                            <div>
                                                <div className="text-xs text-slate-500 uppercase mb-1 font-semibold">Học sinh chọn</div>
                                                <div className={`font-bold text-lg flex items-center gap-2 ${
                                                    q.correctAnswer === "N/A" 
                                                      ? 'text-gray-600' 
                                                      : q.isCorrect ? 'text-emerald-600' : 'text-red-600'
                                                }`}>
                                                    {q.studentAnswer || "—"}
                                                    {q.correctAnswer !== "N/A" && (q.isCorrect ? <CheckCircle size={16} /> : <XCircle size={16} />)}
                                                </div>
                                            </div>
                                            <div className="relative">
                                                <div className="absolute left-0 top-2 bottom-2 w-px bg-slate-200"></div>
                                                <div className="pl-4">
                                                    <div className="text-xs text-slate-500 uppercase mb-1 font-semibold">Đáp án đúng</div>
                                                    {q.correctAnswer === "N/A" ? (
                                                        <div className="flex items-center gap-2 text-sm text-gray-400 italic font-medium pt-1">
                                                            <AlertTriangle size={14}/> Không xác định
                                                        </div>
                                                    ) : (
                                                        <div className="font-bold text-lg text-indigo-600">
                                                            {q.correctAnswer}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {q.explanation && (
                                            <div className="flex items-start gap-2 text-sm text-gray-600 bg-indigo-50/50 p-3 rounded border border-indigo-100/50">
                                                <Lightbulb size={16} className="text-amber-500 shrink-0 mt-0.5" />
                                                <p className="leading-relaxed">{q.explanation}</p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 border-t border-gray-200 bg-white">
                            <p className="text-xs font-bold text-gray-400 uppercase mb-2 flex items-center gap-1">
                                <Camera size={12}/> Ảnh bài làm
                            </p>
                            <div className="h-32 w-full overflow-hidden rounded-lg border border-gray-200 relative group bg-black">
                                <img src={examImage} alt="Exam Paper" className="w-full h-full object-contain opacity-80 group-hover:opacity-60 transition" />
                                <a href={examImage} target="_blank" rel="noreferrer" className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition z-10">
                                    <span className="bg-white/90 text-gray-800 px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 hover:bg-white">
                                        <Download size={16} /> Xem ảnh gốc
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ResultsReport;
