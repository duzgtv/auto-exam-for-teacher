import React, { useState } from 'react';
import { ExamConfig, QuestionKey } from '../types';
import { Plus, Trash2, Save, ArrowRight } from 'lucide-react';

interface KeySetupProps {
  onSave: (config: ExamConfig) => void;
}

const KeySetup: React.FC<KeySetupProps> = ({ onSave }) => {
  const [title, setTitle] = useState("Bài kiểm tra 15 phút");
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [keys, setKeys] = useState<QuestionKey[]>(
    Array.from({ length: 5 }, (_, i) => ({ questionNumber: i + 1, correctOption: 'A' }))
  );

  const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const count = parseInt(e.target.value) || 0;
    setQuestionCount(count);
    
    // Resize keys array while preserving existing data
    const newKeys = Array.from({ length: count }, (_, i) => {
      const existing = keys.find(k => k.questionNumber === i + 1);
      return existing || { questionNumber: i + 1, correctOption: 'A' };
    });
    setKeys(newKeys);
  };

  const handleOptionChange = (qNum: number, option: string) => {
    setKeys(prev => prev.map(k => k.questionNumber === qNum ? { ...k, correctOption: option } : k));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keys.length === 0) return;
    onSave({
      title,
      totalQuestions: keys.length,
      answerKey: keys
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
           <Save size={24} />
        </div>
        Thiết lập Đáp án
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tên bài thi</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            placeholder="Ví dụ: Kiểm tra Toán chương 1"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng câu hỏi</label>
          <input
            type="number"
            min="1"
            max="100"
            value={questionCount}
            onChange={handleCountChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Chọn đáp án đúng</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-2">
            {keys.map((key) => (
              <div key={key.questionNumber} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="font-medium text-gray-600 w-8">#{key.questionNumber}</span>
                <div className="flex gap-1">
                  {['A', 'B', 'C', 'D'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleOptionChange(key.questionNumber, opt)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                        key.correctOption === opt
                          ? 'bg-indigo-600 text-white shadow-md scale-105'
                          : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold shadow-lg shadow-indigo-200 transition-all active:scale-95"
          >
            Lưu & Tiếp tục <ArrowRight size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default KeySetup;