import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';
import {
  BASE_NOTES,
  BASE_RANK_LIST,
  INITIAL_ADMIN_NOTES,
  INITIAL_ADMIN_RESULTS,
} from '../data/seedData';
import {
  ExamCategory,
  ExamResultEntry,
  NoteType,
  RankBoardItem,
  ResultExamTag,
  ResultExamType,
  ServiceRequestItem,
  StudyNote,
  TestAttemptItem,
} from '../types';

const LS_BOOKMARKS = 'rnc_saved_bookmarks_v1';
const LS_WEEKLY_REG = 'rnc_weekly_registered_v1';
const LS_ATTEMPTS = 'rnc_test_attempts_v1';
const LS_REQUESTS = 'rnc_service_requests_v1';

interface AppDataContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  loadingData: boolean;
  notes: StudyNote[];
  adminPublishedNotes: StudyNote[];
  results: ExamResultEntry[];
  rankBoard: RankBoardItem[];
  savedNoteIds: string[];
  weeklyRegistered: boolean;
  testAttempts: TestAttemptItem[];
  serviceRequests: ServiceRequestItem[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  toggleBookmark: (noteId: string) => Promise<void>;
  registerWeeklyTest: () => void;
  publishNote: (payload: {
    exam: ExamCategory;
    title: string;
    pages: number;
    noteType: NoteType;
    fileName?: string;
    description?: string;
  }) => Promise<boolean>;
  deleteNote: (noteId: string, isFromFirestore?: boolean) => Promise<void>;
  publishResult: (payload: {
    examType: ResultExamType;
    title: string;
    topScore: string;
    totalStudents: number;
    topperName: string;
  }) => Promise<boolean>;
  deleteResult: (resultId: string, isFromFirestore?: boolean) => Promise<void>;
  saveTestAttempt: (payload: {
    testTitle: string;
    mode: 'daily' | 'weekly';
    score: number;
    total: number;
    accuracy: number;
  }) => Promise<void>;
  submitServiceRequest: (payload: {
    serviceId: string;
    serviceTitle: string;
    applicantName: string;
    notes?: string;
  }) => Promise<boolean>;
  updateServiceRequestStatus: (
    requestId: string,
    status: 'pending' | 'in_progress' | 'completed'
  ) => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}

function examToTokens(exam: ExamCategory): string {
  if (exam === 'HSTR') return 'HSTR';
  if (exam === 'FDA / SDA') return 'FDA SDA';
  if (exam === 'ನವೋದಯ') return 'ನವೋದಯ Navodaya';
  return 'ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ Morarji Navodaya';
}

