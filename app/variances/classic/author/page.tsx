import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function ClassicAuthors() {
    return (
        <div className="bg-[#FDFBF7] text-[#1A1A1A] font-serif min-h-screen">
            <nav className="border-b border-[#E5E5E5] py-6 px-4 md:px-12 sticky top-0 bg-[#FDFBF7]/95 backdrop-blur-sm z-10">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <Link href="/variances/classic" className="text-2xl font-bold tracking-tight">The Daily.</Link>
                    <div className="space-x-6 text-sm font-sans font-medium uppercase tracking-wider text-gray-500">
                        <Link href="/variances/classic" className="hover:text-black transition-colors">Home</Link>
                        <span className="text-black">Authors</span>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-4 py-20">
                <header className="mb-20 text-center">
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 block">Our Contributors</span>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">Voices of Reason.</h1>
                    <p className="text-xl text-gray-600 font-sans font-light max-w-2xl mx-auto">
                        Meet the writers, thinkers, and strategists shaping the narrative.
                    </p>
                </header>

                <div className="grid gap-12">
                    {authors.map((author) => (
                        <div key={author.id} className="flex flex-col md:flex-row items-start gap-8 border-b border-gray-200 pb-12 last:border-0 hover:bg-white hover:shadow-sm p-6 rounded-lg transition-all">
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-200 flex-shrink-0 grayscale">
                                {/* Placeholder for Author Image */}
                            </div>
                            <div>
                                <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-2">
                                    <Link href={`/variances/classic/author/${author.id}`}>
                                        <h2 className="text-3xl font-bold hover:underline cursor-pointer">{author.name}</h2>
                                    </Link>
                                    <span className="font-sans text-xs font-bold uppercase tracking-widest text-gray-400">{author.role}</span>
                                </div>
                                <p className="text-gray-600 leading-relaxed mb-6 max-w-2xl font-sans">
                                    {author.bio}
                                </p>
                                <Link href={`/variances/classic/author/${author.id}`} className="font-sans text-sm font-bold uppercase tracking-wider border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-400 transition-colors">
                                    View Profile
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="bg-[#1A1A1A] text-white py-16 text-center font-sans">
                <p className="text-sm opacity-50 uppercase tracking-widest">© 2024 The Daily</p>
            </footer>
        </div>
    );
}
