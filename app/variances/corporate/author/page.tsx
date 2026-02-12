import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function CorporateAuthors() {
    return (
        <div className="font-roboto bg-slate-50 min-h-screen text-slate-900">
            <nav className="bg-[#003366] text-white p-4 shadow-md sticky top-0 z-10">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <Link href="/variances/corporate" className="font-bold text-lg tracking-wide">TRUST CORP</Link>
                    <Link href="/variances/corporate" className="text-sm font-medium text-slate-300 hover:text-white">Return to Overview</Link>
                </div>
            </nav>

            <header className="bg-white border-b border-slate-200 py-16">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-4xl font-bold text-[#003366] mb-4">Leadership & Insights</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Our team of industry experts bringing you the latest market analysis and strategic thinking.
                    </p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {authors.map((author) => (
                        <div key={author.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                            <div className="h-2 bg-[#003366]"></div>
                            <div className="p-8 flex flex-col flex-grow text-center items-center">
                                <div className="w-24 h-24 bg-slate-200 rounded-full mb-6 relative overflow-hidden">
                                    {/* Initials fallback */}
                                    <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-xl">
                                        {author.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-[#003366] mb-1">{author.name}</h3>
                                <p className="text-slate-500 text-sm font-medium mb-6 uppercase tracking-wide">{author.role}</p>
                                <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
                                    {author.bio}
                                </p>
                                <Link href={`/variances/corporate/author/${author.id}`} className="w-full py-2 border border-[#003366] text-[#003366] font-bold rounded hover:bg-[#003366] hover:text-white transition-colors text-sm">
                                    View Biography
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
