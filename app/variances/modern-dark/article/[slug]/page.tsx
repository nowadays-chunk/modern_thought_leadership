import ArticleContent from '../../../../components/shared/ArticleContent';
import { articles } from '../../../../../lib/dummy-data';
import Link from 'next/link';

export default async function ModernDarkArticle({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = articles.find(a => a.slug === slug) || articles[0];

    return (
        <div className="flex flex-col lg:flex-row min-h-screen">
            {/* Fixed Sidebar */}
            <aside className="lg:w-1/3 p-12 flex flex-col justify-between border-r border-[#2A2A30] bg-[#0F0F12] lg:fixed lg:h-full lg:top-0 lg:left-0 z-10">
                <div>
                    <Link href="/variances/modern-dark" className="text-gray-500 hover:text-white mb-8 block">← Back to Feed</Link>
                    <div className="w-12 h-1 bg-purple-500 mb-8 shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
                        {article.title}
                    </h1>
                    <p className="text-lg text-gray-400">
                        {article.excerpt}
                    </p>
                </div>

                <div className="mt-12 lg:mt-0">
                    <Link href={`/variances/modern-dark/author/${article.author.toLowerCase().replace(' ', '-')}`} className="flex items-center space-x-4 mb-4 hover:bg-[#1A1A1F] p-4 -ml-4 rounded-lg transition-colors">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500"></div>
                        <div>
                            <p className="text-white font-medium">{article.author}</p>
                            <p className="text-sm text-gray-500">View Profile</p>
                        </div>
                    </Link>
                    <p className="text-xs text-gray-600 uppercase tracking-widest pl-1">
                        {article.date} • {article.readTime} read
                    </p>
                </div>
            </aside>

            {/* Scrolling Content */}
            <main className="lg:w-2/3 lg:ml-[33.333%] p-8 lg:p-24 bg-[#131316]">
                <div className="max-w-3xl mx-auto prose prose-invert prose-lg prose-headings:text-white prose-p:text-gray-300 prose-a:text-purple-400 hover:prose-a:text-purple-300">
                    <ArticleContent />
                </div>

                <div className="mt-20 pt-10 border-t border-[#2A2A30] flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Next Article</span>
                    <div className="flex space-x-2">
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                        <div className="w-2 h-2 rounded-full bg-[#2A2A30]"></div>
                        <div className="w-2 h-2 rounded-full bg-[#2A2A30]"></div>
                    </div>
                </div>
            </main>
        </div>
    );
}
