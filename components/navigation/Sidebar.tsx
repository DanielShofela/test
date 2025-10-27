
import React, { Fragment } from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types';

interface NavItem {
    href: string;
    icon: React.ReactNode;
    label: string;
}

interface SidebarProps {
    navItems: NavItem[];
    userRole: UserRole;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ navItems, userRole, isOpen, setIsOpen }) => {
    const { logout } = useAuth();
    
    const roleText = userRole === 'ADMIN' ? 'Admin Panel' : 'Reader Space';
    const roleColor = userRole === 'ADMIN' ? 'bg-secondary-600' : 'bg-primary-600';

    const sidebarContent = (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700">
                <div className="flex items-center space-x-2">
                    <BookOpen className="h-8 w-8 text-white" />
                    <span className="text-white text-lg font-semibold">Gemini Library</span>
                </div>
                <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-white md:hidden"
                    aria-label="Close sidebar"
                >
                    <X size={24} />
                </button>
            </div>
            <div className="flex items-center justify-center py-3">
                 <span className={`px-3 py-1 text-xs font-medium text-white rounded-full ${roleColor}`}>
                    {roleText}
                </span>
            </div>
            <nav className="flex-1 px-2 py-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors duration-200 ${
                                isActive
                                    ? 'bg-gray-900 text-white'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                            }`
                        }
                    >
                        {item.icon}
                        <span className="ml-3">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="px-2 py-4 mt-auto border-t border-gray-700">
                <button
                    onClick={logout}
                    className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-red-300 rounded-md hover:bg-red-900/50 hover:text-red-200"
                >
                    Logout
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Sidebar with Overlay */}
            <div
                className={`fixed inset-0 z-30 bg-black bg-opacity-50 transition-opacity md:hidden ${
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={() => setIsOpen(false)}
            ></div>
            <div
                className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-800 text-white transform transition-transform md:hidden ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {sidebarContent}
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
                <div className="flex flex-col flex-grow bg-gray-800 pt-0 overflow-y-auto">
                   {sidebarContent}
                </div>
            </div>
        </>
    );
};

export default Sidebar;
