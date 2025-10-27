
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { LibraryProvider } from './context/LibraryContext';
import AppRouter from './router/AppRouter';
import { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
    return (
        <AuthProvider>
            <LibraryProvider>
                <AppRouter />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        success: {
                            style: {
                                background: 'white',
                                color: '#059669',
                                border: '1px solid #059669',
                            },
                        },
                        error: {
                            style: {
                                background: 'white',
                                color: '#dc2626',
                                border: '1px solid #dc2626',
                            },
                        },
                    }}
                />
            </LibraryProvider>
        </AuthProvider>
    );
};

export default App;
