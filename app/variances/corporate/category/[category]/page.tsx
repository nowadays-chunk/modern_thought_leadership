import Link from 'next/link';
import { articles } from '../../../../../lib/dummy-data';

export default async function CorporateCategory({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryName = decodeURIComponent(category);
    const categoryArticles = articles;

    return (
        <div className="font-roboto bg-slate-50 min-h-screen">
            <nav className="bg-[#003366] text-white p-4 shadow-md">
                <div className="max-w-7xl mx-auto flex items-center">
                    <Link href="/variances/corporate" className="font-bold text-lg mr-8">EnterpriseInsights</Link>
                    <span className="text-blue-200 text-sm">/ {categoryName}</span>
                </div>
            </nav>

            <header className="bg-white border-b border-slate-200 py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2 capitalize">{categoryName} Research</h1>
                    <p className="text-slate-500">Latest analysis and reports in {categoryName}.</p>
                </div>
            </header>

            <div className="max-w-7xl mx-auto py-12 px-4">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                    {categoryArticles.map((article, i) => (
                        <div key={article.slug} className={`p-6 flex flex-col md:flex-row gap-6 ${i !== categoryArticles.length - 1 ? 'border-b border-slate-100' : ''}`}>
                            <div className="w-full md:w-48 h-32 bg-slate-100 rounded"></div>
                            <div className="flex-1">
                                <Link href={`/variances/corporate/article/${article.slug}`}>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 hover:text-blue-700">{article.title}</h3>
                                </Link>
                                <p className="text-slate-600 text-sm mb-4 max-w-2xl">{article.excerpt}</p>
                                <div className="flex items-center text-xs text-slate-500 font-medium space-x-4">
                                    <span>{article.author}</span>
                                    <span>{article.date}</span>
                                    <span className="text-blue-700 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider text-[10px]">Report</span>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <Link href={`/variances/corporate/article/${article.slug}`} className="text-sm font-bold text-blue-700 hover:text-blue-900">
                                    Read Report &rarr;
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
