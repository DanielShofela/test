
import React, { useMemo } from 'react';
import { useLibrary } from '../../context/LibraryContext';

const ManageBorrowings: React.FC = () => {
    const { borrowings, books, users, isLoading } = useLibrary();

    const dataMap = useMemo(() => {
        const bookMap = new Map(books.map(b => [b.id, b.title]));
        const userMap = new Map(users.map(u => [u.id, u.name]));
        return { bookMap, userMap };
    }, [books, users]);

    if (isLoading) {
        return <div>Loading borrowing records...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-6">Borrowing History</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Borrowed At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Returned At</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {borrowings.map(b => (
                            <tr key={b.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{dataMap.bookMap.get(b.bookId) || 'Unknown Book'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dataMap.userMap.get(b.userId) || 'Unknown User'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(b.borrowedAt).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{b.returnedAt ? new Date(b.returnedAt).toLocaleDateString() : 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {b.returnedAt ? (
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                            Returned
                                        </span>
                                    ) : (
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                            Active
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageBorrowings;
