
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import AdminLayout from '../components/layout/AdminLayout';
import UserLayout from '../components/layout/UserLayout';
import AuthLayout from '../components/layout/AuthLayout';
import HomePage from '../pages/HomePage';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageBooks from '../pages/admin/ManageBooks';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageBorrowings from '../pages/admin/ManageBorrowings';
import UserDashboard from '../pages/user/UserDashboard';
import MyBorrows from '../pages/user/MyBorrows';
import BookDetail from '../pages/user/BookDetail';

const AppRouter: React.FC = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen bg-gray-100">
                <div className="text-2xl font-semibold text-primary-600">Loading Library...</div>
            </div>
        );
    }

    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Route>

                {user?.role === UserRole.ADMIN && (
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<Navigate to="dashboard" />} />
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="books" element={<ManageBooks />} />
                        <Route path="users" element={<ManageUsers />} />
                        <Route path="borrowings" element={<ManageBorrowings />} />
                    </Route>
                )}
                
                {user?.role === UserRole.USER && (
                     <Route path="/user" element={<UserLayout />}>
                        <Route index element={<Navigate to="dashboard" />} />
                        <Route path="dashboard" element={<UserDashboard />} />
                        <Route path="borrows" element={<MyBorrows />} />
                        <Route path="book/:id" element={<BookDetail />} />
                    </Route>
                )}

                <Route path="*" element={<Navigate to={user ? (user.role === UserRole.ADMIN ? '/admin' : '/user') : '/'} />} />
            </Routes>
        </HashRouter>
    );
};

export default AppRouter;
