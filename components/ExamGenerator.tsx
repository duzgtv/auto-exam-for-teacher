
import React, { useState } from 'react';
import { generateExam } from '../services/geminiService';
import { GeneratedExam } from '../types';
import { BookOpen, Wand2, Loader2, Printer, Copy, Check, FileDown } from 'lucide-react';

const ExamGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [grade, setGrade] = useState('Lớp 10');
  const [difficulty, setDifficulty] = useState('Trung bình');
  const [count, setCount] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [exam, setExam] = useState<GeneratedExam | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    try {
      const result = await generateExam(topic, grade, difficulty, count);
      setExam(result);
      setShowAnswers(false);
    } catch (error) {
      alert("Lỗi khi tạo đề: " + error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    if (!exam) return;
    let text = `ĐỀ THI: ${exam.topic.toUpperCase()}\n`;
    text += `Trình độ: ${exam.gradeLevel} - Độ khó: ${exam.difficulty}\n\n`;
    
    exam.questions.forEach((q, idx) => {
      text += `Câu ${idx + 1}: ${q.text}\n`;
      q.options.forEach(opt => {
        text += `${opt.label}. ${opt.content}\n`;
      });
      text += '\n';
    });

    text += '\n--- ĐÁP ÁN ---\n';
    exam.questions.forEach((q, idx) => {
      text += `${idx + 1}.${q.correctAnswer}  `;
    });

    navigator.clipboard.writeText(text);
    alert("Đã sao chép nội dung đề thi!");
  };

  const handleExportWord = () => {
    if (!exam) return;

    const content = `
      <!DOCTYPE html>
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>${exam.topic}</title>
        <style>
          body { font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.3; }
          h1 { font-size: 16pt; font-weight: bold; text-align: center; text-transform: uppercase; margin-bottom: 10px; }
          .header-info { text-align: center; font-style: italic; color: #555; margin-bottom: 20px; }
          .question-block { margin-bottom: 15px; page-break-inside: avoid; }
          .q-text { font-weight: bold; margin-bottom: 5px; }
          .options { margin-left: 20px; }
          .option-item { margin-bottom: 3px; }
          .answer-section { margin-top: 30px; page-break-before: always; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #000; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; text-align: center; }
        </style>
      </head>
      <body>
        <h1>ĐỀ THI: ${exam.topic.toUpperCase()}</h1>
        <div class="header-info">
          <p>Trình độ: ${exam.gradeLevel} - Độ khó: ${exam.difficulty} - Thời gian: ${count} phút</p>
        </div>
        
        <div class="content">
          ${exam.questions.map((q, idx) => `
            <div class="question-block">
              <div class="q-text">Câu ${idx + 1}: ${q.text}</div>
              <div class="options">
                ${q.options.map(opt => `
                  <div class="option-item"><b>${opt.label}.</b> ${opt.content}</div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="answer-section">
          <h2 style="text-align: center;">ĐÁP ÁN & GIẢI THÍCH CHI TIẾT</h2>
          <table>
            <thead>
              <tr>
                <th style="width: 50px;">Câu</th>
                <th style="width: 80px;">Đáp án</th>
                <th>Giải thích</th>
              </tr>
            </thead>
            <tbody>
              ${exam.questions.map((q, idx) => `
                <tr>
                  <td style="text-align: center;">${idx + 1}</td>
                  <td style="text-align: center;"><b>${q.correctAnswer}</b></td>
                  <td>${q.explanation}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${exam.topic.replace(/\s+/g, '_')}_DeThi.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      {/* Left Panel: Controls */}
      <div className="lg:col-span-4 print:hidden">
        <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
          <div className="flex items-center gap-3 mb-6 text-indigo-600">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Wand2 size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Tạo Đề Thi</h2>
          </div>

          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Chủ đề / Môn học</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ví dụ: Lịch sử Việt Nam, Hàm số bậc 2..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lớp / Trình độ</label>
                <select 
                  value={grade} 
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  {[...Array(12)].map((_, i) => (
                    <option key={i} value={`Lớp ${i + 1}`}>Lớp {i + 1}</option>
                  ))}
                  <option value="Đại học">Đại học</option>
                  <option value="IELTS">IELTS</option>
                  <option value="TOEIC">TOEIC</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Độ khó</label>
                <select 
                  value={difficulty} 
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Dễ">Dễ</option>
                  <option value="Trung bình">Trung bình</option>
                  <option value="Khó">Khó</option>
                  <option value="Rất khó">Rất khó</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng câu hỏi: {count}</label>
              <input 
                type="range" 
                min="5" 
                max="50" 
                step="5" 
                value={count} 
                onChange={(e) => setCount(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>5 câu</span>
                <span>50 câu</span>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-all disabled:opacity-70"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
              {isLoading ? 'Đang soạn đề...' : 'Tạo Đề Ngay'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100 text-sm text-blue-800">
            <p className="flex gap-2">
              <BookOpen size={16} className="shrink-0 mt-0.5"/>
              AI sẽ tự động soạn câu hỏi trắc nghiệm kèm đáp án và lời giải thích chi tiết.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel: Preview */}
      <div className="lg:col-span-8">
        {exam ? (
          <div className="bg-white shadow-lg rounded-xl overflow-hidden print:shadow-none print:w-full">
            {/* Toolbar */}
            <div className="bg-gray-50 p-4 border-b flex flex-wrap items-center justify-between gap-3 print:hidden">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowAnswers(!showAnswers)}
                  className={`px-3 py-1.5 rounded text-sm font-medium border transition ${
                    showAnswers ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {showAnswers ? 'Ẩn đáp án' : 'Hiện đáp án'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={handleExportWord} className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 text-white border border-indigo-600 rounded text-sm font-medium hover:bg-indigo-700 shadow-sm">
                   <FileDown size={16} /> Xuất Word
                </button>
                <button onClick={handleCopy} className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Copy size={16} /> Sao chép
                </button>
                <button onClick={handlePrint} className="flex items-center gap-1 px-3 py-1.5 bg-white border rounded text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Printer size={16} /> In / PDF
                </button>
              </div>
            </div>

            {/* Exam Content */}
            <div className="p-8 print:p-0">
              <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
                <h1 className="text-3xl font-bold text-gray-900 uppercase mb-2">{exam.topic}</h1>
                <div className="flex justify-center gap-6 text-gray-600 font-medium">
                  <span>Trình độ: {exam.gradeLevel}</span>
                  <span>Thời gian: {count} phút</span>
                  <span>Mã đề: {Math.floor(Math.random() * 900) + 100}</span>
                </div>
              </div>

              <div className="space-y-6">
                {exam.questions.map((q, idx) => (
                  <div key={idx} className="break-inside-avoid">
                    <p className="font-semibold text-gray-800 mb-2 text-lg">
                      <span className="text-indigo-600 mr-1">Câu {idx + 1}:</span> {q.text}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 ml-2">
                      {q.options.map((opt) => (
                        <div key={opt.label} className={`flex gap-2 py-1 px-2 rounded ${
                          showAnswers && opt.label === q.correctAnswer ? 'bg-emerald-100 font-semibold text-emerald-800' : ''
                        }`}>
                          <span className="font-bold text-gray-500 w-5">{opt.label}.</span>
                          <span className="text-gray-700">{opt.content}</span>
                        </div>
                      ))}
                    </div>
                    
                    {showAnswers && (
                      <div className="mt-3 ml-2 p-3 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-600">
                        <p className="font-bold text-emerald-600 flex items-center gap-1 mb-1">
                           <Check size={14}/> Đáp án đúng: {q.correctAnswer}
                        </p>
                        <p>
                          <span className="font-semibold text-gray-500">Giải thích:</span> {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Answer Key Table (Always at bottom for printing if hidden inline) */}
              <div className="mt-12 pt-6 border-t-2 border-gray-300 break-before-page">
                <h3 className="text-xl font-bold text-center mb-4 uppercase">Bảng Đáp Án</h3>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {exam.questions.map((q, idx) => (
                    <div key={idx} className="border border-gray-300 p-2 text-center rounded">
                      <div className="text-xs text-gray-500 mb-1">{idx + 1}</div>
                      <div className="font-bold text-gray-800">{q.correctAnswer}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-gray-400">
            {isLoading ? (
              <>
                <Loader2 size={48} className="animate-spin text-indigo-400 mb-4" />
                <p className="text-lg font-medium text-gray-600">Đang biên soạn câu hỏi...</p>
                <p className="text-sm">Vui lòng đợi trong giây lát</p>
              </>
            ) : (
              <>
                <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                   <FileDown size={40} className="text-gray-300" />
                </div>
                <p className="font-medium">Chưa có đề thi nào được tạo</p>
                <p className="text-sm max-w-xs text-center mt-2">Nhập thông tin bên trái và nhấn "Tạo Đề Ngay" để bắt đầu.</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamGenerator;
