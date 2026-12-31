import { Route, Routes } from "react-router";
import AppShell from "./src/layout/AppShell.tsx";
import HomePage from "./pages/HomePage.tsx";
import TimelinePage from "./pages/TimelinePage.tsx";
import SleepPage from "./pages/SleepPage.tsx";
import JournalPage from "./pages/JournalPage.tsx";
import PatternsPage from "./pages/PatternsPage.tsx";
import ReportsPage from "./pages/ReportsPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import RequireAuth from "./src/layout/RequireAuth.tsx";
import CreatePage from "./pages/CreatePage.tsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/create" element={<CreatePage />} />
      <Route element={<RequireAuth />}>
        <Route element={<AppShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/sleep" element={<SleepPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/patterns" element={<PatternsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
