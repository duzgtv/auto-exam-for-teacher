
export enum AppState {
  GRADING = 'GRADING',
  RESULTS = 'RESULTS'
}

export enum AppMode {
  GRADING = 'GRADING',
  GENERATOR = 'GENERATOR',
  DEPLOY = 'DEPLOY',
  COST_ESTIMATOR = 'COST_ESTIMATOR'
}

// We no longer need manual key input, the AI derives it.
export interface GradedQuestion {
  questionNumber: number;
  snippet: string; // Short text of the question found in image
  studentAnswer: string | null; // "A", "B", "C", "D" or null
  correctAnswer: string; // Derived by AI
  isCorrect: boolean;
  explanation: string; // AI reasoning
}

export interface GradingResult {
  studentName?: string;
  score: number; // Scale 0-10
  rawScore: number; // Number of correct answers
  totalQuestions: number;
  details: GradedQuestion[];
  feedback?: string;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface QuestionKey {
  questionNumber: number;
  correctOption: string;
}

export interface ExamConfig {
  title: string;
  totalQuestions: number;
  answerKey: QuestionKey[];
}

// --- Generator Types ---
export interface GeneratedQuestion {
  id: number;
  text: string;
  options: {
    label: string; // A, B, C, D
    content: string;
  }[];
  correctAnswer: string;
  explanation: string;
}

export interface GeneratedExam {
  topic: string;
  gradeLevel: string;
  difficulty: string;
  questions: GeneratedQuestion[];
}
