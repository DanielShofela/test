
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Book, Borrowing, User, Category } from '../types';
import { libraryService } from '../services/libraryService';
import { useAuth } from './AuthContext';

interface LibraryContextType {
    books: Book[];
    borrowings: Borrowing[];
    users: User[];
    categories: Category[];
    isLoading: boolean;
    fetchData: () => Promise<void>;
    addBook: (book: Omit<Book, 'id'>) => Promise<void>;
    updateBook: (book: Book) => Promise<void>;
    deleteBook: (bookId: number) => Promise<void>;
    borrowBook: (bookId: number) => Promise<void>;
    returnBook: (borrowingId: number) => Promise<void>;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [books, setBooks] = useState<Book[]>([]);
    const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAuth();

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [booksData, borrowingsData, usersData, categoriesData] = await Promise.all([
                libraryService.getBooks(),
                libraryService.getBorrowings(),
                libraryService.getUsers(),
                libraryService.getCategories(),
            ]);
            setBooks(booksData);
            setBorrowings(borrowingsData);
            setUsers(usersData);
            setCategories(categoriesData);
        } catch (error) {
            console.error("Failed to fetch library data", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const addBook = async (book: Omit<Book, 'id'>) => {
        await libraryService.addBook(book);
        await fetchData();
    };

    const updateBook = async (book: Book) => {
        await libraryService.updateBook(book);
        await fetchData();
    };

    const deleteBook = async (bookId: number) => {
        await libraryService.deleteBook(bookId);
        await fetchData();
    };
    
    const borrowBook = async (bookId: number) => {
        if (!user) throw new Error("User not logged in");
        await libraryService.borrowBook(bookId, user.id);
        await fetchData();
    };

    const returnBook = async (borrowingId: number) => {
        await libraryService.returnBook(borrowingId);
        await fetchData();
    };

    return (
        <LibraryContext.Provider value={{ books, borrowings, users, categories, isLoading, fetchData, addBook, updateBook, deleteBook, borrowBook, returnBook }}>
            {children}
        </LibraryContext.Provider>
    );
};

export const useLibrary = () => {
    const context = useContext(LibraryContext);
    if (context === undefined) {
        throw new Error('useLibrary must be used within a LibraryProvider');
    }
    return context;
};
