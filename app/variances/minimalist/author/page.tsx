import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function MinimalistAuthors() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-24 font-sans text-gray-900 bg-white">
            <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm p-6 mb-24 flex justify-between items-center z-10">
                <Link href="/variances/minimalist" className="font-light tracking-widest uppercase text-xs hover:text-gray-500 transition-colors">Minimalist</Link>
                <div className="text-xs font-medium uppercase tracking-widest text-gray-500">
                    Authors
                </div>
            </nav>

            <header className="mb-32 mt-12">
                <h1 className="text-4xl font-light mb-2">Contributors</h1>
                <div className="w-12 h-px bg-black"></div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
                {authors.map((author) => (
                    <div key={author.id} className="group">
                        <div className="aspect-[4/5] bg-gray-100 mb-6 grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"></div>
                        <Link href={`/variances/minimalist/author/${author.id}`}>
                            <h2 className="text-2xl font-light mb-2 group-hover:text-gray-500 transition-colors cursor-pointer">{author.name}</h2>
                        </Link>
                        <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">{author.role}</div>
                        <p className="text-gray-600 font-light leading-relaxed text-sm">
                            {author.bio}
                        </p>
                        <Link href={`/variances/minimalist/author/${author.id}`} className="inline-block mt-6 text-xs border-b border-transparent group-hover:border-black pb-1 transition-all">
                            Read Profile
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
