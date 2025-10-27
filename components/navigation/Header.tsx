
import React from 'react';
import { Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
    title: string;
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
    const { user } = useAuth();

    return (
        <header className="relative z-10 flex items-center justify-between h-16 bg-white border-b border-gray-200 px-4 md:px-8 md:ml-64">
            <div className="flex items-center">
                <button
                    onClick={onMenuClick}
                    className="text-gray-500 focus:outline-none focus:text-gray-700 md:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={24} />
                </button>
                <h1 className="text-xl font-semibold text-gray-800 ml-4 md:ml-0">{title}</h1>
            </div>
            <div className="flex items-center">
                <div className="flex flex-col items-end text-sm">
                    <span className="font-semibold text-gray-700">{user?.name}</span>
                    <span className="text-gray-500">{user?.email}</span>
                </div>
                <div className="ml-4 h-10 w-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {user?.name.charAt(0).toUpperCase()}
                </div>
            </div>
        </header>
    );
};

export default Header;
