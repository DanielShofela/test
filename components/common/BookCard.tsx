
import React from 'react';
import type { Book } from '../../types';
import { BookStatus } from '../../types';
import { Link } from 'react-router-dom';

interface BookCardProps {
    book: Book;
    isUserView: boolean;
}

const BookCard: React.FC<BookCardProps> = ({ book, isUserView }) => {
    const cardContent = (
        <article className="group relative flex flex-col h-full bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
            <div className="relative aspect-[2/3] w-full overflow-hidden">
                <img
                    src={book.coverImage}
                    alt={book.title}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                {book.status === BookStatus.BORROWED && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                        BORROWED
                    </div>
                )}
            </div>
            <div className="flex flex-col flex-1 p-4">
                <h3 className="text-base font-semibold leading-6 text-gray-900 group-hover:text-primary-600">
                    {book.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{book.author}</p>
            </div>
        </article>
    );

    return isUserView ? (
        <Link to={`/user/book/${book.id}`} className="block">
            {cardContent}
        </Link>
    ) : (
        <div>{cardContent}</div>
    );
};

export default BookCard;
