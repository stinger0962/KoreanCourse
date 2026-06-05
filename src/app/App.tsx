import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import { LandingPage } from './LandingPage';
import { LearnPage } from './LearnPage';
import { PlaygroundPage } from './PlaygroundPage';
import { ProgressPage } from './ProgressPage';
import { ResourcesPage } from './ResourcesPage';

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="learn" element={<LearnPage />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="playground" element={<PlaygroundPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
