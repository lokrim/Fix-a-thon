import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Workspace from './pages/Workspace';
import AdminPanel from './pages/AdminPanel';
import Navbar from './components/Navbar';
import GlobalProvider from './store/index';

const App = () => {
    return (
        <GlobalProvider>
            <div className="app-container">
                <Navbar />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/workspace/:id" element={<Workspace />} />
                    <Route path="/admin" element={<AdminPanel />} />
                </Routes>
            </div>
        </GlobalProvider>
    );
};

export default App;
