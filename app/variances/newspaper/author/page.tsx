import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function NewspaperAuthors() {
    return (
        <div className="bg-[#F0EAD6] text-black font-serif min-h-screen p-4 md:p-8">
            <header className="border-b-4 border-black pb-4 mb-8 text-center">
                <h1 className="text-6xl md:text-8xl font-black font-unifraktur mb-2 tracking-tight">Editorial Staff</h1>
                <div className="flex justify-between border-t border-b border-black py-1 font-sans text-xs font-bold uppercase w-full max-w-4xl mx-auto">
                    <span>The Daily Chronicle</span>
                    <span>Established 1884</span>
                    <span>Vol. CCXIV</span>
                </div>
            </header>

            <nav className="text-center mb-12 font-sans font-bold text-sm uppercase">
                <Link href="/variances/newspaper" className="hover:underline">← Return to Front Page</Link>
            </nav>

            <main className="max-w-6xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-8 [column-rule:1px_solid_black]">
                {authors.map((author) => (
                    <div key={author.id} className="break-inside-avoid mb-8 border-b-2 border-dotted border-black pb-8 last:border-0 pl-4">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="w-16 h-16 bg-black flex-shrink-0"></div>
                            <div>
                                <h2 className="text-2xl font-bold font-crimson leading-none mb-1">
                                    <Link href={`/variances/newspaper/author/${author.id}`} className="hover:underline">
                                        {author.name}
                                    </Link>
                                </h2>
                                <p className="font-sans text-xs font-bold uppercase italic">{author.role}</p>
                            </div>
                        </div>
                        <p className="text-justify font-crimson text-lg leading-snug mb-2 first-letter:font-bold first-letter:text-3xl first-letter:float-left first-letter:mr-1 first-letter:mt-[-6px]">
                            {author.bio}
                        </p>
                        <div className="text-right">
                            <Link href={`/variances/newspaper/author/${author.id}`} className="font-sans text-xs font-bold uppercase underline">
                                See Portfolio
                            </Link>
                        </div>
                    </div>
                ))}
                {/* Fillers to look like newspaper */}
                <div className="break-inside-avoid mb-8 border-2 border-black p-4 bg-white text-center">
                    <h4 className="font-sans font-bold uppercase mb-2">Advertisement</h4>
                    <p className="font-crimson italic">"Finest Quality Typewriters"</p>
                </div>
            </main>
        </div>
    );
}
