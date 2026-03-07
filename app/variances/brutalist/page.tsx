import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Raw Truths - Brutalist Perspectives on Leadership",
    description: "Unfiltered, uncompromising, and essential. Raw Truths delivers brutalist perspectives on leadership, tech, and the future.",
    keywords: ["brutalist design", "unfiltered leadership", "raw truth", "modern philosophy", "minimalist leadership"],
};

export default function BrutalistHome() {
    return (
        <div className="min-h-screen bg-yellow-400 p-4 border-l-8 border-r-8 border-black">
            <header className="border-4 border-black bg-white p-8 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-4 break-words">
                    THOUGHT<br />LEADER<br />SHIP
                </h1>
                <div className="flex justify-between items-end border-t-4 border-black pt-4">
                    <span className="font-bold text-xl uppercase bg-black text-white px-2">ISSUE #99</span>
                    <span className="font-bold text-xl uppercase">2024</span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <aside className="md:col-span-3">
                    <div className="border-4 border-black bg-white p-4 sticky top-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        <h3 className="font-bold text-2xl mb-4 underline decoration-4">INDEX</h3>
                        <ul className="space-y-2 font-bold uppercase">
                            <li className="hover:bg-black hover:text-white cursor-pointer px-2 transition-colors"><Link href="/variances/brutalist">→ Home</Link></li>
                            <li className="hover:bg-black hover:text-white cursor-pointer px-2 transition-colors"><Link href="/variances/brutalist/author">→ Authors</Link></li>
                            <li className="hover:bg-black hover:text-white cursor-pointer px-2 transition-colors"><Link href="/variances/brutalist/about">→ Manifesto</Link></li>
                            <li className="hover:bg-black hover:text-white cursor-pointer px-2 transition-colors pt-4 border-t-2 border-black">→ Categories</li>
                            <li className="hover:bg-black hover:text-white cursor-pointer px-2 transition-colors"><Link href="/variances/brutalist/category/design">→ Design</Link></li>
                            <li className="hover:bg-black hover:text-white cursor-pointer px-2 transition-colors"><Link href="/variances/brutalist/category/technology">→ Tech</Link></li>
                        </ul>
                    </div>
                </aside>

                <main className="md:col-span-9 space-y-8">
                    {articles.map((article, i) => (
                        <div key={article.slug} className={`border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-pointer ${i % 2 === 0 ? 'rotate-1' : '-rotate-1'}`}>
                            <Link href={`/variances/brutalist/article/${article.slug}`}>
                                <div className="border-b-4 border-black mb-4 pb-2 flex justify-between uppercase font-bold">
                                    <span>{article.category}</span>
                                    <span>0{i + 1}</span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black uppercase leading-[0.85] mb-4 hover:underline decoration-4 decoration-yellow-400">
                                    {article.title}
                                </h2>
                                <p className="font-space-mono text-lg mb-4 border-l-4 border-yellow-400 pl-4">
                                    {article.excerpt}
                                </p>
                                <div className="flex justify-between items-center font-bold uppercase text-sm">
                                    <span className="bg-black text-white px-2 py-1">Read Artifact</span>
                                    <span>{article.readTime}</span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
}
