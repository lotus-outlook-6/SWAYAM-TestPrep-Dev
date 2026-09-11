import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import PdfScreen from './screens/PdfScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/rms" replace />} />
        <Route element={<MainLayout />}>
          <Route path="/:subjectId" element={<HomeScreen />} />
          <Route path="/:subjectId/practice" element={<QuizScreen />} />
          <Route path="/:subjectId/pdf" element={<PdfScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
