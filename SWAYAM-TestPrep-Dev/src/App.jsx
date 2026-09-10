import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import PdfScreen from './screens/PdfScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/practice" element={<QuizScreen />} />
          <Route path="/pdf" element={<PdfScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
