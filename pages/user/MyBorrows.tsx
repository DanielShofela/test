
import React, { useMemo } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { useAuth } from '../../context/AuthContext';
import { Book, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const MyBorrows: React.FC = () => {
    const { borrowings, books, returnBook, isLoading } = useLibrary();
    const { user } = useAuth();
    
    const [currentBorrows, pastBorrows] = useMemo(() => {
        if (!user) return [[], []];
        const userBorrows = borrowings.filter(b => b.userId === user.id);
        const current = userBorrows.filter(b => b.returnedAt === null);
        const past = userBorrows.filter(b => b.returnedAt !== null);
        return [current, past];
    }, [borrowings, user]);

    const bookMap = useMemo(() => {
        return new Map(books.map(b => [b.id, b]));
    }, [books]);
    
    const handleReturn = async (borrowingId: number) => {
        try {
            await returnBook(borrowingId);
            toast.success("Book returned successfully!");
        } catch (error) {
            toast.error("Failed to return the book.");
        }
    };
    
    const BorrowingCard: React.FC<{ borrowing: typeof borrowings[0], isCurrent: boolean }> = ({ borrowing, isCurrent }) => {
        const book = bookMap.get(borrowing.bookId);
        if (!book) return null;

        return (
            <div className="bg-white p-4 rounded-lg shadow-md flex items-start space-x-4">
                <img src={book.coverImage} alt={book.title} className="w-20 h-28 object-cover rounded-md flex-shrink-0" />
                <div className="flex-grow">
                    <h3 className="font-bold text-lg text-gray-800">{book.title}</h3>
                    <p className="text-sm text-gray-500">{book.author}</p>
                    <p className="text-xs text-gray-400 mt-2">Borrowed on: {new Date(borrowing.borrowedAt).toLocaleDateString()}</p>
                    {!isCurrent && borrowing.returnedAt && (
                        <p className="text-xs text-gray-400">Returned on: {new Date(borrowing.returnedAt).toLocaleDateString()}</p>
                    )}
                </div>
                {isCurrent && (
                     <button onClick={() => handleReturn(borrowing.id)} className="bg-secondary-500 text-white px-3 py-1.5 text-sm rounded-md hover:bg-secondary-600 transition self-center">
                        Return Book
                    </button>
                )}
            </div>
        );
    };

    if (isLoading) return <div>Loading your records...</div>

    return (
        <div>
            <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 flex items-center"><Book size={24} className="mr-2 text-primary-600" /> Current Borrows</h2>
                {currentBorrows.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {currentBorrows.map(b => <BorrowingCard key={b.id} borrowing={b} isCurrent={true} />)}
                    </div>
                ) : (
                    <p className="text-gray-500">You have no books currently borrowed.</p>
                )}
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-4 flex items-center"><CheckCircle size={24} className="mr-2 text-secondary-600" /> Borrowing History</h2>
                {pastBorrows.length > 0 ? (
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {pastBorrows.map(b => <BorrowingCard key={b.id} borrowing={b} isCurrent={false} />)}
                    </div>
                ) : (
                    <p className="text-gray-500">Your borrowing history is empty.</p>
                )}
            </section>
        </div>
    );
};

export default MyBorrows;
