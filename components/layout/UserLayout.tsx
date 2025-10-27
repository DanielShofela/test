
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../navigation/Sidebar';
import Header from '../navigation/Header';
import { Book, Library, Compass } from 'lucide-react';
import { UserRole } from '../../types';

const UserLayout: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const getPageTitle = () => {
        if (location.pathname.includes('/user/book/')) return 'Book Details';
        const path = location.pathname.split('/').pop();
        switch(path) {
            case 'dashboard': return 'Explore Books';
            case 'borrows': return 'My Borrows';
            default: return 'Library';
        }
    }

    const userNavItems = [
        { href: '/user/dashboard', icon: <Compass size={20} />, label: 'Explore' },
        { href: '/user/borrows', icon: <Library size={20} />, label: 'My Borrows' },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar 
                navItems={userNavItems} 
                userRole={UserRole.USER}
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

export default UserLayout;
