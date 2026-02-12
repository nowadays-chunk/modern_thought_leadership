import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function ModernDarkAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="min-h-screen bg-[#0F0F12] p-8 lg:p-24 flex items-center justify-center">
            <div className="max-w-5xl w-full bg-[#131316] rounded-3xl border border-[#2A2A30] overflow-hidden flex flex-col md:flex-row shadow-2xl">
                <div className="md:w-1/3 bg-gradient-to-b from-[#1A1A1F] to-[#0F0F12] p-8 flex flex-col items-center text-center border-r border-[#2A2A30]">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 mb-6 p-1">
                        <div className="w-full h-full rounded-full bg-[#131316]"></div>
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-1">{author.name}</h1>
                    <p className="text-purple-400 text-sm mb-6">{author.role}</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8">
                        {author.bio}
                    </p>
                    <Link href="/variances/modern-dark" className="mt-auto text-sm text-gray-500 hover:text-white">
                        ← Back to Home
                    </Link>
                </div>

                <div className="md:w-2/3 p-8 lg:p-12">
                    <h2 className="text-xl font-bold text-white mb-8 border-b border-[#2A2A30] pb-4">Recent Publications</h2>
                    <div className="space-y-6">
                        {articles.slice(0, 3).map(article => (
                            <Link key={article.slug} href={`/variances/modern-dark/article/${article.slug}`}>
                                <div className="group block">
                                    <h3 className="text-lg font-bold text-gray-200 group-hover:text-purple-400 transition-colors mb-1">
                                        {article.title}
                                    </h3>
                                    <p className="text-sm text-gray-500">In {article.category} • {article.date}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
