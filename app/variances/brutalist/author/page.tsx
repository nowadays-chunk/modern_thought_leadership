import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function BrutalistAuthors() {
    return (
        <div className="bg-yellow-400 min-h-screen text-black font-mono">
            <nav className="border-b-4 border-black p-6 flex justify-between items-center bg-white">
                <Link href="/variances/brutalist" className="text-4xl font-black uppercase tracking-tighter hover:bg-black hover:text-white px-2 transition-colors">Raw.</Link>
                <Link href="/variances/brutalist" className="font-bold border-2 border-black px-6 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all bg-yellow-400">
                    BACK
                </Link>
            </nav>

            <main className="p-4 md:p-12">
                <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.8] mb-12 break-words">
                    THE<br />SQUAD
                </h1>

                <div className="space-y-4">
                    {authors.map((author, i) => (
                        <div key={author.id} className="bg-white border-4 border-black p-4 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex items-center gap-6">
                                <span className="text-4xl md:text-6xl font-black text-transparent stroke-black [(-webkit-text-stroke:2px_black)]">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h2 className="text-3xl md:text-5xl font-black uppercase mb-2">
                                        <Link href={`/variances/brutalist/author/${author.id}`} className="hover:underline decoration-4 decoration-black underline-offset-4">
                                            {author.name}
                                        </Link>
                                    </h2>
                                    <span className="bg-black text-white px-2 py-1 font-bold text-sm uppercase">
                                        {author.role}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <p className="hidden md:block max-w-xs text-sm font-bold border-l-4 border-black pl-4">
                                    {author.bio.substring(0, 100)}...
                                </p>
                                <Link href={`/variances/brutalist/author/${author.id}`} className="ml-auto md:ml-0 bg-black text-white w-12 h-12 flex items-center justify-center font-bold text-2xl hover:bg-white hover:text-black border-2 border-black transition-colors">
                                    →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
