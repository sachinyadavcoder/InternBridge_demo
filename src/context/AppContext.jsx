import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AppContext } from './useApp';
import {
  users as initialUsers,
  companies as initialCompanies,
  internships as initialInternships,
  students as initialStudents,
  applications as initialApplications,
  assessments as initialAssessments,
  questions as initialQuestions,
  activeInternships as initialActiveInternships,
  tasks as initialTasks,
  attendanceRecords as initialAttendanceRecords,
  feedbacks as initialFeedbacks,
  evaluations as initialEvaluations,
  documents as initialDocuments,
  guideAssignments as initialGuideAssignments,
  notifications as initialNotifications,
  activityEvents as initialActivityEvents,
} from '../data/mockData';

const USER_STORAGE_KEY = 'ib_user';
const STORE_STORAGE_KEY = 'ib_store_v2';

const getInitialStore = () => ({
  users: initialUsers,
  companies: initialCompanies,
  internships: initialInternships,
  students: initialStudents,
  applications: initialApplications,
  assessments: initialAssessments,
  questions: initialQuestions,
  activeInternships: initialActiveInternships,
  tasks: initialTasks,
  attendanceRecords: initialAttendanceRecords,
  feedbacks: initialFeedbacks,
  evaluations: initialEvaluations,
  documents: initialDocuments,
  guideAssignments: initialGuideAssignments,
  notifications: initialNotifications,
  activityEvents: initialActivityEvents,
});

function loadStoredUser() {
  try {
    const saved = localStorage.getItem(USER_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function loadStoredData() {
  const defaults = getInitialStore();
  try {
    const saved = localStorage.getItem(STORE_STORAGE_KEY);
    if (!saved) return defaults;
    const parsed = JSON.parse(saved);
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(loadStoredUser);
  const [store, setStore] = useState(loadStoredData);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors in prototype mode
    }
  }, [store]);

  const login = useCallback((user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateCurrentUser = useCallback((updates) => {
    setCurrentUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setStore((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === currentUser?.id ? { ...u, ...updates } : u)),
    }));
  }, [currentUser?.id]);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateCollection = useCallback((key, updater) => {
    setStore((prev) => ({
      ...prev,
      [key]: typeof updater === 'function' ? updater(prev[key]) : updater,
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getInitialStore();
    setStore(fresh);
    try {
      localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setUsers = useCallback((u) => updateCollection('users', u), [updateCollection]);
  const setCompanies = useCallback((u) => updateCollection('companies', u), [updateCollection]);
  const setInternships = useCallback((u) => updateCollection('internships', u), [updateCollection]);
  const setStudents = useCallback((u) => updateCollection('students', u), [updateCollection]);
  const setApplications = useCallback((u) => updateCollection('applications', u), [updateCollection]);
  const setAssessments = useCallback((u) => updateCollection('assessments', u), [updateCollection]);
  const setQuestions = useCallback((u) => updateCollection('questions', u), [updateCollection]);
  const setActiveInternships = useCallback((u) => updateCollection('activeInternships', u), [updateCollection]);
  const setTasks = useCallback((u) => updateCollection('tasks', u), [updateCollection]);
  const setAttendanceRecords = useCallback((u) => updateCollection('attendanceRecords', u), [updateCollection]);
  const setFeedbacks = useCallback((u) => updateCollection('feedbacks', u), [updateCollection]);
  const setEvaluations = useCallback((u) => updateCollection('evaluations', u), [updateCollection]);
  const setDocuments = useCallback((u) => updateCollection('documents', u), [updateCollection]);
  const setGuideAssignments = useCallback((u) => updateCollection('guideAssignments', u), [updateCollection]);
  const setNotifications = useCallback((u) => updateCollection('notifications', u), [updateCollection]);
  const setActivityEvents = useCallback((u) => updateCollection('activityEvents', u), [updateCollection]);

  const toggleNotificationRead = useCallback((id) => {
    updateCollection('notifications', (prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  }, [updateCollection]);

  const markAllNotificationsRead = useCallback((role) => {
    updateCollection('notifications', (prev) =>
      prev.map((n) => (!role || n.recipientRole === role ? { ...n, read: true } : n))
    );
  }, [updateCollection]);

  const getCompanyById = useCallback((id) => store.companies.find((c) => c.id === id), [store.companies]);
  const getStudentById = useCallback((id) => store.students.find((s) => s.id === id), [store.students]);
  const getUserById = useCallback((id) => store.users.find((u) => u.id === id), [store.users]);
  const getInternshipById = useCallback((id) => store.internships.find((i) => i.id === id), [store.internships]);
  const getActiveInternshipById = useCallback((id) => store.activeInternships.find((ai) => ai.id === id), [store.activeInternships]);
  const getApplicationById = useCallback((id) => store.applications.find((a) => a.id === id), [store.applications]);
  const getAssessmentById = useCallback((id) => store.assessments.find((a) => a.id === id), [store.assessments]);
  const getQuestionsByAssessment = useCallback((id) => store.questions.filter((q) => q.assessmentId === id), [store.questions]);

  const value = useMemo(() => ({
    currentUser,
    login,
    logout,
    updateCurrentUser,
    toasts,
    addToast,
    removeToast,
    resetDemoData,
    ...store,
    setUsers,
    setCompanies,
    setInternships,
    setStudents,
    setApplications,
    setAssessments,
    setQuestions,
    setActiveInternships,
    setTasks,
    setAttendanceRecords,
    setFeedbacks,
    setEvaluations,
    setDocuments,
    setGuideAssignments,
    setNotifications,
    setActivityEvents,
    toggleNotificationRead,
    markAllNotificationsRead,
    getCompanyById,
    getStudentById,
    getUserById,
    getInternshipById,
    getActiveInternshipById,
    getApplicationById,
    getAssessmentById,
    getQuestionsByAssessment,
  }), [
    currentUser, login, logout, updateCurrentUser,
    toasts, addToast, removeToast, resetDemoData, store,
    setUsers, setCompanies, setInternships, setStudents, setApplications,
    setAssessments, setQuestions, setActiveInternships, setTasks,
    setAttendanceRecords, setFeedbacks, setEvaluations, setDocuments,
    setGuideAssignments, setNotifications, setActivityEvents,
    toggleNotificationRead, markAllNotificationsRead,
    getCompanyById, getStudentById, getUserById, getInternshipById,
    getActiveInternshipById, getApplicationById, getAssessmentById, getQuestionsByAssessment,
  ]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
