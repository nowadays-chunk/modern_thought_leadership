import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function CorporateAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="font-roboto bg-slate-50 min-h-screen">
            <nav className="bg-[#003366] text-white p-4 shadow-md">
                <Link href="/variances/corporate" className="font-bold">← Back to Home</Link>
            </nav>

            <div className="bg-white border-b border-slate-200 py-12">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="w-32 h-32 bg-slate-200 rounded-full mx-auto mb-6 border-4 border-white shadow-lg"></div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{author.name}</h1>
                    <p className="text-[#003366] font-medium mb-6">{author.role}</p>
                    <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        {author.bio}
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto py-12 px-4">
                <h2 className="font-bold text-slate-900 mb-6 border-b border-slate-200 pb-2">Contributions</h2>
                <div className="grid gap-4">
                    {articles.map(article => (
                        <div key={article.slug} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase mb-1 block">{article.category}</span>
                                    <Link href={`/variances/corporate/article/${article.slug}`}>
                                        <h3 className="text-lg font-bold text-[#003366] hover:underline mb-2">{article.title}</h3>
                                    </Link>
                                    <p className="text-slate-600 text-sm">{article.excerpt}</p>
                                </div>
                                <span className="text-xs font-medium text-slate-400 whitespace-nowrap ml-4">{article.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
