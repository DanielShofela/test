
export enum UserRole {
    ADMIN = 'ADMIN',
    USER = 'USER',
}

export interface User {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
}

export interface Category {
    id: number;
    name: string;
}

export enum BookStatus {
    AVAILABLE = 'AVAILABLE',
    BORROWED = 'BORROWED',
}

export interface Book {
    id: number;
    title: string;
    author: string;
    categoryId: number;
    isbn: string;
    publicationYear: number;
    coverImage: string;
    description: string;
    status: BookStatus;
}

export interface Borrowing {
    id: number;
    userId: number;
    bookId: number;
    borrowedAt: string;
    returnedAt: string | null;
}
