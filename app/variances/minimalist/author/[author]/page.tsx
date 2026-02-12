import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function MinimalistAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="max-w-4xl mx-auto px-6 py-24">
            <nav className="fixed top-0 left-0 w-full p-6">
                <Link href="/variances/minimalist" className="font-light tracking-widest uppercase text-xs">← Home</Link>
            </nav>

            <div className="flex flex-col md:flex-row gap-16 items-start mb-32">
                <div className="w-32 h-32 bg-gray-100 rounded-full flex-shrink-0"></div>
                <div>
                    <h1 className="text-4xl font-light mb-2">{author.name}</h1>
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-8">{author.role}</p>
                    <p className="text-xl font-light text-gray-600 leading-relaxed max-w-xl">
                        {author.bio}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-100 pt-16">
                <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Published Works</div>
                <div className="md:col-span-2 space-y-12">
                    {articles.map(article => (
                        <Link key={article.slug} href={`/variances/minimalist/article/${article.slug}`} className="block group">
                            <h3 className="text-2xl font-light mb-2 group-hover:text-gray-500 transition-colors">{article.title}</h3>
                            <p className="text-sm text-gray-400">{article.excerpt}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
