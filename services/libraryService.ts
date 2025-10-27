
import { UserRole, BookStatus } from '../types';
import type { User, Book, Borrowing, Category } from '../types';

// Mock Data
let users: User[] = [
    { id: 1, name: 'Admin User', email: 'admin@library.com', passwordHash: 'hashed_admin_password', role: UserRole.ADMIN },
    { id: 2, name: 'John Doe', email: 'john@example.com', passwordHash: 'hashed_user_password', role: UserRole.USER },
    { id: 3, name: 'Jane Smith', email: 'jane@example.com', passwordHash: 'hashed_user_password', role: UserRole.USER },
];

let categories: Category[] = [
    { id: 1, name: 'Science Fiction' },
    { id: 2, name: 'Fantasy' },
    { id: 3, name: 'Mystery' },
    { id: 4, name: 'Biography' },
];

let books: Book[] = [
    { id: 1, title: 'Dune', author: 'Frank Herbert', categoryId: 1, isbn: '9780441013593', publicationYear: 1965, coverImage: 'https://picsum.photos/seed/dune/300/450', description: 'A sweeping epic of politics, religion, and adventure on a desert planet.', status: BookStatus.AVAILABLE },
    { id: 2, title: 'The Hobbit', author: 'J.R.R. Tolkien', categoryId: 2, isbn: '9780618260300', publicationYear: 1937, coverImage: 'https://picsum.photos/seed/hobbit/300/450', description: 'The enchanting prelude to The Lord of the Rings, following Bilbo Baggins on an unexpected journey.', status: BookStatus.BORROWED },
    { id: 3, title: 'And Then There Were None', author: 'Agatha Christie', categoryId: 3, isbn: '9780312330873', publicationYear: 1939, coverImage: 'https://picsum.photos/seed/agatha/300/450', description: 'Ten strangers are lured to an isolated island and picked off one by one. Who is the killer?', status: BookStatus.AVAILABLE },
    { id: 4, title: 'Steve Jobs', author: 'Walter Isaacson', categoryId: 4, isbn: '9781451648539', publicationYear: 2011, coverImage: 'https://picsum.photos/seed/jobs/300/450', description: 'The definitive biography of the visionary co-founder of Apple.', status: BookStatus.AVAILABLE },
];

let borrowings: Borrowing[] = [
    { id: 1, userId: 2, bookId: 2, borrowedAt: '2023-10-01T10:00:00Z', returnedAt: null },
];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Mock API
class LibraryService {
    async getUsers(): Promise<User[]> {
        await delay(200);
        return [...users];
    }
    
    async getCategories(): Promise<Category[]> {
        await delay(200);
        return [...categories];
    }

    async getBooks(): Promise<Book[]> {
        await delay(300);
        return [...books];
    }

    async getBorrowings(): Promise<Borrowing[]> {
        await delay(300);
        return [...borrowings];
    }
    
    async addBook(bookData: Omit<Book, 'id'>): Promise<Book> {
        await delay(400);
        const newBook: Book = {
            id: Math.max(0, ...books.map(b => b.id)) + 1,
            ...bookData
        };
        books.push(newBook);
        return newBook;
    }

    async updateBook(updatedBook: Book): Promise<Book> {
        await delay(400);
        const index = books.findIndex(b => b.id === updatedBook.id);
        if (index === -1) throw new Error("Book not found");
        books[index] = updatedBook;
        return updatedBook;
    }

    async deleteBook(bookId: number): Promise<void> {
        await delay(500);
        books = books.filter(b => b.id !== bookId);
    }
    
    async borrowBook(bookId: number, userId: number): Promise<Borrowing> {
        await delay(500);
        const book = books.find(b => b.id === bookId);
        if (!book || book.status !== BookStatus.AVAILABLE) {
            throw new Error("Book is not available for borrowing.");
        }
        book.status = BookStatus.BORROWED;
        const newBorrowing: Borrowing = {
            id: Math.max(0, ...borrowings.map(b => b.id)) + 1,
            bookId,
            userId,
            borrowedAt: new Date().toISOString(),
            returnedAt: null,
        };
        borrowings.push(newBorrowing);
        return newBorrowing;
    }

    async returnBook(borrowingId: number): Promise<Borrowing> {
        await delay(500);
        const borrowing = borrowings.find(b => b.id === borrowingId);
        if (!borrowing) throw new Error("Borrowing record not found.");
        
        borrowing.returnedAt = new Date().toISOString();
        const book = books.find(b => b.id === borrowing.bookId);
        if (book) {
            book.status = BookStatus.AVAILABLE;
        }
        return borrowing;
    }
    
    async loginUser(email: string, password: string): Promise<User | null> {
        await delay(500);
        // This is a mock login. In a real app, you'd compare password hashes.
        const user = users.find(u => u.email === email);
        if (user) {
            return user;
        }
        return null;
    }

    async registerUser(name: string, email: string, password: string): Promise<User> {
        await delay(500);
        if (users.some(u => u.email === email)) {
            throw new Error("User with this email already exists.");
        }
        const newUser: User = {
            id: Math.max(0, ...users.map(u => u.id)) + 1,
            name,
            email,
            passwordHash: `hashed_${password}`, // Mock hashing
            role: UserRole.USER,
        };
        users.push(newUser);
        return newUser;
    }
}

export const libraryService = new LibraryService();
