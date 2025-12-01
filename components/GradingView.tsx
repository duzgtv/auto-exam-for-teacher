
import React, { useState, useRef, useEffect } from 'react';
import { GradingResult } from '../types';
import { gradeExamImage } from '../services/geminiService';
import { UploadCloud, Camera, Loader2, AlertCircle, FileText, CheckCircle2, X, RefreshCw } from 'lucide-react';

export interface BatchResultItem {
  result: GradingResult;
  image: string;
  fileName: string;
}

interface GradingViewProps {
  onGradingComplete: (results: BatchResultItem[]) => void;
}

const GradingView: React.FC<GradingViewProps> = ({ onGradingComplete }) => {
  const [isGrading, setIsGrading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Camera State
  const [showCamera, setShowCamera] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Clean up stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const startCamera = async () => {
    try {
      setError(null);
      // Try to get max resolution (4K if available)
      const constraints: MediaStreamConstraints = {
        video: { 
          facingMode: facingMode,
          width: { ideal: 4096 }, 
          height: { ideal: 2160 }
        }
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      setShowCamera(true);
      
      // Wait for video element to render
      setTimeout(() => {
        if (videoRef.current) {
          // Cast stream to any or MediaProvider to avoid TS error
          videoRef.current.srcObject = stream as MediaProvider;
        }
      }, 100);

    } catch (err: any) {
      console.error("Camera Error:", err);
      // Fallback for some devices
      try {
          const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
          streamRef.current = fallbackStream;
          setShowCamera(true);
          if (videoRef.current) {
            videoRef.current.srcObject = fallbackStream as MediaProvider;
          }
      } catch (e) {
          setError("Không thể truy cập máy ảnh. Vui lòng cấp quyền hoặc sử dụng nút 'Chọn ảnh bài thi'.");
      }
    }
  };

  const switchCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    stopCamera();
    setTimeout(() => {
        startCamera(); 
    }, 200);
  };

  // Effect to trigger camera restart when facingMode changes IF camera is already trying to show
  useEffect(() => {
    if (showCamera && !streamRef.current) {
        startCamera();
    }
  }, [facingMode, showCamera]);


  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Set canvas dimensions to match video stream
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], `photo_${Date.now()}.jpg`, { type: "image/jpeg" });
          stopCamera();
          processFiles([file]);
        }
      }, 'image/jpeg', 0.9);
    }
  };

  const processFiles = async (files: File[]) => {
    if (files.length === 0) return;

    const validFiles = files.filter(f => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      setError("Vui lòng chỉ tải lên tệp hình ảnh.");
      return;
    }

    setIsGrading(true);
    setError(null);
    setProgress({ current: 0, total: validFiles.length });

    const results: BatchResultItem[] = [];
    const errors: string[] = [];

    for (let i = 0; i < validFiles.length; i++) {
      const file = validFiles[i];
      try {
        const imageUrl = URL.createObjectURL(file);
        const result = await gradeExamImage(file);
        
        results.push({
          result,
          image: imageUrl,
          fileName: file.name
        });
      } catch (err: any) {
        console.error(`Error grading file ${file.name}:`, err);
        errors.push(`${file.name}: ${err.message || "Lỗi không xác định"}`);
      }
      
      setProgress(prev => ({ ...prev, current: i + 1 }));
    }

    setIsGrading(false);

    if (results.length > 0) {
      if (errors.length > 0) {
          console.warn("Some files failed to grade:", errors);
          setError(`Đã chấm xong ${results.length} bài. Có ${errors.length} bài bị lỗi.`);
          setTimeout(() => onGradingComplete(results), 2000);
      } else {
          onGradingComplete(results);
      }
    } else {
      setError(errors[0] || "Không thể chấm bất kỳ bài nào. Vui lòng thử lại.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    processFiles(files);
  };

  return (
    <div className="max-w-3xl mx-auto text-center animate-in fade-in duration-500">
      
      {/* Camera Overlay */}
      {showCamera && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
            <div className="flex justify-between items-center p-4 bg-black/50 text-white absolute top-0 left-0 right-0 z-10">
                <button onClick={stopCamera} className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700">
                    <X size={24} />
                </button>
                <span className="font-semibold">Chụp ảnh đề thi</span>
                <button onClick={switchCamera} className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700">
                    <RefreshCw size={24} />
                </button>
            </div>
            
            <div className="flex-1 relative flex items-center justify-center bg-black overflow-hidden">
                 <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted
                    className="w-full h-full object-cover"
                 />
                 {/* Grid guide */}
                 <div className="absolute inset-0 pointer-events-none border-2 border-white/20 flex">
                     <div className="flex-1 border-r border-white/20"></div>
                     <div className="flex-1"></div>
                 </div>
                 <div className="absolute bottom-24 left-0 right-0 text-center pointer-events-none">
                     <p className="text-white/80 text-sm bg-black/40 inline-block px-3 py-1 rounded">
                        Giữ camera song song với giấy thi
                     </p>
                 </div>
            </div>

            <div className="p-8 bg-black text-center flex justify-center pb-12">
                <button 
                    onClick={capturePhoto}
                    className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center bg-white/20 active:bg-white/50 transition-all"
                >
                    <div className="w-16 h-16 bg-white rounded-full"></div>
                </button>
            </div>
            <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-8 mb-6">
        <div className="mb-8">
           <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
              <FileText size={40} />
           </div>
           <h2 className="text-3xl font-bold text-gray-800 mb-3">Chấm thi & Giải đề Tự động</h2>
           <p className="text-gray-600 max-w-lg mx-auto">
             Tải lên một hoặc <strong>nhiều ảnh</strong> bài thi cùng lúc. AI sẽ tự động đọc, giải đề và chấm điểm cho cả lớp học.
           </p>
        </div>

        {!isGrading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Upload Button */}
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-indigo-200 rounded-2xl bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-400 transition-all group hover:shadow-md"
                >
                    <UploadCloud size={56} className="text-indigo-500 mb-4 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-indigo-700 text-xl">Chọn ảnh bài thi</span>
                    <span className="text-indigo-500 text-sm mt-2">Hỗ trợ chọn nhiều file (JPG, PNG)</span>
                </button>

                {/* Camera Button */}
                <button 
                    onClick={startCamera}
                    className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-emerald-200 rounded-2xl bg-emerald-50 hover:bg-emerald-100 hover:border-emerald-400 transition-all group hover:shadow-md"
                >
                    <Camera size={56} className="text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-emerald-700 text-xl">Chụp ảnh</span>
                    <span className="text-emerald-500 text-sm mt-2">Mở máy ảnh trực tiếp</span>
                </button>
            </div>
        ) : (
            <div className="py-12 px-6 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center justify-center mb-6 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-600">
                            {Math.round((progress.current / progress.total) * 100)}%
                        </span>
                    </div>
                    <Loader2 size={64} className="text-blue-600 animate-spin opacity-20" />
                    <div className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Đang chấm bài {progress.current} / {progress.total}
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                    AI đang phân tích từng bài làm để tìm câu trả lời và chấm điểm...
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-300 mb-1 max-w-md mx-auto">
                    <div 
                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out" 
                        style={{ width: `${(progress.current / progress.total) * 100}%` }}
                    ></div>
                </div>
            </div>
        )}

        <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            multiple // Allow multiple files
            className="hidden" 
        />

        {error && !isGrading && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-center gap-3 text-red-700 animate-in slide-in-from-top-2">
                <AlertCircle className="shrink-0" />
                <p>{error}</p>
            </div>
        )}
      </div>
      
      <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
          <span className="flex items-center gap-1"><CheckCircle2 size={14}/> Độ chính xác cao</span>
          <span className="flex items-center gap-1"><CheckCircle2 size={14}/> Giải thích chi tiết</span>
          <span className="flex items-center gap-1"><CheckCircle2 size={14}/> Chấm hàng loạt</span>
      </div>
    </div>
  );
};

export default GradingView;
