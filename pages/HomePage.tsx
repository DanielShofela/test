
import React from 'react';
import { Link } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import { BookOpen, LogIn } from 'lucide-react';
import BookCard from '../components/common/BookCard';

const HomePage: React.FC = () => {
    const { books, isLoading } = useLibrary();
    const popularBooks = books.slice(0, 4);

    return (
        <div className="bg-white">
            <header className="absolute inset-x-0 top-0 z-50">
                <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
                    <div className="flex lg:flex-1">
                        <a href="#" className="-m-1.5 p-1.5 flex items-center space-x-2 text-primary-700">
                            <BookOpen className="h-8 w-auto" />
                            <span className="font-bold text-xl">Gemini Library</span>
                        </a>
                    </div>
                    <div className="flex flex-1 justify-end">
                        <Link to="/login" className="text-sm font-semibold leading-6 text-gray-900 flex items-center space-x-2 hover:text-primary-600 transition-colors">
                            <span>Log in / Sign Up</span> <LogIn aria-hidden="true" size={16} />
                        </Link>
                    </div>
                </nav>
            </header>

            <main className="relative isolate px-6 pt-14 lg:px-8">
                <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
                    <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#7dd3fc] to-[#059669] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div>
                </div>

                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">Welcome to Gemini Library</h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600">Your digital gateway to a world of knowledge and stories. Discover, borrow, and read your next favorite book today.</p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link to="/register" className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">Get started</Link>
                            <Link to="/login" className="text-sm font-semibold leading-6 text-gray-900">Log in <span aria-hidden="true">→</span></Link>
                        </div>
                    </div>
                </div>
            </main>

            <section className="bg-gray-50 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Featured Books</h2>
                        <p className="mt-2 text-lg leading-8 text-gray-600">Discover some of the most popular books in our collection.</p>
                    </div>
                    {isLoading ? (
                         <div className="text-center mt-8">Loading books...</div>
                    ) : (
                    <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-4 md:grid-cols-2">
                        {popularBooks.map((book) => (
                             <BookCard key={book.id} book={book} isUserView={false} />
                        ))}
                    </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
