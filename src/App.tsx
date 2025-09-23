import React from 'react';
import { Routes, Route } from 'react-router-dom';
import FirstPage from './components/FirstPage/firstPage';
import SecondPage from './components/SecondPage/SecondPage';
import ThirdPage from './components/ThirdPage/ThirdPage';

const App: React.FC = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/second-page" element={<SecondPage />} />
        <Route path="/third-page" element={<ThirdPage />} />
      </Routes>
    </div>
  );
};

export default App;
