import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function ClassicArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    // In a real app, we'd fetch based on slug
    // For now, we'll just use the first article or a specific one for demo, 
    // but let's try to find it if we can, else default

    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="max-w-2xl mx-auto py-20 px-6">
            <nav className="mb-12 text-center text-sm font-bold uppercase tracking-widest">
                <Link href="/variances/classic" className="hover:underline">← Back to Issue</Link>
            </nav>

            <header className="mb-12 text-center border-b border-black/10 pb-12">
                <span className="uppercase tracking-[0.2em] text-xs font-bold text-gray-500 mb-4 block">
                    {article.category}
                </span>
                <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                    {article.title}
                </h1>
                <div className="flex items-center justify-center space-x-4 text-sm italic text-gray-600">
                    <span>By {article.author}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                </div>
            </header>

            <article className="prose prose-lg prose-stone mx-auto">
                <div className="first-letter:text-7xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px] first-letter:text-black">
                    <ArticleContent />
                </div>
            </article>

            <footer className="mt-24 pt-12 border-t border-black/10 text-center text-sm text-gray-500 italic">
                <p>— Modern Thought Leadership Series —</p>
            </footer>
        </div>
    );
}
