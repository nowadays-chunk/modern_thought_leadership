import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function ClassicAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="max-w-3xl mx-auto py-20 px-6">
            <nav className="mb-12 text-center text-sm font-bold uppercase tracking-widest">
                <Link href="/variances/classic" className="hover:underline">Home</Link> / Contributors
            </nav>

            <div className="text-center mb-24">
                <div className="w-40 h-40 bg-gray-300 rounded-full mx-auto mb-8"></div>
                <h1 className="text-5xl font-black mb-4">{author.name}</h1>
                <p className="text-xl italic text-gray-600 max-w-lg mx-auto mb-8">
                    "{author.role}"
                </p>
                <div className="w-12 h-1 bg-black mx-auto mb-8"></div>
                <p className="text-lg leading-relaxed">{author.bio}</p>
            </div>

            <h2 className="text-2xl font-bold uppercase tracking-widest mb-8 border-b border-black pb-4">
                Articles by {author.name.split(' ')[0]}
            </h2>

            <div className="space-y-12">
                {articles.slice(0, 3).map(article => (
                    <div key={article.slug} className="flex gap-6 items-start">
                        <span className="text-4xl font-black text-gray-200">❧</span>
                        <div>
                            <Link href={`/variances/classic/article/${article.slug}`}>
                                <h3 className="text-2xl font-bold mb-2 hover:underline">{article.title}</h3>
                            </Link>
                            <p className="text-gray-600">{article.excerpt}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
