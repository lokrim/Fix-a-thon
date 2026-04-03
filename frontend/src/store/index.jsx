import React from 'react';
import { AuthProvider } from './authContext';
import { TaskProvider } from './taskContext';
const GlobalProvider = ({ children }) => {
    return (
        <AuthProvider>
            <TaskProvider>
                {children}
            </TaskProvider>
        </AuthProvider>
    );
}

export default GlobalProvider;
