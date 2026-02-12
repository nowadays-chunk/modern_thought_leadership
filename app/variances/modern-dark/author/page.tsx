import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function ModernDarkAuthors() {
    return (
        <div className="bg-[#0F0F12] text-white min-h-screen font-sans selection:bg-purple-500 selection:text-white">
            <nav className="p-8 flex justify-between items-center max-w-7xl mx-auto">
                <Link href="/variances/modern-dark" className="text-2xl font-black tracking-tighter bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    NEXUS
                </Link>
                <div className="px-4 py-2 rounded-full border border-gray-800 bg-gray-900/50 backdrop-blur-md">
                    <Link href="/variances/modern-dark" className="text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Home / Authors</Link>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-8 py-20">
                <header className="mb-24 relative">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-purple-600 rounded-full blur-[100px] opacity-40"></div>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 relative z-10">
                        THE <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">ARCHITECTS</span>
                    </h1>
                    <p className="text-gray-400 text-xl max-w-md border-l-2 border-purple-500 pl-6">
                        Meet the visionaries behind the code and content.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {authors.map((author) => (
                        <Link key={author.id} href={`/variances/modern-dark/author/${author.id}`} className="group relative bg-[#1A1A1E] rounded-2xl p-1 overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative bg-[#1A1A1E] h-full rounded-xl p-8 flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-gray-800 mb-6 border-2 border-gray-700 group-hover:border-white transition-colors"></div>
                                <h3 className="text-2xl font-bold mb-2">{author.name}</h3>
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-6">{author.role}</span>
                                <p className="text-gray-500 text-sm mb-8 line-clamp-3">
                                    {author.bio}
                                </p>
                                <div className="mt-auto pt-6 border-t border-gray-800 w-full flex justify-between items-center text-xs font-bold uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors">
                                    <span>View Profile</span>
                                    <span>→</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
