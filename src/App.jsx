import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Pages/Dashboard';
import ProDetail from './components/Pages/ProDetail';
import Rankings from './components/Pages/Rankings';
import MyProjects from './components/Pages/MyProjects';
import UserProfile from './components/Pages/UserProfile';
import ProjectSubmissions from './components/Pages/ProjectSubmissions';
import AdminAlerts from './components/Pages/AdminAlerts';
import LogInModal from './components/Modals/LogInModal';
import AddAccountModal from './components/Modals/AddAccountModal';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = React.useState(null);
  const [modalType, setModalType] = React.useState(null); // 'login' or null

  const openModal = (type) => setModalType(type);
  const closeModal = () => setModalType(null);

  const handleLogin = (user) => {
    setCurrentUser(user);
    closeModal();
  };

  const handleAddAccount = (newUser) => {
    // In production this would call the backend API
    // For now just a success notification inside the modal
    console.log('New account created:', newUser);
  };

  return (
    <Router>
      <div className="app-container">
        <Sidebar currentUser={currentUser} onAddAccountClick={() => openModal('addAccount')} />
        <div className="main-wrapper">
          <Header onLoginClick={() => openModal('login')} currentUser={currentUser} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard currentUser={currentUser} />} />
              <Route path="/pro-detail/:id" element={<ProDetail currentUser={currentUser} />} />
              <Route path="/rankings" element={<Rankings />} />
              <Route path="/project-submissions" element={<ProjectSubmissions />} />
              <Route path="/my-projects" element={<MyProjects currentUser={currentUser} />} />
              <Route path="/profile" element={<UserProfile currentUser={currentUser} />} />
              <Route path="/admin-alerts" element={<AdminAlerts currentUser={currentUser} />} />
            </Routes>
          </main>
        </div>
        
        {/* Modals */}
        {(!currentUser || modalType === 'login') && (
          <LogInModal 
            onLogin={handleLogin} 
            onClose={currentUser ? closeModal : null} 
          />
        )}
        {modalType === 'addAccount' && currentUser?.role === 'admin' && (
          <AddAccountModal onClose={closeModal} onAdd={handleAddAccount} />
        )}
      </div>
    </Router>
  );
}

export default App;
