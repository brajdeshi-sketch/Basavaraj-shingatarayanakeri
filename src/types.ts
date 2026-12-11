export type ScreenId = 'home' | 'notes' | 'tests' | 'results' | 'services' | 'admin';

export type ExamCategory = 'HSTR' | 'FDA / SDA' | 'ನವೋದಯ' | 'ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ';
export type NoteType = 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್' | 'ಪ್ರಶ್ನೆಪತ್ರಿಕೆ';

export interface StudyNote {
  id: string;
  exam: ExamCategory;
  examTokens: string; // e.g., 'HSTR' or 'FDA SDA' or 'ನವೋದಯ'
  title: string;
  description: string;
  previewContent: string;
  pages: number;
  sizeLabel: string;
  noteType: NoteType;
  fileName?: string;
  isFromFirestore?: boolean;
  createdAtMs?: number;
}

export interface QuizQuestion {
  id: string;
  tag: string;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizSet {
  id: string;
  mode: 'daily' | 'weekly';
  examTokens: string;
  label: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionCountLabel: string;
  questions: QuizQuestion[];
}

export type ResultExamType = 'ದೈನಂದಿನ ಪರೀಕ್ಷೆ' | 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ' | 'ನವೋದಯ / ಮೊರಾರ್ಜಿ';
export type ResultExamTag = 'HSTR' | 'FDA' | 'Navodaya' | 'HSTR FDA';

export interface ExamResultEntry {
  id: string;
  examType: ResultExamType;
  examTag: ResultExamTag;
  title: string;
  topScore: string;
  totalStudents: number;
  topperName: string;
  isFromFirestore?: boolean;
  createdAtMs?: number;
}

export interface RankBoardItem {
  id: string;
  rank: number;
  name: string;
  examLabel: string;
  examTokens: string;
  scoreLabel: string;
  isFromFirestore?: boolean;
}

export type ServiceCategory = 'certificate' | 'exam' | 'id' | 'print';

export interface CenterService {
  id: string;
  category: ServiceCategory;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  searchTokens: string;
  modalTitle: string;
  checklist: string[];
  secondaryActionLabel: string;
  primaryActionLabel: string;
  toastMessage: string;
  featuredOnHome?: boolean;
}

export interface TestAttemptItem {
  id: string;
  testTitle: string;
  mode: 'daily' | 'weekly';
  score: number;
  total: number;
  accuracy: number;
  createdAtLabel: string;
}

export interface ServiceRequestItem {
  id: string;
  serviceId: string;
  serviceTitle: string;
  applicantName: string;
  notes?: string;
  status: 'pending' | 'in_progress' | 'completed';
  createdAtLabel: string;
  isFromFirestore?: boolean;
}
