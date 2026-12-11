import {
  CenterService,
  ExamResultEntry,
  QuizSet,
  RankBoardItem,
  StudyNote,
} from '../types';

export const MENTOR_INFO = {
  role: 'ಸಂಪಾದಕರು & ಮಾರ್ಗದರ್ಶಕರು',
  name: 'ಶ್ರೀ ದೇಶಿ ಬಸವರಾಜ್ (B.A, B.Ed)',
  phone: '7019041985',
  email: 'brajdeshi@gmail.com',
  hours: 'ಬೆಳಿಗ್ಗೆ 8:00 ರಿಂದ ರಾತ್ರಿ 8:00 ರವರೆಗೆ',
};

export const BASE_NOTES: StudyNote[] = [
  {
    id: 'note-hstr-kannada',
    exam: 'HSTR',
    examTokens: 'HSTR',
    title: 'ಕನ್ನಡ ಸಾಹಿತ್ಯ ಮತ್ತು ವ್ಯಾಕರಣ',
    description: 'ಹಳೆಗನ್ನಡ, ನಡುಗನ್ನಡ, ಆಧುನಿಕ ಸಾಹಿತ್ಯ ಚರಿತ್ರೆ ಮತ್ತು ಸಂಪೂರ್ಣ ವ್ಯಾಕರಣ.',
    previewContent:
      '• ಪಂಪ, ರನ್ನ, ಪೊನ್ನ — ಹಳೆಗನ್ನಡ ಕವಿ ಪರಿಚಯ\n• ವಚನ ಸಾಹಿತ್ಯ ಮತ್ತು ದಾಸ ಸಾಹಿತ್ಯ\n• ಸಂಧಿ, ಸಮಾಸ, ಅಲಂಕಾರ, ಛಂದಸ್ಸು\n• 2015–2024 HSTR ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ವಿವರಣೆ',
    pages: 48,
    sizeLabel: '4.2 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
  {
    id: 'note-hstr-pedagogy',
    exam: 'HSTR',
    examTokens: 'HSTR',
    title: 'ಬೋಧನಾ ವಿಧಾನ & ಮನೋವಿಜ್ಞಾನ',
    description: 'ಕಲಿಕಾ ಸಿದ್ಧಾಂತಗಳು, ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಬೋಧನಾ ಶಾಸ್ತ್ರದ ಸಂಪೂರ್ಣ ಕೈಪಿಡಿ.',
    previewContent:
      '• ಪಿಯಾಜೆ, ವೈಗೋಟ್ಸ್ಕಿ, ಸ್ಕಿನ್ನರ್ ಸಿದ್ಧಾಂತಗಳು\n• ಬೋಧನಾ ತಂತ್ರಗಳು ಮತ್ತು ಪಾಠ ಯೋಜನೆ\n• ನಿರಂತರ ಮತ್ತು ಸಮಗ್ರ ಮೌಲ್ಯಮಾಪನ (CCE)\n• ಮಾದರಿ ಬಹುಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು',
    pages: 36,
    sizeLabel: '3.1 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
  {
    id: 'note-hstr-pcm',
    exam: 'HSTR',
    examTokens: 'HSTR',
    title: 'ಭೌತಶಾಸ್ತ್ರ & ರಸಾಯನಶಾಸ್ತ್ರ (PCM)',
    description: 'ಪ್ರೌಢಶಾಲಾ ಪಠ್ಯಕ್ರಮದ ಸೂತ್ರಗಳು, ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಸಮಸ್ಯೆಗಳು.',
    previewContent:
      '• ಚಲನೆ, ಬಲ ಮತ್ತು ನ್ಯೂಟನ್ ನಿಯಮಗಳು\n• ಬೆಳಕು, ವಿದ್ಯುತ್ ಮತ್ತು ಕಾಂತೀಯತೆ\n• ಆವರ್ತಕ ಕೋಷ್ಟಕ ಮತ್ತು ಆಮ್ಲ-ಕ್ಷಾರಗಳು\n• ಪ್ರಮುಖ ಸೂತ್ರಗಳ ಕೈಪಿಡಿ',
    pages: 52,
    sizeLabel: '4.8 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
  {
    id: 'note-fda-history',
    exam: 'FDA / SDA',
    examTokens: 'FDA SDA',
    title: 'ಕರ್ನಾಟಕ ಇತಿಹಾಸ ಮತ್ತು ಭೂಗೋಳ',
    description: 'ಕದಂಬರಿಂದ ಮೈಸೂರು ಒಡೆಯರವರೆಗೆ ಹಾಗೂ ಕರ್ನಾಟಕದ ನದಿಗಳು, ಜಿಲ್ಲೆಗಳು.',
    previewContent:
      '• ಕದಂಬರು, ಚಾಲುಕ್ಯರು, ರಾಷ್ಟ್ರಕೂಟರು, ಹೊಯ್ಸಳರು\n• ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ ಮತ್ತು ಮೈಸೂರು ಸಂಸ್ಥಾನ\n• ಕರ್ನಾಟಕ ಏಕೀಕರಣ ಚಳುವಳಿ\n• ನದಿಗಳು, ಜಲಪಾತಗಳು ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನಗಳು',
    pages: 62,
    sizeLabel: '5.4 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
  {
    id: 'note-fda-constitution',
    exam: 'FDA / SDA',
    examTokens: 'FDA SDA',
    title: 'ಭಾರತೀಯ ಸಂವಿಧಾನ & ಅರ್ಥಶಾಸ್ತ್ರ',
    description: 'ಮೂಲಭೂತ ಹಕ್ಕುಗಳು, ಸಂಸತ್ತು, ಪಂಚಾಯತ್ ರಾಜ್ ಹಾಗೂ ಬಜೆಟ್ ಮುಖ್ಯಾಂಶಗಳು.',
    previewContent:
      '• ಪ್ರಸ್ತಾವನೆ ಮತ್ತು ಮೂಲಭೂತ ಹಕ್ಕುಗಳು (ವಿಧಿ 12–35)\n• ರಾಷ್ಟ್ರಪತಿ, ಪ್ರಧಾನಿ ಮತ್ತು ಸಂಸತ್ತು\n• 73 ಮತ್ತು 74ನೇ ತಿದ್ದುಪಡಿ (ಪಂಚಾಯತ್ ರಾಜ್)\n• ಪಂಚವಾರ್ಷಿಕ ಯೋಜನೆಗಳು ಮತ್ತು ಆರ್‌ಬಿಐ',
    pages: 54,
    sizeLabel: '4.6 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
  {
    id: 'note-fda-kannada-computer',
    exam: 'FDA / SDA',
    examTokens: 'FDA SDA',
    title: 'ಸಾಮಾನ್ಯ ಕನ್ನಡ & ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ',
    description: 'ಪದ ಸಂಪತ್ತು, ಗಾದೆ ಮಾತುಗಳು, MS Office ಹಾಗೂ ಇಂಟರ್ನೆಟ್ ಮೂಲಾಂಶಗಳು.',
    previewContent:
      '• ಸಮನಾರ್ಥಕ, ವಿರುದ್ಧಾರ್ಥಕ ಮತ್ತು ತತ್ಸಮ-ತದ್ಭವ\n• ನುಡಿಗಟ್ಟುಗಳು ಮತ್ತು ಗಾದೆಗಳ ಅರ್ಥ\n• ಕಂಪ್ಯೂಟರ್ ಪೀಳಿಗೆಗಳು, RAM/ROM ಮತ್ತು Shortcuts\n• KPSC ಹಳೆಯ ಕನ್ನಡ ಪ್ರಶ್ನೆಗಳು',
    pages: 40,
    sizeLabel: '3.5 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
];

export const INITIAL_ADMIN_NOTES: StudyNote[] = [
  {
    id: 'admin-note-navodaya',
    exam: 'ನವೋದಯ',
    examTokens: 'ನವೋದಯ Navodaya',
    title: 'ನವೋದಯ ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ ನೋಟ್ಸ್',
    description: '5ನೇ ಮತ್ತು 6ನೇ ತರಗತಿ ನವೋದಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆಯ ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಗಣಿತ ಅಭ್ಯಾಸ.',
    previewContent:
      '• ಚಿತ್ರಗಳ ಹೋಲಿಕೆ ಮತ್ತು ಕ್ರಮಬದ್ಧ ಜೋಡಣೆ\n• ಸಂಖ್ಯಾ ಶ್ರೇಣಿ ಮತ್ತು ಭಿನ್ನರಾಶಿ ಸಮಸ್ಯೆಗಳು\n• ಕನ್ನಡ ಗದ್ಯ ಭಾಗ ಮತ್ತು ವ್ಯಾಕರಣ\n• ಕಳೆದ 5 ವರ್ಷಗಳ ಮಾದರಿ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು',
    pages: 34,
    sizeLabel: '2.9 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
  {
    id: 'admin-note-current-affairs',
    exam: 'FDA / SDA',
    examTokens: 'FDA SDA',
    title: 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳು 2026',
    description: 'ಕರ್ನಾಟಕ ಹಾಗೂ ರಾಷ್ಟ್ರೀಯ ಪ್ರಮುಖ ಯೋಜನೆಗಳು, ಪ್ರಶಸ್ತಿಗಳು ಮತ್ತು ಕ್ರೀಡಾ ಮಾಹಿತಿ.',
    previewContent:
      '• ಕರ್ನಾಟಕ ರಾಜ್ಯ ಬಜೆಟ್ 2026 ಮುಖ್ಯಾಂಶಗಳು\n• ರಾಷ್ಟ್ರೀಯ ಮತ್ತು ಅಂತಾರಾಷ್ಟ್ರೀಯ ಪ್ರಶಸ್ತಿಗಳು\n• ವಿಜ್ಞಾನ, ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ಇಸ್ರೋ ಯೋಜನೆಗಳು\n• 200 ಪ್ರಮುಖ ಬಹುಆಯ್ಕೆ ಪ್ರಶ್ನೆಗಳು',
    pages: 48,
    sizeLabel: '3.8 MB',
    noteType: 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
  },
];

export const QUIZ_SETS: Record<string, QuizSet> = {
  'daily-14': {
    id: 'daily-14',
    mode: 'daily',
    examTokens: 'HSTR FDA SDA',
    label: 'ದೈನಂದಿನ ಪರೀಕ್ಷೆ • ಸೆಟ್ 14',
    title: 'ದೈನಂದಿನ ಪರೀಕ್ಷೆ • ಸೆಟ್ 14',
    subtitle: 'HSTR & FDA/SDA ಸಾಮಾನ್ಯ ಜ್ಞಾನ',
    durationMinutes: 20,
    questionCountLabel: '25 Qs',
    questions: [
      {
        id: 'q1',
        tag: 'FDA / SDA',
        text: 'ಕರ್ನಾಟಕ ಏಕೀಕರಣ ಚಳುವಳಿಯ ಪಿತಾಮಹ ಎಂದು ಯಾರನ್ನು ಕರೆಯಲಾಗುತ್ತದೆ?',
        options: ['ಆಲೂರು ವೆಂಕಟರಾಯರು', 'ಕುವೆಂಪು', 'ಡಿ.ವಿ. ಗುಂಡಪ್ಪ', 'ಶಿವರಾಮ ಕಾರಂತ'],
        correct: 0,
        explanation: 'ಆಲೂರು ವೆಂಕಟರಾಯರು "ಕರ್ನಾಟಕ ಗತವೈಭವ" ಕೃತಿಯ ಮೂಲಕ ಏಕೀಕರಣಕ್ಕೆ ಪ್ರೇರಣೆ ನೀಡಿದರು.',
      },
      {
        id: 'q2',
        tag: 'HSTR',
        text: 'ಮಕ್ಕಳಲ್ಲಿ ಕಲಿಕೆಯ ಹಂತಗಳನ್ನು ಪ್ರತಿಪಾದಿಸಿದ ಪ್ರಮುಖ ಮನೋವಿಜ್ಞಾನಿ ಯಾರು?',
        options: ['ಐಸಾಕ್ ನ್ಯೂಟನ್', 'ಜೀನ್ ಪಿಯಾಜೆ', 'ಆಲ್ಬರ್ಟ್ ಐನ್‌ಸ್ಟೀನ್', 'ಗ್ರಹಾಂ ಬೆಲ್'],
        correct: 1,
        explanation: 'ಜೀನ್ ಪಿಯಾಜೆ ಅವರು ಜ್ಞಾನಾತ್ಮಕ ವಿಕಾಸದ ನಾಲ್ಕು ಹಂತಗಳನ್ನು ಪ್ರತಿಪಾದಿಸಿದ್ದಾರೆ.',
      },
      {
        id: 'q3',
        tag: 'FDA / SDA',
        text: 'ಭಾರತೀಯ ಸಂವಿಧಾನದ ಯಾವ ವಿಧಿಯು ಅಸ್ಪೃಶ್ಯತೆ ನಿವಾರಣೆಯನ್ನು ತಿಳಿಸುತ್ತದೆ?',
        options: ['ವಿಧಿ 14', 'ವಿಧಿ 17', 'ವಿಧಿ 21', 'ವಿಧಿ 32'],
        correct: 1,
        explanation: 'ಸಂವಿಧಾನದ 17ನೇ ವಿಧಿಯು ಅಸ್ಪೃಶ್ಯತೆಯನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ನಿಷೇಧಿಸುತ್ತದೆ.',
      },
      {
        id: 'q4',
        tag: 'HSTR',
        text: 'ಕನ್ನಡದ ಪ್ರಥಮ ಉಪಲಬ್ಧ ಗ್ರಂಥ "ಕವಿರಾಜಮಾರ್ಗ" ಯಾರ ಆಸ್ಥಾನದಲ್ಲಿ ರಚಿತವಾಯಿತು?',
        options: ['ಪುಲಿಕೇಶಿ II', 'ಅಮೋಘವರ್ಷ ನೃಪತುಂಗ', 'ಕೃಷ್ಣದೇವರಾಯ', 'ಮಯೂರಶರ್ಮ'],
        correct: 1,
        explanation: 'ಶ್ರೀವಿಜಯನು ರಾಷ್ಟ್ರಕೂಟ ದೊರೆ ಅಮೋಘವರ್ಷ ನೃಪತುಂಗನ ಆಸ್ಥಾನದಲ್ಲಿ ಕವಿರಾಜಮಾರ್ಗ ರಚಿಸಿದನು.',
      },
      {
        id: 'q5',
        tag: 'SDA',
        text: 'ಕರ್ನಾಟಕದ ಅತಿ ಉದ್ದವಾದ ನದಿ ಯಾವುದು?',
        options: ['ಕಾವೇರಿ', 'ತುಂಗಭದ್ರಾ', 'ಕೃಷ್ಣಾ', 'ಶರಾವತಿ'],
        correct: 2,
        explanation: 'ಕೃಷ್ಣಾ ನದಿಯು ಕರ್ನಾಟಕದಲ್ಲಿ ಸುಮಾರು 483 ಕಿ.ಮೀ ಹರಿಯುವ ಅತಿ ಉದ್ದವಾದ ನದಿಯಾಗಿದೆ.',
      },
    ],
  },
  'weekly-mega': {
    id: 'weekly-mega',
    mode: 'weekly',
    examTokens: 'HSTR FDA SDA',
    label: 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ • ಭಾನುವಾರ',
    title: 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ • ಮಾದರಿ',
    subtitle: 'ಪೂರ್ಣ ಪಠ್ಯಕ್ರಮ ಅಭ್ಯಾಸ ಪರೀಕ್ಷೆ',
    durationMinutes: 90,
    questionCountLabel: '100 Qs',
    questions: [
      {
        id: 'wq1',
        tag: 'HSTR',
        text: 'ಕನ್ನಡಕ್ಕೆ ಪ್ರಥಮ ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ ತಂದುಕೊಟ್ಟ ಕೃತಿ ಯಾವುದು?',
        options: ['ಮೂಕಜ್ಜಿಯ ಕನಸುಗಳು', 'ಶ್ರೀ ರಾಮಾಯಣ ದರ್ಶನಂ', 'ಚಿಕ್ಕವೀರ ರಾಜೇಂದ್ರ', 'ನಾಲ್ಕು ತಂತಿ'],
        correct: 1,
        explanation: '1967ರಲ್ಲಿ ಕುವೆಂಪು ಅವರ "ಶ್ರೀ ರಾಮಾಯಣ ದರ್ಶನಂ" ಕೃತಿಗೆ ಕನ್ನಡದ ಮೊದಲ ಜ್ಞಾನಪೀಠ ಪ್ರಶಸ್ತಿ ಲಭಿಸಿತು.',
      },
      {
        id: 'wq2',
        tag: 'FDA / SDA',
        text: 'ಭಾರತೀಯ ಸಂವಿಧಾನದ 73ನೇ ತಿದ್ದುಪಡಿ ಯಾವುದಕ್ಕೆ ಸಂಬಂಧಿಸಿದೆ?',
        options: ['ನಗರ ಪಾಲಿಕೆಗಳು', 'ಪಂಚಾಯತ್ ರಾಜ್ ವ್ಯವಸ್ಥೆ', 'ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು', 'ಶಿಕ್ಷಣ ಹಕ್ಕು'],
        correct: 1,
        explanation: '1992ರ 73ನೇ ತಿದ್ದುಪಡಿಯು ಗ್ರಾಮೀಣ ಪಂಚಾಯತ್ ರಾಜ್ ಸಂಸ್ಥೆಗಳಿಗೆ ಸಾಂವಿಧಾನಿಕ ಸ್ಥಾನಮಾನ ನೀಡಿತು.',
      },
      {
        id: 'wq3',
        tag: 'HSTR',
        text: 'ಸಾಮಾಜಿಕ-ಸಾಂಸ್ಕೃತಿಕ ಕಲಿಕಾ ಸಿದ್ಧಾಂತ (ZPD) ಪ್ರತಿಪಾದಿಸಿದವರು ಯಾರು?',
        options: ['ಲೆವ್ ವೈಗೋಟ್ಸ್ಕಿ', 'ಬಿ.ಎಫ್. ಸ್ಕಿನ್ನರ್', 'ಇವಾನ್ ಪಾವ್ಲೋವ್', 'ಎಡ್ವರ್ಡ್ ಥಾರ್ನ್‌ಡೈಕ್'],
        correct: 0,
        explanation: 'ಲೆವ್ ವೈಗೋಟ್ಸ್ಕಿ ಅವರು Zone of Proximal Development (ZPD) ಪರಿಕಲ್ಪನೆಯನ್ನು ನೀಡಿದರು.',
      },
      {
        id: 'wq4',
        tag: 'FDA / SDA',
        text: 'ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯವನ್ನು 1336ರಲ್ಲಿ ಸ್ಥಾಪಿಸಿದವರು ಯಾರು?',
        options: ['ಕೃಷ್ಣದೇವರಾಯ', 'ಹಕ್ಕ ಮತ್ತು ಬುಕ್ಕ', 'ಪ್ರೌಢ ದೇವರಾಯ', 'ಸಾಳ್ವ ನರಸಿಂಹ'],
        correct: 1,
        explanation: 'ಹರಿಹರ (ಹಕ್ಕ) ಮತ್ತು ಬುಕ್ಕರಾಯರು ವಿದ್ಯಾರಣ್ಯರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ವಿಜಯನಗರ ಸ್ಥಾಪಿಸಿದರು.',
      },
      {
        id: 'wq5',
        tag: 'SDA',
        text: 'ಕಂಪ್ಯೂಟರ್‌ನ "ಮೆದುಳು" ಎಂದು ಯಾವ ಭಾಗವನ್ನು ಕರೆಯಲಾಗುತ್ತದೆ?',
        options: ['RAM', 'CPU', 'Hard Disk', 'Monitor'],
        correct: 1,
        explanation: 'Central Processing Unit (CPU) ಎಲ್ಲಾ ಗಣನೆ ಮತ್ತು ನಿಯಂತ್ರಣ ಕಾರ್ಯಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
      },
    ],
  },
  'set-13': {
    id: 'set-13',
    mode: 'daily',
    examTokens: 'FDA SDA',
    label: 'FDA / SDA • ಸೆಟ್ 13',
    title: 'ಭಾರತೀಯ ಸಂವಿಧಾನ • ಸೆಟ್ 13',
    subtitle: 'ಭಾರತೀಯ ಸಂವಿಧಾನ & ಪಂಚಾಯತ್ ರಾಜ್',
    durationMinutes: 20,
    questionCountLabel: '25 Qs',
    questions: [
      {
        id: 's13-1',
        tag: 'FDA / SDA',
        text: 'ಭಾರತೀಯ ಸಂವಿಧಾನದ ಕರಡು ಸಮಿತಿಯ ಅಧ್ಯಕ್ಷರು ಯಾರಾಗಿದ್ದರು?',
        options: ['ಡಾ. ರಾಜೇಂದ್ರ ಪ್ರಸಾದ್', 'ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್', 'ಜವಾಹರಲಾಲ್ ನೆಹರು', 'ಸರ್ದಾರ್ ಪಟೇಲ್'],
        correct: 1,
        explanation: 'ಡಾ. ಬಿ.ಆರ್. ಅಂಬೇಡ್ಕರ್ ಅವರು ಸಂವಿಧಾನ ಕರಡು ಸಮಿತಿಯ ಅಧ್ಯಕ್ಷರಾಗಿದ್ದರು.',
      },
      {
        id: 's13-2',
        tag: 'FDA / SDA',
        text: 'ಸಂವಿಧಾನದ ಯಾವ ವಿಧಿಯನ್ನು "ಸಂವಿಧಾನದ ಆತ್ಮ ಮತ್ತು ಹೃದಯ" ಎಂದು ಕರೆಯಲಾಗಿದೆ?',
        options: ['ವಿಧಿ 19', 'ವಿಧಿ 21A', 'ವಿಧಿ 32', 'ವಿಧಿ 44'],
        correct: 2,
        explanation: 'ವಿಧಿ 32 ಸಂವಿಧಾನಾತ್ಮಕ ಪರಿಹಾರಗಳ ಹಕ್ಕನ್ನು ನೀಡುತ್ತದೆ.',
      },
      {
        id: 's13-3',
        tag: 'SDA',
        text: 'ಭಾರತದಲ್ಲಿ ಪಂಚಾಯತ್ ರಾಜ್ ವ್ಯವಸ್ಥೆಯನ್ನು ಪ್ರಥಮವಾಗಿ ಜಾರಿಗೆ ತಂದ ರಾಜ್ಯ ಯಾವುದು?',
        options: ['ಕರ್ನಾಟಕ', 'ರಾಜಸ್ಥಾನ', 'ಮಹಾರಾಷ್ಟ್ರ', 'ತಮಿಳುನಾಡು'],
        correct: 1,
        explanation: '1959ರ ಅಕ್ಟೋಬರ್ 2ರಂದು ರಾಜಸ್ಥಾನದ ನಾಗೌರ್ ಜಿಲ್ಲೆಯಲ್ಲಿ ಪಂಚಾಯತ್ ರಾಜ್ ಆರಂಭವಾಯಿತು.',
      },
      {
        id: 's13-4',
        tag: 'FDA / SDA',
        text: 'ರಾಜ್ಯಸಭೆಯ ಸದಸ್ಯರ ಅಧಿಕಾರಾವಧಿ ಎಷ್ಟು ವರ್ಷಗಳು?',
        options: ['4 ವರ್ಷ', '5 ವರ್ಷ', '6 ವರ್ಷ', '7 ವರ್ಷ'],
        correct: 2,
        explanation: 'ರಾಜ್ಯಸಭೆ ಶಾಶ್ವತ ಸದನವಾಗಿದ್ದು ಪ್ರತಿ ಸದಸ್ಯರ ಅವಧಿ 6 ವರ್ಷಗಳಾಗಿವೆ.',
      },
      {
        id: 's13-5',
        tag: 'FDA / SDA',
        text: 'ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಯಾವ ಸಮಿತಿಯ ಶಿಫಾರಸಿನ ಮೇರೆಗೆ ಸೇರಿಸಲಾಯಿತು?',
        options: ['ಬಲವಂತರಾಯ್ ಮೆಹ್ತಾ ಸಮಿತಿ', 'ಸ್ವರಣ್ ಸಿಂಗ್ ಸಮಿತಿ', 'ಸರ್ಕಾರಿಯಾ ಆಯೋಗ', 'ಮಂಡಲ್ ಆಯೋಗ'],
        correct: 1,
        explanation: '42ನೇ ತಿದ್ದುಪಡಿ (1976) ಮೂಲಕ ಸ್ವರಣ್ ಸಿಂಗ್ ಸಮಿತಿಯ ಶಿಫಾರಸಿನಂತೆ ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳನ್ನು ಸೇರಿಸಲಾಯಿತು.',
      },
    ],
  },
  'set-12': {
    id: 'set-12',
    mode: 'daily',
    examTokens: 'HSTR',
    label: 'HSTR • ಸೆಟ್ 12',
    title: 'HSTR ಬೋಧನಾ ವಿಧಾನ • ಸೆಟ್ 12',
    subtitle: 'ಬೋಧನಾ ವಿಧಾನ & ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ',
    durationMinutes: 20,
    questionCountLabel: '25 Qs',
    questions: [
      {
        id: 's12-1',
        tag: 'HSTR',
        text: 'ನಿರಂತರ ಮತ್ತು ಸಮಗ್ರ ಮೌಲ್ಯಮಾಪನ (CCE) ದ ಮುಖ್ಯ ಉದ್ದೇಶ ಏನು?',
        options: ['ಕೇವಲ ಅಂಕ ನೀಡುವುದು', 'ವಿದ್ಯಾರ್ಥಿಯ ಸರ್ವಾಂಗೀಣ ವಿಕಾಸ ಮೌಲ್ಯಮಾಪನ', 'ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆ ಮಾತ್ರ', 'ಹಾಜರಾತಿ ಲೆಕ್ಕ'],
        correct: 1,
        explanation: 'CCE ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸಹ-ಶೈಕ್ಷಣಿಕ ಎರಡೂ ಕ್ಷೇತ್ರಗಳ ನಿರಂತರ ಮೌಲ್ಯಮಾಪನವನ್ನು ಗುರಿಯಾಗಿಸಿದೆ.',
      },
      {
        id: 's12-2',
        tag: 'HSTR',
        text: 'ಬ್ಲೂಮ್ಸ್ ಟ್ಯಾಕ್ಸಾನಮಿ (Bloom’s Taxonomy) ಪ್ರಕಾರ ಜ್ಞಾನಾತ್ಮಕ ಕ್ಷೇತ್ರದ ಅತ್ಯುನ್ನತ ಹಂತ ಯಾವುದು?',
        options: ['ಸ್ಮರಣೆ', 'ಅನ್ವಯ', 'ವಿಶ್ಲೇಷಣೆ', 'ಸೃಜನಶೀಲತೆ (Creating)'],
        correct: 3,
        explanation: 'ಪರಿಷ್ಕೃತ ಬ್ಲೂಮ್ಸ್ ವರ್ಗೀಕರಣದಲ್ಲಿ ಸೃಜನಶೀಲತೆ (Creating) ಅತ್ಯುನ್ನತ ಕಲಿಕಾ ಹಂತವಾಗಿದೆ.',
      },
      {
        id: 's12-3',
        tag: 'HSTR',
        text: 'ಶಿಕ್ಷಣ ಹಕ್ಕು ಕಾಯ್ದೆ (RTE Act 2009) ಯಾವ ವಯೋಮಾನದ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಶಿಕ್ಷಣ ನೀಡುತ್ತದೆ?',
        options: ['3 ರಿಂದ 10 ವರ್ಷ', '6 ರಿಂದ 14 ವರ್ಷ', '5 ರಿಂದ 16 ವರ್ಷ', '6 ರಿಂದ 18 ವರ್ಷ'],
        correct: 1,
        explanation: 'RTE ಕಾಯ್ದೆಯು 6 ರಿಂದ 14 ವರ್ಷದ ಎಲ್ಲಾ ಮಕ್ಕಳಿಗೆ ಉಚಿತ ಮತ್ತು ಕಡ್ಡಾಯ ಪ್ರಾಥಮಿಕ ಶಿಕ್ಷಣ ಒದಗಿಸುತ್ತದೆ.',
      },
      {
        id: 's12-4',
        tag: 'HSTR',
        text: 'ಕ್ರಿಯಾತ್ಮಕ ಅನುಬಂಧನ (Operant Conditioning) ಸಿದ್ಧಾಂತದ ಪ್ರವರ್ತಕರು ಯಾರು?',
        options: ['ಬಿ.ಎಫ್. ಸ್ಕಿನ್ನರ್', 'ಸಿಗ್ಮಂಡ್ ಫ್ರಾಯ್ಡ್', 'ಕೋಹ್ಲರ್', 'ಮಾಂಟೆಸರಿ'],
        correct: 0,
        explanation: 'ಬಿ.ಎಫ್. ಸ್ಕಿನ್ನರ್ ಅವರು ಪುನರ್ಬಲನ ಆಧಾರಿತ ಕ್ರಿಯಾತ್ಮಕ ಅನುಬಂಧನ ಸಿದ್ಧಾಂತವನ್ನು ಮಂಡಿಸಿದರು.',
      },
      {
        id: 's12-5',
        tag: 'HSTR',
        text: 'ಪಾಠ ಯೋಜನೆಯಲ್ಲಿ "ಪೂರ್ವಜ್ಞಾನ ಪರೀಕ್ಷೆ" ಯಾವ ಹಂತದಲ್ಲಿ ಬರುತ್ತದೆ?',
        options: ['ಮೌಲ್ಯಮಾಪನ', 'ಪೀಠಿಕೆ / ಪ್ರಸ್ತಾವನೆ', 'ಗೃಹಪಾಠ', 'ಪುನರಾವರ್ತನೆ'],
        correct: 1,
        explanation: 'ಪೀಠಿಕಾ ಹಂತದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳ ಪೂರ್ವಜ್ಞಾನವನ್ನು ಹೊಸ ಪಾಠದೊಂದಿಗೆ ಜೋಡಿಸಲಾಗುತ್ತದೆ.',
      },
    ],
  },
};

export const BASE_RANK_LIST: RankBoardItem[] = [
  {
    id: 'rank-1',
    rank: 1,
    name: 'ಕಾವ್ಯಾ ಎಸ್. (ಧಾರವಾಡ)',
    examLabel: 'HSTR & FDA/SDA ವಾರದ ಪರೀಕ್ಷೆ',
    examTokens: 'HSTR FDA',
    scoreLabel: '96 / 100',
  },
  {
    id: 'rank-2',
    rank: 2,
    name: 'ರಮೇಶ್ ಕುಮಾರ್ (ಬೆಳಗಾವಿ)',
    examLabel: 'FDA / SDA ವಾರದ ಪರೀಕ್ಷೆ',
    examTokens: 'FDA',
    scoreLabel: '94 / 100',
  },
  {
    id: 'rank-3',
    rank: 3,
    name: 'ಅನಿತಾ ಬಿ. (ಕಲಬುರಗಿ)',
    examLabel: 'HSTR ಬೋಧನಾ ವಿಧಾನ ಪರೀಕ್ಷೆ',
    examTokens: 'HSTR',
    scoreLabel: '92 / 100',
  },
  {
    id: 'rank-4',
    rank: 4,
    name: 'ಮಂಜುನಾಥ್ ಪಿ. (ಮೈಸೂರು)',
    examLabel: 'ನವೋದಯ & ಮೊರಾರ್ಜಿ ಪರೀಕ್ಷೆ',
    examTokens: 'Navodaya',
    scoreLabel: '89 / 100',
  },
  {
    id: 'rank-5',
    rank: 5,
    name: 'ಸುನೀತಾ ಆರ್. (ಶಿವಮೊಗ್ಗ)',
    examLabel: 'ದೈನಂದಿನ ಪರೀಕ್ಷೆ • ಸೆಟ್ 14',
    examTokens: 'FDA',
    scoreLabel: '25 / 25',
  },
];

export const INITIAL_ADMIN_RESULTS: ExamResultEntry[] = [
  {
    id: 'res-sunday-weekly',
    examType: 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ',
    examTag: 'HSTR FDA',
    title: 'HSTR & FDA/SDA ಭಾನುವಾರ ಫಲಿತಾಂಶ',
    topScore: '96 / 100',
    totalStudents: 420,
    topperName: 'ಕಾವ್ಯಾ ಎಸ್. (ಧಾರವಾಡ)',
  },
];

export const CENTER_SERVICES: CenterService[] = [
  {
    id: 'srv-pan-aadhaar',
    category: 'id',
    icon: 'badge',
    iconBgClass: 'bg-light-secondary-container',
    iconTextClass: 'text-light-on-secondary-container',
    title: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ & ಆಧಾರ್ ಸೇವೆಗಳು',
    shortDesc: 'ಹೊಸ ಅರ್ಜಿ, ತಿದ್ದುಪಡಿ ಮತ್ತು ಲಿಂಕ್ ಸೇವೆ',
    fullDesc: 'ಹೊಸ ಪ್ಯಾನ್, ತಿದ್ದುಪಡಿ, ಆಧಾರ್-ಪ್ಯಾನ್ ಲಿಂಕ್ ಹಾಗೂ ಇ-ಆಧಾರ್.',
    searchTokens: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಆಧಾರ್ ಕಾರ್ಡ್ ತಿದ್ದುಪಡಿ ಲಿಂಕ್ pan aadhaar',
    modalTitle: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ & ಆಧಾರ್ ಸೇವೆ',
    checklist: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ (ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಲಿಂಕ್ ಆಗಿರಬೇಕು)',
      '2 ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ',
      'ಹಳೆಯ ಪ್ಯಾನ್ ಕಾರ್ಡ್ (ತಿದ್ದುಪಡಿಗಾಗಿ)',
    ],
    secondaryActionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    primaryActionLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    toastMessage: 'ಪ್ಯಾನ್ & ಆಧಾರ್ ಸೇವಾ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
    featuredOnHome: true,
  },
  {
    id: 'srv-caste-income',
    category: 'certificate',
    icon: 'verified',
    iconBgClass: 'bg-light-surface-variant',
    iconTextClass: 'text-light-primary',
    title: 'ಜಾತಿ, ಆದಾಯ & ವಾಸಸ್ಥಳ ಪತ್ರ',
    shortDesc: 'ನಾಡಕಚೇರಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಮತ್ತು ಪ್ರಿಂಟ್',
    fullDesc: 'ನಾಡಕಚೇರಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ, ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಪ್ರಿಂಟ್.',
    searchTokens: 'ಜಾತಿ ಆದಾಯ ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ ನಾಡಕಚೇರಿ caste income',
    modalTitle: 'ಜಾತಿ / ಆದಾಯ / ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ',
    checklist: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ರೇಷನ್ ಕಾರ್ಡ್',
      'ಶಾಲಾ ವರ್ಗಾವಣೆ ಪತ್ರ (TC) ಅಥವಾ ಅಂಕಪಟ್ಟಿ',
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ (2)',
    ],
    secondaryActionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    primaryActionLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    toastMessage: 'ಜಾತಿ/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
    featuredOnHome: true,
  },
  {
    id: 'srv-hstr-kpsc',
    category: 'exam',
    icon: 'assignment_ind',
    iconBgClass: 'bg-light-surface-variant',
    iconTextClass: 'text-light-primary',
    title: 'HSTR, FDA/SDA & KPSC ಅರ್ಜಿ',
    shortDesc: 'SSP, NSP, HSTR, KPSC ಆನ್‌ಲೈನ್ ಅರ್ಜಿ',
    fullDesc: 'ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಅರ್ಜಿ, ಫೋಟೋ/ಸಹಿ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಹಾಲ್ ಟಿಕೆಟ್.',
    searchTokens: 'HSTR FDA SDA KPSC Police ಪರೀಕ್ಷಾ ಅರ್ಜಿ ಹಾಲ್ ಟಿಕೆಟ್ ವಿದ್ಯಾರ್ಥಿ ವೇತನ SSP NSP',
    modalTitle: 'HSTR / FDA / SDA ಪರೀಕ್ಷಾ ಅರ್ಜಿ',
    checklist: [
      'SSLC, PUC, ಪದವಿ / B.Ed ಅಂಕಪಟ್ಟಿಗಳು',
      'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ ಮತ್ತು ಬಿಳಿ ಹಾಳೆಯಲ್ಲಿ ಸಹಿ',
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    ],
    secondaryActionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    primaryActionLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    toastMessage: 'ಪರೀಕ್ಷಾ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
    featuredOnHome: true,
  },
  {
    id: 'srv-navodaya-morarji',
    category: 'exam',
    icon: 'backpack',
    iconBgClass: 'bg-light-surface-variant',
    iconTextClass: 'text-light-primary',
    title: 'ನವೋದಯ & ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಪರೀಕ್ಷೆ',
    shortDesc: '5ನೇ ಮತ್ತು 6ನೇ ತರಗತಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಅರ್ಜಿ',
    fullDesc: '5ನೇ ಮತ್ತು 6ನೇ ತರಗತಿ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ, ಪ್ರವೇಶ ಪತ್ರ ಮತ್ತು ಅಭ್ಯಾಸ.',
    searchTokens: 'ನವೋದಯ ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಶಾಲಾ ಪರೀಕ್ಷೆ Navodaya Morarji Desai School Exam',
    modalTitle: 'ನವೋದಯ & ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಶಾಲಾ ಪರೀಕ್ಷೆ',
    checklist: [
      'ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್',
      '5ನೇ ತರಗತಿ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ (Headmaster ಸಹಿ)',
      'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ ಮತ್ತು ಪೋಷಕರ ಸಹಿ',
    ],
    secondaryActionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    primaryActionLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    toastMessage: 'ನವೋದಯ & ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಪರೀಕ್ಷಾ ಅರ್ಜಿ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
  },
  {
    id: 'srv-scholarship',
    category: 'exam',
    icon: 'payments',
    iconBgClass: 'bg-light-surface-container-high',
    iconTextClass: 'text-light-tertiary',
    title: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ (SSP / NSP)',
    shortDesc: 'ಪ್ರೀ-ಮೆಟ್ರಿಕ್, ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ಸ್ಕಾಲರ್‌ಶಿಪ್',
    fullDesc: 'ಪ್ರೀ-ಮೆಟ್ರಿಕ್, ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ಸ್ಕಾಲರ್‌ಶಿಪ್ ಮತ್ತು ಹಾಸ್ಟೆಲ್ ಅರ್ಜಿ.',
    searchTokens: 'ವಿದ್ಯಾರ್ಥಿ ವೇತನ SSP NSP ಸ್ಕಾಲರ್‌ಶಿಪ್ ಹಾಸ್ಟೆಲ್ scholarship',
    modalTitle: 'SSP / NSP ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಅರ್ಜಿ',
    checklist: [
      'ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಜಾತಿ/ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)',
      'ಕಾಲೇಜು ಶುಲ್ಕ ರಸೀದಿ ಮತ್ತು SATS ID',
      'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
    ],
    secondaryActionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    primaryActionLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    toastMessage: 'SSP/NSP ವಿದ್ಯಾರ್ಥಿ ವೇತನ ಸೇವಾ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
  },
  {
    id: 'srv-voter-passport',
    category: 'id',
    icon: 'how_to_vote',
    iconBgClass: 'bg-light-secondary-container',
    iconTextClass: 'text-light-on-secondary-container',
    title: 'ವೋಟರ್ ಐಡಿ, ರೇಷನ್ & ಪಾಸ್‌ಪೋರ್ಟ್',
    shortDesc: 'ಹೊಸ ನೋಂದಣಿ, ವಿಳಾಸ ಬದಲಾವಣೆ & ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್',
    fullDesc: 'ಹೊಸ ನೋಂದಣಿ, ಹೆಸರು ಸೇರ್ಪಡೆ, ವಿಳಾಸ ಬದಲಾವಣೆ ಮತ್ತು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್.',
    searchTokens: 'ಪಾಸ್‌ಪೋರ್ಟ್ ವೋಟರ್ ಐಡಿ ರೇಷನ್ ಕಾರ್ಡ್ voter ration passport',
    modalTitle: 'ವೋಟರ್ ಐಡಿ / ರೇಷನ್ / ಪಾಸ್‌ಪೋರ್ಟ್',
    checklist: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಜನನ ಪ್ರಮಾಣಪತ್ರ / SSLC ಅಂಕಪಟ್ಟಿ',
      'ವಿಳಾಸ ಪುರಾವೆ ಮತ್ತು ಫೋಟೋ',
    ],
    secondaryActionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ',
    primaryActionLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    toastMessage: 'ಗುರುತಿನ ಚೀಟಿ ಸೇವಾ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
  },
  {
    id: 'srv-print-xerox',
    category: 'print',
    icon: 'print',
    iconBgClass: 'bg-light-surface-variant',
    iconTextClass: 'text-light-primary',
    title: 'ಪ್ರಿಂಟ್, ಜೆರಾಕ್ಸ್ & ಫೋಟೋ ಸೇವೆ',
    shortDesc: 'ನೋಟ್ಸ್ ಪ್ರಿಂಟ್, ಲ್ಯಾಮಿನೇಷನ್ & ಫೋಟೋ',
    fullDesc: 'HSTR/FDA ನೋಟ್ಸ್ ಪ್ರಿಂಟ್, ಲ್ಯಾಮಿನೇಷನ್, ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ಫೋಟೋ.',
    searchTokens: 'ಪ್ರಿಂಟ್ ಜೆರಾಕ್ಸ್ ಲ್ಯಾಮಿನೇಷನ್ ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ ನೋಟ್ಸ್ ಬೈಂಡಿಂಗ್ print xerox',
    modalTitle: 'ಪ್ರಿಂಟ್, ಜೆರಾಕ್ಸ್ & ಲ್ಯಾಮಿನೇಷನ್',
    checklist: [
      'ಕಪ್ಪು-ಬಿಳುಪು ಮತ್ತು ಬಣ್ಣದ ಪ್ರಿಂಟ್‌ಔಟ್',
      'HSTR / FDA / SDA ನೋಟ್ಸ್ ಸ್ಪೈರಲ್ ಬೈಂಡಿಂಗ್',
      '5 ನಿಮಿಷದಲ್ಲಿ ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ',
      'ಆಧಾರ್ / ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಲ್ಯಾಮಿನೇಷನ್',
    ],
    secondaryActionLabel: 'ವಿವರ ನೋಡಿ',
    primaryActionLabel: 'ಆರ್ಡರ್ ಮಾಡಿ',
    toastMessage: 'ಪ್ರಿಂಟ್ & ಸ್ಕ್ಯಾನ್ ಆರ್ಡರ್ ವಿನಂತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
  },
];

export function downloadStudySheet(title: string, exam: string, pages: number, body: string) {
  const htmlDoc = `<!DOCTYPE html>
<html lang="kn">
<head>
  <meta charset="UTF-8" />
  <title>${title} — ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್</title>
  <style>
    body { font-family: "Noto Sans Kannada", sans-serif; max-width: 760px; margin: 40px auto; padding: 24px; color: #171D1C; background: #F6FAF9; line-height: 1.7; }
    .card { background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid #D8E5E3; }
    .badge { display: inline-block; background: #D8E5E3; color: #006763; padding: 4px 10px; border-radius: 6px; font-weight: 600; font-size: 13px; }
    h1 { color: #006763; margin-top: 12px; margin-bottom: 8px; }
    pre { white-space: pre-wrap; font-family: inherit; background: #F0F5F3; padding: 16px; border-radius: 12px; }
    footer { margin-top: 24px; font-size: 13px; color: #3D4948; border-top: 1px solid #D8E5E3; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">${exam} • ${pages} ಪುಟಗಳು</span>
    <h1>${title}</h1>
    <p>ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್ — ವಿದ್ಯಾರ್ಥಿಗಳ ಅಧ್ಯಯನ ಮತ್ತು ಸೇವಾ ಕೇಂದ್ರ</p>
    <pre>${body}</pre>
    <footer>
      ಸಂಪಾದಕರು &amp; ಮಾರ್ಗದರ್ಶಕರು: ${MENTOR_INFO.name}<br/>
      ಸಂಪರ್ಕ: ${MENTOR_INFO.phone} • ${MENTOR_INFO.email}
    </footer>
  </div>
</body>
</html>`;

  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title.replace(/\s+/g, '_')}_RajNetCenter.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
