// src/App.jsx
import React, { useState } from 'react';
import { EquipmentProvider } from './context/EquipmentContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import FarmerDashboard from './components/dashboard/FarmerDashboard';
import EquipmentList from './components/equipment/EquipmentList';
import MaintenanceSchedule from './components/maintenance/MaintenanceSchedule';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import './App.css';

// Main App Content Component
const AppContent = () => {
    const [currentView, setCurrentView] = useState('dashboard');
    const [showLogin, setShowLogin] = useState(true);
    const { isAuthenticated, user, logout } = useAuth();

    if (!isAuthenticated) {
        return (
            <div className="auth-container">
                {showLogin ? (
                    <>
                        <Login />
                        <p className="toggle-auth">
                            Don't have an account?{' '}
                            <button onClick={() => setShowLogin(false)}>
                                Register Here
                            </button>
                        </p>
                    </>
                ) : (
                    <>
                        <Register />
                        <p className="toggle-auth">
                            Already have an account?{' '}
                            <button onClick={() => setShowLogin(true)}>
                                Login Here
                            </button>
                        </p>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="app">
            <nav className="main-nav">
                <h1>🌾 AgroFarm Equipment Management</h1>
                <div className="nav-links">
                    <button 
                        className={currentView === 'dashboard' ? 'active' : ''}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        Dashboard
                    </button>
                    <button 
                        className={currentView === 'equipment' ? 'active' : ''}
                        onClick={() => setCurrentView('equipment')}
                    >
                        Equipment
                    </button>
                    <button 
                        className={currentView === 'maintenance' ? 'active' : ''}
                        onClick={() => setCurrentView('maintenance')}
                    >
                        Maintenance
                    </button>
                    <button 
                        className={currentView === 'rentals' ? 'active' : ''}
                        onClick={() => setCurrentView('rentals')}
                    >
                        My Rentals
                    </button>
                    <span className="user-name">Welcome, {user?.firstName || user?.email}</span>
                    <button onClick={logout} className="logout-btn">Logout</button>
                </div>
            </nav>

            <main>
                {currentView === 'dashboard' && <FarmerDashboard />}
                {currentView === 'equipment' && <EquipmentList />}
                {currentView === 'maintenance' && <MaintenanceSchedule />}
                {currentView === 'rentals' && (
                    <div className="rentals-page">
                        <h2>My Rentals</h2>
                        <p>Your rental history will appear here</p>
                    </div>
                )}
            </main>
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <EquipmentProvider>
                <AppContent />
            </EquipmentProvider>
        </AuthProvider>
    );
}

export default App;