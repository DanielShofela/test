
import React from 'react';
import { Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const AuthLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
             <div className="mb-8 flex items-center space-x-3 text-primary-700">
                <BookOpen className="h-10 w-10" />
                <h1 className="text-3xl font-bold">Gemini Library Manager</h1>
            </div>
            <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
