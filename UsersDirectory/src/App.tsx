import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UsersPage from './pages/UsersPage';
import UserDetailPage from './pages/UserDetailPage';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<UsersPage />} />
      <Route path="/user/:id" element={<UserDetailPage />} />
    </Routes>
  );
};

export default App;