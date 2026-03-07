import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Quiet Focus - Minimalist Mindset & Leadership",
    description: "Clarity in the noise. Exploring minimalist principles for effective leadership and a more focused life.",
    keywords: ["minimalism", "leadership", "focus", "clarity", "mindful leadership", "minimalist mindset"],
};

export default function MinimalistHome() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-24">
            <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm p-6 flex justify-between items-center z-10 transition-all">
                <span className="font-light tracking-widest uppercase text-xs">Minimalist</span>
                <div className="flex space-x-8 text-xs font-medium uppercase tracking-widest text-gray-500">
                    <Link href="/variances/minimalist/category/design" className="hover:text-black transition-colors">Design</Link>
                    <Link href="/variances/minimalist/category/technology" className="hover:text-black transition-colors">Tech</Link>
                    <Link href="/variances/minimalist/author" className="hover:text-black transition-colors">Authors</Link>
                    <Link href="/variances/minimalist/about" className="hover:text-black transition-colors">About</Link>
                </div>
            </nav>

            <header className="mb-32 mt-12 text-center">
                <h1 className="text-4xl md:text-6xl font-light leading-tight text-gray-900 mb-8">
                    Thoughts on <br /><span className="font-bold">Digital Evolution</span>
                </h1>
                <div className="w-px h-24 bg-gray-200 mx-auto"></div>
            </header>

            <div className="space-y-32">
                {articles.map((article, i) => (
                    <div key={article.slug} className="group max-w-2xl mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-xs text-gray-400 uppercase tracking-widest block mb-4">0{i + 1} — {article.category}</span>
                            <Link href={`/variances/minimalist/article/${article.slug}`}>
                                <h2 className="text-3xl md:text-5xl font-light leading-tight mb-6 group-hover:text-gray-600 transition-colors cursor-pointer">
                                    {article.title}
                                </h2>
                            </Link>
                            <p className="text-lg font-light text-gray-500 leading-relaxed mb-8">
                                {article.excerpt}
                            </p>
                            <Link href={`/variances/minimalist/article/${article.slug}`} className="inline-block text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:border-gray-300 transition-colors">
                                Read Article
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
