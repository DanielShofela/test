
import React, { useState, useEffect } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { geminiService } from '../../services/geminiService';
import type { Book } from '../../types';
import { BookStatus } from '../../types';
import toast from 'react-hot-toast';
import { Sparkles, X } from 'lucide-react';

interface BookFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    book: Book | null;
}

const BookFormModal: React.FC<BookFormModalProps> = ({ isOpen, onClose, book }) => {
    const { categories, addBook, updateBook } = useLibrary();
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        categoryId: '',
        isbn: '',
        publicationYear: '',
        coverImage: 'https://picsum.photos/300/450',
        description: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        if (book) {
            setFormData({
                title: book.title,
                author: book.author,
                categoryId: book.categoryId.toString(),
                isbn: book.isbn,
                publicationYear: book.publicationYear.toString(),
                coverImage: book.coverImage,
                description: book.description,
            });
        } else {
            setFormData({
                title: '',
                author: '',
                categoryId: categories.length > 0 ? categories[0].id.toString() : '',
                isbn: '',
                publicationYear: '',
                coverImage: `https://picsum.photos/seed/${Date.now()}/300/450`,
                description: '',
            });
        }
    }, [book, isOpen, categories]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenerateDescription = async () => {
        if (!formData.title || !formData.author) {
            toast.error('Please enter a title and author first.');
            return;
        }
        setIsGenerating(true);
        try {
            const description = await geminiService.generateBookDescription(formData.title, formData.author);
            setFormData({ ...formData, description });
            toast.success("Description generated!");
        } catch (error) {
            toast.error("Failed to generate description.");
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const bookData = {
                ...formData,
                publicationYear: parseInt(formData.publicationYear),
                categoryId: parseInt(formData.categoryId),
            };
            if (book) {
                await updateBook({ ...book, ...bookData });
                toast.success("Book updated successfully!");
            } else {
                await addBook({ ...bookData, status: BookStatus.AVAILABLE });
                toast.success("Book added successfully!");
            }
            onClose();
        } catch (error) {
            toast.error("An error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">{book ? 'Edit Book' : 'Add New Book'}</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium">Title</label>
                            <input name="title" value={formData.title} onChange={handleChange} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Author</label>
                            <input name="author" value={formData.author} onChange={handleChange} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium">Category</label>
                            <select name="categoryId" value={formData.categoryId} onChange={handleChange} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm">
                                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">ISBN</label>
                            <input name="isbn" value={formData.isbn} onChange={handleChange} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Publication Year</label>
                            <input type="number" name="publicationYear" value={formData.publicationYear} onChange={handleChange} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm"/>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows={4} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm"></textarea>
                        <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="mt-2 flex items-center text-sm text-primary-600 hover:text-primary-800 disabled:opacity-50">
                            <Sparkles size={16} className="mr-2" />
                            {isGenerating ? 'Generating...' : 'Generate with AI'}
                        </button>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Cover Image URL</label>
                        <input name="coverImage" value={formData.coverImage} onChange={handleChange} required className="mt-1 w-full border-gray-300 rounded-md shadow-sm"/>
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 disabled:bg-primary-300">
                            {isSubmitting ? 'Saving...' : 'Save Book'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookFormModal;
