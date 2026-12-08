import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import { ToastContainer, LoadingState } from './components/ui';

// Layout
import PortalLayout from './layouts/PortalLayout';

// Auth
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));

// Company Portal Pages
const CompanyDashboard = lazy(() => import('./pages/company/CompanyDashboard'));
const InternshipManagement = lazy(() => import('./pages/company/InternshipManagement'));
const ApplicationsPage = lazy(() => import('./pages/company/ApplicationsPage'));
const CandidateReviewPage = lazy(() => import('./pages/company/CandidateReviewPage'));
const AssessmentsPage = lazy(() => import('./pages/company/AssessmentsPage'));
const SupervisorManagement = lazy(() => import('./pages/company/SupervisorManagement'));
const InternshipMonitoring = lazy(() => import('./pages/company/InternshipMonitoring'));
const CompanyReports = lazy(() => import('./pages/company/CompanyReports'));

// Supervisor Portal Pages
const SupervisorDashboard = lazy(() => import('./pages/supervisor/SupervisorDashboard'));
const MyInternsPage = lazy(() => import('./pages/supervisor/MyInternsPage'));
const TaskManagement = lazy(() => import('./pages/supervisor/TaskManagement'));
const SubmissionReview = lazy(() => import('./pages/supervisor/SubmissionReview'));
const AttendanceGeofencePage = lazy(() => import('./pages/supervisor/AttendanceGeofencePage'));
const ProgressMonitoringPage = lazy(() => import('./pages/supervisor/ProgressMonitoringPage'));
const SupervisorEvaluationsPage = lazy(() => import('./pages/supervisor/SupervisorEvaluationsPage'));
const SupervisorDocumentsPage = lazy(() => import('./pages/supervisor/SupervisorDocumentsPage'));

// Guide Portal Pages
const GuideDashboard = lazy(() => import('./pages/guide/GuideDashboard'));
const AssignedStudents = lazy(() => import('./pages/guide/AssignedStudents'));
const GuideMonitoring = lazy(() => import('./pages/guide/GuideMonitoring'));
const GuideTasks = lazy(() => import('./pages/guide/GuideTasks'));
const GuideReports = lazy(() => import('./pages/guide/GuideReports'));
const GuideAttendance = lazy(() => import('./pages/guide/GuideAttendance'));
const GuideFeedback = lazy(() => import('./pages/guide/GuideFeedback'));
const GuideEvaluations = lazy(() => import('./pages/guide/GuideEvaluations'));
const GuideAnalytics = lazy(() => import('./pages/guide/GuideAnalytics'));

// Admin Portal Pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const StudentRecords = lazy(() => import('./pages/admin/StudentRecords'));
const InternshipOversight = lazy(() => import('./pages/admin/InternshipOversight'));
const CompanyAdminManagement = lazy(() => import('./pages/admin/CompanyAdminManagement'));
const SupervisorRecords = lazy(() => import('./pages/admin/SupervisorRecords'));
const GuideAdminManagement = lazy(() => import('./pages/admin/GuideAdminManagement'));
const GuideAssignments = lazy(() => import('./pages/admin/GuideAssignments'));
const UserManagement = lazy(() => import('./pages/admin/UserManagement'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const ActivityNotifications = lazy(() => import('./pages/admin/ActivityNotifications'));

// Shared Pages
const NotificationsPage = lazy(() => import('./pages/shared/NotificationsPage'));
const ProfileSettingsPage = lazy(() => import('./pages/shared/ProfileSettingsPage'));

function RootRedirect() {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  const role = currentUser.role || 'company';
  return <Navigate to={`/${role}/dashboard`} replace />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingState text="Loading portal..." />}>
          <Routes>
            {/* Public / Auth */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<RootRedirect />} />

            {/* Company Portal */}
            <Route path="/company" element={<PortalLayout role="company" />}>
              <Route index element={<Navigate to="/company/dashboard" replace />} />
              <Route path="dashboard" element={<CompanyDashboard />} />
              <Route path="internships" element={<InternshipManagement />} />
              <Route path="applications" element={<ApplicationsPage />} />
              <Route path="candidates" element={<CandidateReviewPage />} />
              <Route path="assessments" element={<AssessmentsPage />} />
              <Route path="supervisors" element={<SupervisorManagement />} />
              <Route path="monitoring" element={<InternshipMonitoring />} />
              <Route path="reports" element={<CompanyReports />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="settings" element={<ProfileSettingsPage />} />
            </Route>

            {/* Supervisor Portal */}
            <Route path="/supervisor" element={<PortalLayout role="supervisor" />}>
              <Route index element={<Navigate to="/supervisor/dashboard" replace />} />
              <Route path="dashboard" element={<SupervisorDashboard />} />
              <Route path="interns" element={<MyInternsPage />} />
              <Route path="tasks" element={<TaskManagement />} />
              <Route path="submissions" element={<SubmissionReview />} />
              <Route path="attendance" element={<AttendanceGeofencePage />} />
              <Route path="progress" element={<ProgressMonitoringPage />} />
              <Route path="evaluations" element={<SupervisorEvaluationsPage />} />
              <Route path="documents" element={<SupervisorDocumentsPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="settings" element={<ProfileSettingsPage />} />
            </Route>

            {/* Guide Portal */}
            <Route path="/guide" element={<PortalLayout role="guide" />}>
              <Route index element={<Navigate to="/guide/dashboard" replace />} />
              <Route path="dashboard" element={<GuideDashboard />} />
              <Route path="students" element={<AssignedStudents />} />
              <Route path="monitoring" element={<GuideMonitoring />} />
              <Route path="tasks" element={<GuideTasks />} />
              <Route path="reports" element={<GuideReports />} />
              <Route path="attendance" element={<GuideAttendance />} />
              <Route path="feedback" element={<GuideFeedback />} />
              <Route path="evaluations" element={<GuideEvaluations />} />
              <Route path="analytics" element={<GuideAnalytics />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="settings" element={<ProfileSettingsPage />} />
            </Route>

            {/* Admin Portal */}
            <Route path="/admin" element={<PortalLayout role="admin" />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="students" element={<StudentRecords />} />
              <Route path="internships" element={<InternshipOversight />} />
              <Route path="companies" element={<CompanyAdminManagement />} />
              <Route path="supervisors" element={<SupervisorRecords />} />
              <Route path="guides" element={<GuideAdminManagement />} />
              <Route path="assignments" element={<GuideAssignments />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="reports" element={<AdminReports />} />
              <Route path="activity" element={<ActivityNotifications />} />
              <Route path="settings" element={<ProfileSettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<RootRedirect />} />
          </Routes>
        </Suspense>

        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
