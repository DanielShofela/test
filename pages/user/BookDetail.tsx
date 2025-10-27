
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLibrary } from '../../context/LibraryContext';
import { BookStatus } from '../../types';
import toast from 'react-hot-toast';
import { ArrowLeft, Calendar, User, Tag, Key } from 'lucide-react';

const BookDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { books, categories, borrowBook } = useLibrary();

    const book = books.find(b => b.id === parseInt(id || ''));
    const category = categories.find(c => c.id === book?.categoryId);
    
    const handleBorrow = async () => {
        if (book) {
            try {
                await borrowBook(book.id);
                toast.success(`You have successfully borrowed "${book.title}"!`);
                navigate('/user/borrows');
            } catch (error) {
                toast.error("Could not borrow this book. It may already be taken.");
            }
        }
    };

    if (!book) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-semibold">Book not found</h2>
                <button onClick={() => navigate(-1)} className="mt-4 text-primary-600">Go back</button>
            </div>
        );
    }

    return (
        <div>
             <button onClick={() => navigate(-1)} className="flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft size={16} className="mr-2"/>
                Back to Explore
            </button>
            <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <img src={book.coverImage} alt={book.title} className="w-full h-auto object-cover rounded-lg shadow-md" />
                    </div>
                    <div className="md:col-span-2">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{book.title}</h1>
                        <p className="text-xl text-gray-600 mt-2">{book.author}</p>
                        
                        <div className="mt-4 flex items-center space-x-4 text-sm text-gray-500">
                           <span className="flex items-center"><User size={14} className="mr-1.5"/> By {book.author}</span>
                           <span className="flex items-center"><Calendar size={14} className="mr-1.5"/> {book.publicationYear}</span>
                           {category && <span className="flex items-center"><Tag size={14} className="mr-1.5"/> {category.name}</span>}
                           <span className="flex items-center"><Key size={14} className="mr-1.5"/> {book.isbn}</span>
                        </div>

                        <p className="mt-6 text-gray-700 leading-relaxed">{book.description}</p>
                        
                        <div className="mt-8">
                            {book.status === BookStatus.AVAILABLE ? (
                                <button onClick={handleBorrow} className="w-full md:w-auto bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition">
                                    Borrow This Book
                                </button>
                            ) : (
                                <div className="w-full md:w-auto text-center bg-yellow-100 text-yellow-800 px-8 py-3 rounded-lg font-semibold">
                                    Currently Borrowed
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
