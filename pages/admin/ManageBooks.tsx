
import React, { useState, useMemo } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import type { Book } from '../../types';
import { Plus, Edit, Trash2 } from 'lucide-react';
import BookFormModal from '../../components/admin/BookFormModal';
import ConfirmationModal from '../../components/common/ConfirmationModal';
import toast from 'react-hot-toast';

const ManageBooks: React.FC = () => {
    const { books, categories, deleteBook, isLoading } = useLibrary();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

    const categoryMap = useMemo(() => {
        return categories.reduce((acc, cat) => {
            acc[cat.id] = cat.name;
            return acc;
        }, {} as Record<number, string>);
    }, [categories]);

    const handleAddBook = () => {
        setSelectedBook(null);
        setIsFormOpen(true);
    };

    const handleEditBook = (book: Book) => {
        setSelectedBook(book);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (book: Book) => {
        setBookToDelete(book);
        setIsConfirmOpen(true);
    };
    
    const confirmDelete = async () => {
        if(bookToDelete) {
            try {
                await deleteBook(bookToDelete.id);
                toast.success(`Book "${bookToDelete.title}" deleted.`);
            } catch (error) {
                toast.error("Failed to delete book.");
            } finally {
                setIsConfirmOpen(false);
                setBookToDelete(null);
            }
        }
    };

    if (isLoading && books.length === 0) {
        return <div>Loading books...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">Book Collection</h2>
                <button onClick={handleAddBook} className="flex items-center bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition">
                    <Plus size={20} className="mr-2" />
                    Add Book
                </button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cover</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title & Author</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ISBN</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {books.map(book => (
                            <tr key={book.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <img src={book.coverImage} alt={book.title} className="w-12 h-16 object-cover rounded"/>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{book.title}</div>
                                    <div className="text-sm text-gray-500">{book.author}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{categoryMap[book.categoryId] || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{book.isbn}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${book.status === 'AVAILABLE' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {book.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleEditBook(book)} className="text-primary-600 hover:text-primary-900 mr-4"><Edit size={18}/></button>
                                    <button onClick={() => handleDeleteClick(book)} className="text-red-600 hover:text-red-900"><Trash2 size={18}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <BookFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                book={selectedBook}
            />

            <ConfirmationModal
                isOpen={isConfirmOpen}
                onClose={() => setIsConfirmOpen(false)}
                onConfirm={confirmDelete}
                title="Confirm Deletion"
                message={`Are you sure you want to delete the book "${bookToDelete?.title}"? This action cannot be undone.`}
            />
        </div>
    );
};

export default ManageBooks;
