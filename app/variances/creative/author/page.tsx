import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function CreativeAuthors() {
    return (
        <div className="bg-[#FFFDF5] text-gray-900 font-sans min-h-screen border-b-8 border-[#FF0080]">
            <nav className="p-6 flex justify-between items-center">
                <Link href="/variances/creative" className="text-3xl font-black italic tracking-tighter hover:text-[#FF0080] transition-colors">
                    POP!
                </Link>
                <div className="bg-black text-white px-6 py-2 rounded-full -rotate-2 hover:rotate-0 transition-transform font-bold text-sm shadow-[4px_4px_0px_#FF0080]">
                    <Link href="/variances/creative">Back to Fun</Link>
                </div>
            </nav>

            <main className="px-6 py-12 max-w-7xl mx-auto">
                <div className="relative mb-24 text-center">
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] md:text-[200px] font-black opacity-5 select-none z-0">CREATORS</span>
                    <h1 className="text-6xl md:text-8xl font-black relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-[#FF0080] via-purple-500 to-blue-500 pb-4">
                        THE TALENT
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {authors.map((author, i) => (
                        <div key={author.id} className={`relative group ${i % 2 === 0 ? 'md:translate-y-12' : ''}`}>
                            <div className="absolute inset-0 bg-[#FF0080] rounded-[2rem] translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform"></div>
                            <div className="relative bg-white border-4 border-black rounded-[2rem] p-8 h-full flex flex-col items-start transition-transform group-hover:-translate-y-1">
                                <div className="w-20 h-20 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full border-4 border-black mb-6 animate-pulse">
                                </div>
                                <h2 className="text-4xl font-black italic mb-2 leading-none">{author.name}</h2>
                                <span className="bg-black text-white px-3 py-1 font-bold text-xs uppercase -rotate-1 mb-6 inline-block">
                                    {author.role}
                                </span>
                                <p className="text-lg font-bold leading-tight mb-8">
                                    {author.bio}
                                </p>
                                <Link href={`/variances/creative/author/${author.id}`} className="mt-auto self-end font-black text-xl hover:text-[#FF0080] underline decoration-wavy decoration-2 underline-offset-4">
                                    Check Profile →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
