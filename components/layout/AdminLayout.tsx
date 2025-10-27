
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../navigation/Sidebar';
import Header from '../navigation/Header';
import { Book, Users, BarChart3, Library } from 'lucide-react';
import type { UserRole } from '../../types';
import { UserRole as UserRoleEnum } from '../../types';

const AdminLayout: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const getPageTitle = () => {
        const path = location.pathname.split('/').pop();
        switch(path) {
            case 'dashboard': return 'Dashboard';
            case 'books': return 'Manage Books';
            case 'users': return 'Manage Users';
            case 'borrowings': return 'Manage Borrowings';
            default: return 'Admin Panel';
        }
    }

    const adminNavItems = [
        { href: '/admin/dashboard', icon: <BarChart3 size={20} />, label: 'Dashboard' },
        { href: '/admin/books', icon: <Book size={20} />, label: 'Books' },
        { href: '/admin/users', icon: <Users size={20} />, label: 'Users' },
        { href: '/admin/borrowings', icon: <Library size={20} />, label: 'Borrowings' },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar 
                navItems={adminNavItems} 
                userRole={UserRoleEnum.ADMIN}
                isOpen={sidebarOpen}
                setIsOpen={setSidebarOpen}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header title={getPageTitle()} onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
