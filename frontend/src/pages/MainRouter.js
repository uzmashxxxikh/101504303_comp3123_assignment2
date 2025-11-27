import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';

const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* We will add the other pages in the next step */}
    </Routes>
  );
};

export default MainRouter;