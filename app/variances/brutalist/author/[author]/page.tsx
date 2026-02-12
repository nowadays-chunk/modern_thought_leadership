import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function BrutalistAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="min-h-screen bg-black text-white p-4 font-space-mono selection:bg-yellow-400 selection:text-black">
            <div className="border-4 border-white p-8 md:p-12">
                <nav className="mb-12">
                    <Link href="/variances/brutalist" className="text-xl font-bold border-2 border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
                        ← INDEX
                    </Link>
                </nav>

                <div className="grid md:grid-cols-2 gap-12 items-start mb-24">
                    <div className="border-4 border-white aspect-square flex items-center justify-center bg-gray-900">
                        <span className="text-8xl">😐</span>
                    </div>
                    <div>
                        <h1 className="text-6xl md:text-8xl font-black uppercase leading-none mb-4 break-all">
                            {author.name}
                        </h1>
                        <div className="bg-white text-black text-2xl font-bold inline-block px-4 py-2 mb-8 transform -rotate-2">
                            {author.role}
                        </div>
                        <p className="text-xl md:text-2xl font-bold border-l-8 border-yellow-400 pl-6 leading-tight">
                            {author.bio}
                        </p>
                    </div>
                </div>

                <h2 className="text-4xl font-black uppercase mb-8 border-b-4 border-white pb-2 inline-block">Transmission Log:</h2>
                <div className="grid gap-4">
                    {articles.map((article) => (
                        <Link key={article.slug} href={`/variances/brutalist/article/${article.slug}`}>
                            <div className="border-2 border-white p-4 hover:bg-white hover:text-black transition-colors flex justify-between">
                                <span className="font-bold text-xl uppercase truncate">{article.title}</span>
                                <span className="font-bold">{article.date}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
