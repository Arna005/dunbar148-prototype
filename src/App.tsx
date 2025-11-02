import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Header from './components/Header';
import HomePage from './pages/HomePage';
import GroupsPage from './pages/GroupsPage';
import ProfilePage from './pages/ProfilePage';
import GroupDetailsPage from './pages/GroupDetailsPage';
import GroupFeedPage from './pages/GroupFeedPage';


function App() {
  return (
    <Router>
      <div className="App">
        {/* Fixed header visible on all pages */}
        <Header />
        
        {/* Main content area with route-specific content */}
        <main className="main-content">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/groups" element={<GroupsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            
            {/* Group-specific routes */}
            <Route path="/group/:groupId" element={<GroupDetailsPage />} />
            <Route path="/group/:groupId/feed" element={<GroupFeedPage />} />
            
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;