
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GradingResult, GradedQuestion, GeneratedExam } from "../types";

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Helper to clean JSON string from Markdown code blocks
const cleanJsonString = (text: string): string => {
  let clean = text.trim();
  // Remove ```json and ``` wrap
  if (clean.startsWith('```json')) {
    clean = clean.replace(/^```json/, '').replace(/```$/, '');
  } else if (clean.startsWith('```')) {
    clean = clean.replace(/^```/, '').replace(/```$/, '');
  }
  return clean.trim();
};

// Helper to normalize answers (e.g. "A." -> "A", "a" -> "A", "Student chose B" -> "B")
const normalizeAnswer = (raw: string | null | undefined): string => {
  if (!raw) return "NOT_FOUND";
  const clean = raw.toString().toUpperCase().trim();
  
  if (clean === "NOT_FOUND" || clean === "N/A" || clean === "INVALID") return "NOT_FOUND";

  // Extract the first valid letter A, B, C, D found
  const match = clean.match(/[A-D]/);
  return match ? match[0] : "NOT_FOUND";
};

export const gradeExamImage = async (
  imageFile: File
): Promise<GradingResult> => {
  // Fix: Ensure apiKey is a string to satisfy TypeScript
  const apiKey = process.env.API_KEY || '';
  if (!apiKey) console.warn("API Key is missing in process.env");
  
  const ai = new GoogleGenAI({ apiKey: apiKey });
  
  const base64Image = await fileToGenerativePart(imageFile);

  // Updated System Instruction: Strict OMR focus, Blank Paper Detection & Hallucination Prevention
  const systemInstruction = `
    You are an Optical Mark Recognition (OMR) and Exam Grading AI Specialist.
    
    YOUR MISSION:
    1. **OMR (Look)**: Identify the student's handwritten choice (Circle, Tick, Cross).
       - STRICT RULE: If a mark is Crossed Out (X) or Scratched, IGNORE IT. Look for the final valid selection.
       - If multiple valid marks exist for one question, marked as "INVALID".
    
    2. **VALIDATION (Check Options)**:
       - Look at the printed text. Does the question actually have options labeled A, B, C, D?
       - **CRITICAL**: If the image cuts off the options, or if this is an essay question (no A/B/C/D), set 'correctAnswer' to "N/A".
       - **DO NOT HALLUCINATE**: Do NOT assign a 'correctAnswer' (like "B") if you don't see the text "B." on the paper.
    
    3. **SOLVER (Think)**: 
       - If options exist, read the question and solve it to find the 'correctAnswer'.
    
    OUTPUT RULES:
    - 'studentAnswer': "A", "B", "C", "D" or "NOT_FOUND" (if left blank).
    - 'correctAnswer': "A", "B", "C", "D" or "N/A" (if options are missing/unreadable).
  `;

  const prompt = `
    Analyze this exam paper image.
    
    Return a JSON object with this structure:
    {
      "studentName": "Name found on paper or 'Unknown'",
      "details": [
        {
          "questionNumber": 1,
          "snippet": "First few words of question...",
          "studentAnswer": "A", 
          "correctAnswer": "B", 
          "explanation": "Brief reason why B is correct."
        }
      ],
      "feedback": "General comment on performance."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Image
            }
          },
          { text: prompt }
        ]
      },
      config: {
        systemInstruction: systemInstruction,
        // Using thinking budget to allow AI to "reason" about visual corrections and solve problems
        thinkingConfig: { thinkingBudget: 4096 }, 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            studentName: { type: Type.STRING },
            feedback: { type: Type.STRING },
            details: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionNumber: { type: Type.INTEGER },
                  snippet: { type: Type.STRING },
                  studentAnswer: { type: Type.STRING, description: "Single letter A, B, C, D or NOT_FOUND" },
                  correctAnswer: { type: Type.STRING, description: "Single letter A, B, C, D or N/A" },
                  explanation: { type: Type.STRING }
                },
                required: ["questionNumber", "studentAnswer", "correctAnswer", "explanation"]
              }
            }
          },
          required: ["details", "studentName"]
        }
      }
    });

    let jsonText = response.text;
    if (!jsonText) throw new Error("No data returned from AI");

    jsonText = cleanJsonString(jsonText);
    const parsedData = JSON.parse(jsonText);
    
    let correctCount = 0;
    let attemptedCount = 0; // Track how many questions the student actually tried
    let validQuestionCount = 0; // Track questions that actually have a correct answer (not N/A)

    const finalDetails: GradedQuestion[] = [];

    if (parsedData.details && Array.isArray(parsedData.details)) {
      parsedData.details.forEach((item: any) => {
        // Strict normalization
        const studentAns = normalizeAnswer(item.studentAnswer);
        let correctAns = normalizeAnswer(item.correctAnswer);
        
        // Handle "N/A" explicitly from AI for correct answer
        if (item.correctAnswer === "N/A" || item.correctAnswer === "NOT_FOUND") {
            correctAns = "N/A";
        }

        let isCorrect = false;
        
        // Count as attempted if it's a valid letter
        if (['A', 'B', 'C', 'D'].includes(studentAns)) {
          attemptedCount++;
        }

        // Logic: Only mark correct if BOTH are valid letters and match
        if (['A', 'B', 'C', 'D'].includes(studentAns) && ['A', 'B', 'C', 'D'].includes(correctAns)) {
             isCorrect = (studentAns === correctAns);
        }

        // Only count towards the score denominator if the question was valid (had a key)
        if (correctAns !== "N/A") {
            validQuestionCount++;
            if (isCorrect) correctCount++;
        }

        finalDetails.push({
          questionNumber: item.questionNumber || 0,
          snippet: item.snippet || "Câu hỏi...",
          studentAnswer: studentAns === "NOT_FOUND" ? null : studentAns,
          correctAnswer: correctAns,
          isCorrect: isCorrect,
          explanation: item.explanation || "AI chưa cung cấp giải thích."
        });
      });
    }

    // BLANK PAPER DETECTION
    const totaldetected = finalDetails.length;
    if (totaldetected > 0 && attemptedCount === 0) {
       throw new Error("Không phát hiện bài làm (Ảnh đề thi trắng). Vui lòng tải lên ảnh đã có khoanh đáp án.");
    }

    // Sort details by question number
    finalDetails.sort((a, b) => a.questionNumber - b.questionNumber);

    // Score calculation based on VALID questions only
    const denominator = validQuestionCount > 0 ? validQuestionCount : (totaldetected || 1);
    const score = Math.round((correctCount / denominator) * 10 * 10) / 10; 

    return {
      studentName: parsedData.studentName || "Học sinh",
      score: score,
      rawScore: correctCount,
      totalQuestions: totaldetected, // Show total detected questions, even if some have no key
      details: finalDetails,
      feedback: parsedData.feedback || "Đã hoàn thành chấm."
    };

  } catch (error: any) {
    console.error("Grading failed:", error);
    if (error.message.includes("Không phát hiện bài làm")) {
        throw error;
    }
    throw new Error("Lỗi xử lý ảnh. Vui lòng thử lại với ảnh rõ nét hơn.");
  }
};

export const generateExam = async (
  topic: string,
  gradeLevel: string,
  difficulty: string,
  questionCount: number
): Promise<GeneratedExam> => {
  // Fix: Ensure apiKey is a string
  const apiKey = process.env.API_KEY || '';
  const ai = new GoogleGenAI({ apiKey: apiKey });

  const systemInstruction = `
    You are an expert Vietnamese teacher.
    Create a multiple-choice exam in JSON format.
  `;

  const prompt = `
    Create a ${questionCount}-question multiple-choice exam on:
    Topic: ${topic}
    Level: ${gradeLevel}
    Difficulty: ${difficulty}
    Language: Vietnamese.
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      topic: { type: Type.STRING },
      gradeLevel: { type: Type.STRING },
      difficulty: { type: Type.STRING },
      questions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.INTEGER },
            text: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  content: { type: Type.STRING }
                },
                required: ["label", "content"]
              }
            },
            correctAnswer: { type: Type.STRING },
            explanation: { type: Type.STRING }
          },
          required: ["id", "text", "options", "correctAnswer", "explanation"]
        }
      }
    },
    required: ["topic", "gradeLevel", "questions"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { text: prompt },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7 
      }
    });

    let jsonText = response.text;
    jsonText = cleanJsonString(jsonText);
    
    return JSON.parse(jsonText) as GeneratedExam;

  } catch (error) {
    console.error("Exam generation failed:", error);
    throw new Error("Không thể tạo đề thi. Vui lòng thử lại.");
  }
};
