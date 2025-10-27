
import React from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { Book, Users, Library, CheckCircle } from 'lucide-react';
import { BookStatus } from '../../types';

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: number | string, color: string }> = ({ icon, title, value, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className={`p-3 rounded-full mr-4 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const { books, users, borrowings } = useLibrary();

    const totalBooks = books.length;
    const totalUsers = users.length;
    const activeBorrows = borrowings.filter(b => b.returnedAt === null).length;
    const availableBooks = books.filter(b => b.status === BookStatus.AVAILABLE).length;

    return (
        <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<Book size={24} className="text-white"/>} title="Total Books" value={totalBooks} color="bg-blue-500" />
                <StatCard icon={<Users size={24} className="text-white"/>} title="Total Users" value={totalUsers} color="bg-green-500" />
                <StatCard icon={<Library size={24} className="text-white"/>} title="Active Borrows" value={activeBorrows} color="bg-yellow-500" />
                <StatCard icon={<CheckCircle size={24} className="text-white"/>} title="Available Books" value={availableBooks} color="bg-indigo-500" />
            </div>
            {/* Additional dashboard content can be added here */}
        </div>
    );
};

export default AdminDashboard;
