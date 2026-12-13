// Eski URL va aliaslarni React sahifalariga bog'laydi.
import React from 'react';
import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useRouteEffects } from './hooks/use-route-effects.js';
import { LoadingState } from './components/ui/loading-state.jsx';
const LegacyTestsPage = lazy(() =>
  import('./pages/student/legacy-tests-page.js').then((module) => ({
    default: module.LegacyTestsPage,
  }))
);
const LandingPage = lazy(() =>
  import('./pages/student/landing-page.js').then((module) => ({
    default: module.LandingPage,
  }))
);
const ResultPage = lazy(() =>
  import('./pages/student/result-page.js').then((module) => ({
    default: module.ResultPage,
  }))
);
const AdminLoginPage = lazy(() =>
  import('./pages/teacher/admin-login-page.js').then((module) => ({
    default: module.AdminLoginPage,
  }))
);
const StudentEntryWizardPage = lazy(() =>
  import('./pages/student/student-entry-wizard-page.js').then((module) => ({
    default: module.StudentEntryWizardPage,
  }))
);
const TestRunnerPage = lazy(() =>
  import('./pages/student/test-runner-page.js').then((module) => ({
    default: module.TestRunnerPage,
  }))
);
const SuperAdminDashboardPage = lazy(() =>
  import('./pages/super-admin/super-admin-dashboard-page.js').then((module) => ({
    default: module.SuperAdminDashboardPage,
  }))
);
const SuperAdminBankPage = lazy(() =>
  import('./pages/super-admin/super-admin-bank-page.js').then((module) => ({
    default: module.SuperAdminBankPage,
  }))
);
const TeacherDashboardPage = lazy(() =>
  import('./pages/teacher/teacher-dashboard-page.js').then((module) => ({
    default: module.TeacherDashboardPage,
  }))
);
const TeacherResultsPage = lazy(() =>
  import('./pages/teacher/teacher-results-page.js').then((module) => ({
    default: module.TeacherResultsPage,
  }))
);
const TeacherLibraryPage = lazy(() =>
  import('./pages/teacher/teacher-library-page.js').then((module) => ({
    default: module.TeacherLibraryPage,
  }))
);
const TeacherClassesPage = lazy(() =>
  import('./pages/teacher/teacher-classes-page.js').then((module) => ({
    default: module.TeacherClassesPage,
  }))
);
const TeacherSettingsPage = lazy(() =>
  import('./pages/teacher/teacher-settings-page.js').then((module) => ({
    default: module.TeacherSettingsPage,
  }))
);
const TeacherTestEditorPage = lazy(() =>
  import('./pages/teacher/teacher-test-editor-page.js').then((module) => ({
    default: module.TeacherTestEditorPage,
  }))
);
const TeacherTestsPage = lazy(() =>
  import('./pages/teacher/teacher-tests-page.js').then((module) => ({
    default: module.TeacherTestsPage,
  }))
);
const TeacherBlockPage = lazy(() =>
  import('./pages/teacher/teacher-block-page.jsx').then((module) => ({ default: module.TeacherBlockPage }))
);
export function App() {
  const location = useLocation();
  useRouteEffects();
  return (
    <Suspense fallback={<LoadingState />}>
      <Routes>
        <Route path="/oqituvchi/blok-test" element={<TeacherBlockPage />} />
        <Route path="/eski-testlar.html" element={<LegacyTestsPage key={location.pathname} />} />
        <Route path="/eski-testlar" element={<LegacyTestsPage key={location.pathname} />} />
        <Route path="/eski-testlar/" element={<LegacyTestsPage key={location.pathname} />} />
        <Route path="/index.html" element={<LandingPage key={location.pathname} />} />
        <Route path="/" element={<LandingPage key={location.pathname} />} />
        <Route path="/natija.html" element={<ResultPage key={location.pathname} />} />
        <Route path="/natija" element={<ResultPage key={location.pathname} />} />
        <Route path="/natija/" element={<ResultPage key={location.pathname} />} />
        <Route path="/teacher.html" element={<AdminLoginPage key={location.pathname} />} />
        <Route path="/oqituvchi/kirish" element={<AdminLoginPage key={location.pathname} />} />
        <Route path="/oqituvchi/kirish/" element={<AdminLoginPage key={location.pathname} />} />
        <Route path="/test-kirish.html" element={<StudentEntryWizardPage key={location.pathname} />} />
        <Route path="/test-kirish" element={<StudentEntryWizardPage key={location.pathname} />} />
        <Route path="/test-kirish/" element={<StudentEntryWizardPage key={location.pathname} />} />
        <Route path="/test.html" element={<TestRunnerPage key={location.pathname} />} />
        <Route path="/test" element={<TestRunnerPage key={location.pathname} />} />
        <Route path="/test/" element={<TestRunnerPage key={location.pathname} />} />
        <Route path="/bosh-admin/index.html" element={<SuperAdminDashboardPage key={location.pathname} />} />
        <Route path="/bosh-admin" element={<SuperAdminDashboardPage key={location.pathname} />} />
        <Route path="/bosh-admin/" element={<SuperAdminDashboardPage key={location.pathname} />} />
        <Route path="/bosh-admin/umumiy-bank.html" element={<SuperAdminBankPage key={location.pathname} />} />
        <Route path="/bosh-admin/umumiy-bank" element={<SuperAdminBankPage key={location.pathname} />} />
        <Route path="/bosh-admin/umumiy-bank/" element={<SuperAdminBankPage key={location.pathname} />} />
        <Route path="/oqituvchi/index.html" element={<TeacherDashboardPage key={location.pathname} />} />
        <Route path="/oqituvchi" element={<TeacherDashboardPage key={location.pathname} />} />
        <Route path="/oqituvchi/" element={<TeacherDashboardPage key={location.pathname} />} />
        <Route path="/oqituvchi/kirish.html" element={<AdminLoginPage key={location.pathname} />} />
        <Route path="/oqituvchi/natijalar.html" element={<TeacherResultsPage key={location.pathname} />} />
        <Route path="/oqituvchi/natijalar" element={<TeacherResultsPage key={location.pathname} />} />
        <Route path="/oqituvchi/natijalar/" element={<TeacherResultsPage key={location.pathname} />} />
        <Route
          path="/oqituvchi/savollar-bazasi.html"
          element={<TeacherLibraryPage key={location.pathname} />}
        />
        <Route path="/oqituvchi/savollar-bazasi" element={<TeacherLibraryPage key={location.pathname} />} />
        <Route path="/oqituvchi/savollar-bazasi/" element={<TeacherLibraryPage key={location.pathname} />} />
        <Route path="/oqituvchi/sinflar.html" element={<TeacherClassesPage key={location.pathname} />} />
        <Route path="/oqituvchi/sinflar" element={<TeacherClassesPage key={location.pathname} />} />
        <Route path="/oqituvchi/sinflar/" element={<TeacherClassesPage key={location.pathname} />} />
        <Route path="/oqituvchi/sozlamalar.html" element={<TeacherSettingsPage key={location.pathname} />} />
        <Route path="/oqituvchi/sozlamalar" element={<TeacherSettingsPage key={location.pathname} />} />
        <Route path="/oqituvchi/sozlamalar/" element={<TeacherSettingsPage key={location.pathname} />} />
        <Route
          path="/oqituvchi/test-tahrir.html"
          element={<TeacherTestEditorPage key={location.pathname} />}
        />
        <Route path="/oqituvchi/test-tahrir" element={<TeacherTestEditorPage key={location.pathname} />} />
        <Route path="/oqituvchi/test-tahrir/" element={<TeacherTestEditorPage key={location.pathname} />} />
        <Route path="/oqituvchi/testlar.html" element={<TeacherTestsPage key={location.pathname} />} />
        <Route path="/oqituvchi/testlar" element={<TeacherTestsPage key={location.pathname} />} />
        <Route path="/oqituvchi/testlar/" element={<TeacherTestsPage key={location.pathname} />} />
      </Routes>
    </Suspense>
  );
}