function examTypeToTag(examType: ResultExamType): ResultExamTag {
  if (examType === 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ') return 'HSTR FDA';
  if (examType === 'ನವೋದಯ / ಮೊರಾರ್ಜಿ') return 'Navodaya';
  return 'FDA';
}

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const [firestoreNotes, setFirestoreNotes] = useState<StudyNote[]>([]);
  const [removedLocalNoteIds, setRemovedLocalNoteIds] = useState<string[]>([]);

  const [firestoreResults, setFirestoreResults] = useState<ExamResultEntry[]>([]);
  const [removedLocalResultIds, setRemovedLocalResultIds] = useState<string[]>([]);

  const [savedNoteIds, setSavedNoteIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(LS_BOOKMARKS);
      if (raw) return JSON.parse(raw) as string[];
    } catch {
      // ignore storage errors
    }
    return ['note-hstr-pedagogy'];
  });

  const [weeklyRegistered, setWeeklyRegistered] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LS_WEEKLY_REG) === 'true';
    } catch {
      return false;
    }
  });

  const [testAttempts, setTestAttempts] = useState<TestAttemptItem[]>(() => {
    try {
      const raw = localStorage.getItem(LS_ATTEMPTS);
      if (raw) return JSON.parse(raw) as TestAttemptItem[];
    } catch {
      // ignore
    }
    return [];
  });

  const [serviceRequests, setServiceRequests] = useState<ServiceRequestItem[]>(() => {
    try {
      const raw = localStorage.getItem(LS_REQUESTS);
      if (raw) return JSON.parse(raw) as ServiceRequestItem[];
    } catch {
      // ignore
    }
    return [];
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const isAdmin = useMemo(() => {
    return Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);
  }, [user]);

  // Subscribe to Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);

      if (currentUser && currentUser.emailVerified) {
        try {
          const profileRef = doc(db, 'users', currentUser.uid);
          await setDoc(
            profileRef,
            {
              uid: currentUser.uid,
              displayName: (currentUser.displayName || 'ವಿದ್ಯಾರ್ಥಿ').slice(0, 100),
              role: 'student',
              createdAt: serverTimestamp(),
            },
            { merge: false }
          ).catch(() => {
            // Profile already exists — ignore immutable create collision
          });
        } catch {
          // Non-fatal profile init
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Load public catalog (notes & results) once on mount
  const fetchPublicCatalog = useCallback(async () => {
    setLoadingData(true);
    try {
      const notesQuery = query(
        collection(db, 'notes'),
        where('visibility', '==', 'public'),
        limit(50)
      );
      const notesSnap = await getDocs(notesQuery);
      const loadedNotes: StudyNote[] = notesSnap.docs
        .map((d) => {
          const data = d.data();
          const exam = (data.exam as ExamCategory) || 'HSTR';
          return {
            id: d.id,
            exam,
            examTokens: examToTokens(exam),
            title: String(data.title || ''),
            description: String(data.description || ''),
            previewContent: String(data.previewContent || ''),
            pages: Number(data.pages || 24),
            sizeLabel: String(data.sizeLabel || '2.4 MB'),
            noteType: (data.noteType as NoteType) || 'ಸಂಪೂರ್ಣ ನೋಟ್ಸ್',
            fileName: data.fileName ? String(data.fileName) : undefined,
            isFromFirestore: true,
            createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now(),
          };
        })
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      setFirestoreNotes(loadedNotes);

      const resultsQuery = query(
        collection(db, 'results'),
        where('visibility', '==', 'public'),
        limit(50)
      );
      const resultsSnap = await getDocs(resultsQuery);
      const loadedResults: ExamResultEntry[] = resultsSnap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            examType: (data.examType as ResultExamType) || 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ',
            examTag: (data.examTag as ResultExamTag) || 'HSTR FDA',
            title: String(data.title || ''),
            topScore: String(data.topScore || '95 / 100'),
            totalStudents: Number(data.totalStudents || 100),
            topperName: String(data.topperName || ''),
            isFromFirestore: true,
            createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now(),
          };
        })
        .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      setFirestoreResults(loadedResults);
    } catch (error) {
      console.warn('Public catalog sync fallback to local baseline:', error);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetchPublicCatalog();
  }, [fetchPublicCatalog]);

  // Load user-specific bookmarks, test attempts, and service requests when signed in
  useEffect(() => {
    if (!authReady || !user) return;

    const uid = user.uid;
    let cancelled = false;

    async function loadUserData() {
      try {
        const bmPath = `users/${uid}/bookmarks`;
        const bmSnap = await getDocs(
          query(collection(db, bmPath), where('userId', '==', uid), limit(100))
        );
        if (!cancelled && !bmSnap.empty) {
          const ids = bmSnap.docs.map((d) => String(d.data().noteId || d.id));
          setSavedNoteIds(ids);
        }

        const attemptsPath = `users/${uid}/testAttempts`;
        const attSnap = await getDocs(
          query(collection(db, attemptsPath), where('userId', '==', uid), limit(25))
        );
        if (!cancelled) {
          const list: TestAttemptItem[] = attSnap.docs
            .map((d) => {
              const data = d.data();
              const date = data.createdAt?.toDate ? data.createdAt.toDate() : new Date();
              return {
                id: d.id,
                testTitle: String(data.testTitle || ''),
                mode: (data.mode as 'daily' | 'weekly') || 'daily',
                score: Number(data.score || 0),
                total: Number(data.total || 5),
                accuracy: Number(data.accuracy || 0),
                createdAtLabel: date.toLocaleDateString('kn-IN'),
              };
            })
            .reverse();
          if (list.length > 0) setTestAttempts(list);
        }

        const reqPath = 'serviceRequests';
        const reqQuery = isAdmin
          ? query(collection(db, reqPath), limit(50))
          : query(collection(db, reqPath), where('userId', '==', uid), limit(30));
        const reqSnap = await getDocs(reqQuery);
        if (!cancelled) {
          const reqs: ServiceRequestItem[] = reqSnap.docs
            .map((d) => {
              const data = d.data();
              const date = data.createdAt?.toDate ? data.createdAt.toDate() : new Date();
              return {
                id: d.id,
                serviceId: String(data.serviceId || ''),
                serviceTitle: String(data.serviceTitle || ''),
                applicantName: String(data.applicantName || ''),
                notes: data.notes ? String(data.notes) : undefined,
                status: (data.status as 'pending' | 'in_progress' | 'completed') || 'pending',
                createdAtLabel: date.toLocaleDateString('kn-IN'),
                isFromFirestore: true,
              };
            })
            .reverse();
          setServiceRequests(reqs);
        }
      } catch (error) {
        console.warn('User sync warning:', error);
      }
    }

    loadUserData();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, isAdmin]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      showToast(`ಸ್ವಾಗತ, ${result.user.displayName || result.user.email}!`);
    } catch (error) {
      console.error('Google sign-in failed:', error);
      showToast('ಲಾಗಿನ್ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
    }
  }, [showToast]);

  const signOut = useCallback(async () => {
    try {
      await firebaseSignOut(auth);
      showToast('ಯಶಸ್ವಿಯಾಗಿ ಲಾಗ್ ಔಟ್ ಆಗಿದೆ.');
    } catch {
      showToast('ಲಾಗ್ ಔಟ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.');
    }
  }, [showToast]);

  const toggleBookmark = useCallback(
    async (noteId: string) => {
      const isCurrentlySaved = savedNoteIds.includes(noteId);
      const next = isCurrentlySaved
        ? savedNoteIds.filter((id) => id !== noteId)
        : [...savedNoteIds, noteId];

      setSavedNoteIds(next);
      try {
        localStorage.setItem(LS_BOOKMARKS, JSON.stringify(next));
      } catch {
        // ignore
      }

      showToast(
        isCurrentlySaved
          ? 'ನೋಟ್ಸ್ ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಲಾಗಿದೆ.'
          : 'ನೋಟ್ಸ್ ನಿಮ್ಮ ಉಳಿಸಿದ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.'
      );

      if (user && user.emailVerified) {
        const path = `users/${user.uid}/bookmarks/${noteId}`;
        try {
          if (isCurrentlySaved) {
            await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', noteId));
          } else {
            await setDoc(doc(db, 'users', user.uid, 'bookmarks', noteId), {
              noteId,
              userId: user.uid,
              createdAt: serverTimestamp(),
            });
          }
        } catch (error) {
          handleFirestoreError(
            error,
            isCurrentlySaved ? OperationType.DELETE : OperationType.CREATE,
            path
          );
        }
      }
    },
    [savedNoteIds, user, showToast]
  );

  const registerWeeklyTest = useCallback(() => {
    setWeeklyRegistered(true);
    try {
      localStorage.setItem(LS_WEEKLY_REG, 'true');
    } catch {
      // ignore
    }
    showToast('ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆಗೆ ನಿಮ್ಮ ಹೆಸರು ನೋಂದಾಯಿಸಲಾಗಿದೆ!');
  }, [showToast]);

  const publishNote = useCallback(
    async (payload: {
      exam: ExamCategory;
      title: string;
      pages: number;
      noteType: NoteType;
      fileName?: string;
      description?: string;
    }): Promise<boolean> => {
      const cleanTitle = payload.title.trim().slice(0, 140);
      if (cleanTitle.length < 2) return false;
      const pages = Math.max(1, Math.min(2000, Math.round(payload.pages || 24)));
      const sizeLabel = `${(pages * 0.09 + 0.4).toFixed(1)} MB`;
      const description = (
        payload.description?.trim() ||
        `${payload.exam} • ${payload.noteType} — ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್ ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ.`
      ).slice(0, 300);
      const previewContent = [
        `• ವರ್ಗ: ${payload.exam} (${payload.noteType})`,
        `• ಒಟ್ಟು ಪುಟಗಳು: ${pages}`,
        payload.fileName ? `• ಫೈಲ್: ${payload.fileName}` : '• ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ಮತ್ತು ಪ್ರಮುಖ ಅಂಶಗಳು',
        '• ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.',
      ].join('\n');

      if (!isAdmin || !user) {
        showToast('ನೋಟ್ಸ್ ಪ್ರಕಟಿಸಲು ಅಡ್ಮಿನ್ ಖಾತೆಯಿಂದ (brajdeshi@gmail.com) ಲಾಗಿನ್ ಆಗಿ.');
        return false;
      }

      const noteId = makeSafeId('note');
      const path = `notes/${noteId}`;
      try {
        const docPayload: Record<string, unknown> = {
          exam: payload.exam,
          title: cleanTitle,
          description,
          previewContent,
          pages,
          sizeLabel,
          noteType: payload.noteType,
          visibility: 'public',
          authorId: user.uid,
          createdAt: serverTimestamp(),
        };
        if (payload.fileName && payload.fileName.trim()) {
          docPayload.fileName = payload.fileName.trim().slice(0, 160);
        }

        await setDoc(doc(db, 'notes', noteId), docPayload);
        const newNote: StudyNote = {
          id: noteId,
          exam: payload.exam,
          examTokens: examToTokens(payload.exam),
          title: cleanTitle,
          description,
          previewContent,
          pages,
          sizeLabel,
          noteType: payload.noteType,
          fileName: payload.fileName,
          isFromFirestore: true,
          createdAtMs: Date.now(),
        };
        setFirestoreNotes((prev) => [newNote, ...prev]);
        showToast(`"${cleanTitle}" ನೋಟ್ಸ್ ಯಶಸ್ವಿಯಾಗಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ!`);
        return true;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [isAdmin, user, showToast]
  );

  const deleteNote = useCallback(
    async (noteId: string, isFromFirestore?: boolean) => {
      if (isFromFirestore) {
        if (!isAdmin) {
          showToast('ತೆಗೆದುಹಾಕಲು ಅಡ್ಮಿನ್ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ.');
          return;
        }
        const path = `notes/${noteId}`;
        try {
          await deleteDoc(doc(db, 'notes', noteId));
          setFirestoreNotes((prev) => prev.filter((n) => n.id !== noteId));
          showToast('ನೋಟ್ಸ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.');
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, path);
        }
      } else {
        setRemovedLocalNoteIds((prev) => [...prev, noteId]);
        showToast('ನೋಟ್ಸ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.');
      }
    },
    [isAdmin, showToast]
  );

  const publishResult = useCallback(
    async (payload: {
      examType: ResultExamType;
      title: string;
      topScore: string;
      totalStudents: number;
      topperName: string;
    }): Promise<boolean> => {
      const cleanTitle = payload.title.trim().slice(0, 140);
      if (cleanTitle.length < 2) return false;
      const topScore = (payload.topScore.trim() || '95 / 100').slice(0, 24);
      const totalStudents = Math.max(1, Math.min(100000, Math.round(payload.totalStudents || 100)));
      const topperName = (payload.topperName.trim() || 'ಪ್ರಥಮ ರ್ಯಾಂಕ್').slice(0, 100);
      const examTag = examTypeToTag(payload.examType);

      if (!isAdmin || !user) {
        showToast('ಫಲಿತಾಂಶ ಪ್ರಕಟಿಸಲು ಅಡ್ಮಿನ್ ಖಾತೆಯಿಂದ (brajdeshi@gmail.com) ಲಾಗಿನ್ ಆಗಿ.');
        return false;
      }

      const resultId = makeSafeId('result');
      const path = `results/${resultId}`;
      try {
        await setDoc(doc(db, 'results', resultId), {
          examType: payload.examType,
          examTag,
          title: cleanTitle,
          topScore,
          totalStudents,
          topperName,
          visibility: 'public',
          authorId: user.uid,
          createdAt: serverTimestamp(),
        });

        const created: ExamResultEntry = {
          id: resultId,
          examType: payload.examType,
          examTag,
          title: cleanTitle,
          topScore,
          totalStudents,
          topperName,
          isFromFirestore: true,
          createdAtMs: Date.now(),
        };
        setFirestoreResults((prev) => [created, ...prev]);
        showToast(`"${cleanTitle}" ಫಲಿತಾಂಶ ಪ್ರಕಟಿಸಲಾಗಿದೆ!`);
        return true;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [isAdmin, user, showToast]
  );

  const deleteResult = useCallback(
    async (resultId: string, isFromFirestore?: boolean) => {
      if (isFromFirestore) {
        if (!isAdmin) {
          showToast('ತೆಗೆದುಹಾಕಲು ಅಡ್ಮಿನ್ ಅನುಮತಿ ಅಗತ್ಯವಿದೆ.');
          return;
        }
        const path = `results/${resultId}`;
        try {
          await deleteDoc(doc(db, 'results', resultId));
          setFirestoreResults((prev) => prev.filter((r) => r.id !== resultId));
          showToast('ಫಲಿತಾಂಶ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.');
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, path);
        }
      } else {
        setRemovedLocalResultIds((prev) => [...prev, resultId]);
        showToast('ಫಲಿತಾಂಶ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.');
      }
    },
    [isAdmin, showToast]
  );

  const saveTestAttempt = useCallback(
    async (payload: {
      testTitle: string;
      mode: 'daily' | 'weekly';
      score: number;
      total: number;
      accuracy: number;
    }) => {
      const attemptId = makeSafeId('att');
      const newAttempt: TestAttemptItem = {
        id: attemptId,
        testTitle: payload.testTitle.slice(0, 140),
        mode: payload.mode,
        score: payload.score,
        total: payload.total,
        accuracy: payload.accuracy,
        createdAtLabel: new Date().toLocaleDateString('kn-IN'),
      };

      setTestAttempts((prev) => {
        const next = [newAttempt, ...prev].slice(0, 20);
        try {
          localStorage.setItem(LS_ATTEMPTS, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });

      if (user && user.emailVerified) {
        const path = `users/${user.uid}/testAttempts/${attemptId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'testAttempts', attemptId), {
            userId: user.uid,
            testTitle: newAttempt.testTitle,
            mode: newAttempt.mode,
            score: newAttempt.score,
            total: newAttempt.total,
            accuracy: newAttempt.accuracy,
            createdAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      }
    },
    [user]
  );

  const submitServiceRequest = useCallback(
    async (payload: {
      serviceId: string;
      serviceTitle: string;
      applicantName: string;
      notes?: string;
    }): Promise<boolean> => {
      const cleanName = payload.applicantName.trim().slice(0, 100);
      if (cleanName.length < 2) {
        showToast('ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.');
        return false;
      }

      const requestId = makeSafeId('req');
      const cleanNotes = payload.notes?.trim().slice(0, 300) || '';

      const newReq: ServiceRequestItem = {
        id: requestId,
        serviceId: payload.serviceId,
        serviceTitle: payload.serviceTitle.slice(0, 140),
        applicantName: cleanName,
        notes: cleanNotes || undefined,
        status: 'pending',
        createdAtLabel: new Date().toLocaleDateString('kn-IN'),
        isFromFirestore: Boolean(user && user.emailVerified),
      };

      if (user && user.emailVerified) {
        const path = `serviceRequests/${requestId}`;
        try {
          const docData: Record<string, unknown> = {
            userId: user.uid,
            serviceId: payload.serviceId.slice(0, 64),
            serviceTitle: newReq.serviceTitle,
            applicantName: cleanName,
            status: 'pending',
            createdAt: serverTimestamp(),
          };
          if (cleanNotes) {
            docData.notes = cleanNotes;
          }
          await setDoc(doc(db, 'serviceRequests', requestId), docData);
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      }

      setServiceRequests((prev) => {
        const next = [newReq, ...prev].slice(0, 30);
        try {
          localStorage.setItem(LS_REQUESTS, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });

      showToast('ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿ ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.');
      return true;
    },
    [user, showToast]
  );

  const updateServiceRequestStatus = useCallback(
    async (requestId: string, status: 'pending' | 'in_progress' | 'completed') => {
      if (!isAdmin) return;
      const path = `serviceRequests/${requestId}`;
      try {
        await updateDoc(doc(db, 'serviceRequests', requestId), { status });
        setServiceRequests((prev) =>
          prev.map((r) => (r.id === requestId ? { ...r, status } : r))
        );
        showToast('ಸೇವಾ ವಿನಂತಿಯ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin, showToast]
  );

  // Merge Firestore notes with baseline Stitch notes
  const notes = useMemo(() => {
    const baseVisible = [...INITIAL_ADMIN_NOTES, ...BASE_NOTES].filter(
      (n) => !removedLocalNoteIds.includes(n.id)
    );
    return [...firestoreNotes, ...baseVisible];
  }, [firestoreNotes, removedLocalNoteIds]);

  const adminPublishedNotes = useMemo(() => {
    const localInitial = INITIAL_ADMIN_NOTES.filter(
      (n) => !removedLocalNoteIds.includes(n.id)
    );
    return [...firestoreNotes, ...localInitial];
  }, [firestoreNotes, removedLocalNoteIds]);

  const results = useMemo(() => {
    const localInitial = INITIAL_ADMIN_RESULTS.filter(
      (r) => !removedLocalResultIds.includes(r.id)
    );
    return [...firestoreResults, ...localInitial];
  }, [firestoreResults, removedLocalResultIds]);

  const rankBoard = useMemo<RankBoardItem[]>(() => {
    const dynamicItems: RankBoardItem[] = firestoreResults.map((res, idx) => ({
      id: res.id,
      rank: idx + 1,
      name: res.topperName,
      examLabel: res.title,
      examTokens: res.examTag,
      scoreLabel: res.topScore,
      isFromFirestore: true,
    }));

    const combined = [
      ...dynamicItems,
      ...BASE_RANK_LIST.map((item, idx) => ({
        ...item,
        rank: dynamicItems.length + idx + 1,
      })),
    ];
    return combined;
  }, [firestoreResults]);

  const value: AppDataContextValue = {
    user,
    authReady,
    isAdmin,
    loadingData,
    notes,
    adminPublishedNotes,
    results,
    rankBoard,
    savedNoteIds,
    weeklyRegistered,
    testAttempts,
    serviceRequests,
    toastMessage,
    showToast,
    signInWithGoogle,
    signOut,
    toggleBookmark,
    registerWeeklyTest,
    publishNote,
    deleteNote,
    publishResult,
    deleteResult,
    saveTestAttempt,
    submitServiceRequest,
    updateServiceRequestStatus,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used inside AppDataProvider');
  }
  return ctx;
}
