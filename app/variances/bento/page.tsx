import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Bento Thinking - Structured Insights for Big Ideas",
    description: "Discover a new way of organizing thought. Bento Thinking provides structured insights and curated perspectives for the modern visionary.",
    keywords: ["bento design", "structured thinking", "curated insights", "thought organization", "modern leadership"],
};

export default function BentoHome() {
    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8 font-sans text-gray-900">
            <header className="mb-8 flex justify-between items-center">
                <h1 className="text-2xl font-bold tracking-tight">Thinking<span className="text-blue-600">Blocks</span></h1>
                <nav className="space-x-4 text-sm font-medium text-gray-500">
                    <Link href="/variances/bento/about" className="hover:text-black">About</Link>
                    <Link href="/variances/bento/category/technology" className="hover:text-black">Tech</Link>
                </nav>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
                {/* Hero Block - Large */}
                <Link href={`/variances/bento/article/${articles[0].slug}`} className="md:col-span-2 md:row-span-2 bg-white rounded-3xl p-8 hover:shadow-xl transition-shadow border border-gray-100 flex flex-col justify-between group cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-bl-[100px] -mr-4 -mt-4 opacity-10 group-hover:scale-110 transition-transform"></div>
                    <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase mb-4">{articles[0].category}</span>
                        <h2 className="text-4xl font-bold leading-tight group-hover:text-blue-600 transition-colors">{articles[0].title}</h2>
                    </div>
                    <div className="flex justify-between items-end">
                        <p className="text-gray-500 line-clamp-2 max-w-sm">{articles[0].excerpt}</p>
                        <span className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">→</span>
                    </div>
                </Link>

                {/* Secondary Block - Medium */}
                <Link href={`/variances/bento/article/${articles[1].slug}`} className="md:col-span-1 md:row-span-2 bg-black text-white rounded-3xl p-6 hover:shadow-xl transition-shadow flex flex-col justify-between group cursor-pointer relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-50"></div>
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-gray-800 rounded-2xl mb-4 flex items-center justify-center text-2xl">💡</div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-gray-300">{articles[1].title}</h3>
                    </div>
                    <div className="relative z-10 text-sm text-gray-400">
                        {articles[1].readTime} Read
                    </div>
                </Link>

                {/* Author Block - Small */}
                <div className="md:col-span-1 md:row-span-1 bg-yellow-100 rounded-3xl p-6 flex flex-col justify-center items-center text-center hover:bg-yellow-200 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full mb-2 group-hover:scale-110 transition-transform"></div>
                    <p className="font-bold text-sm">Meet the Authors</p>
                    <Link href="/variances/bento/author" className="text-xs text-yellow-800 hover:underline mt-1 bg-yellow-400/20 px-3 py-1 rounded-full">View Directory</Link>
                </div>

                {/* Stat/Info Block - Small */}
                <div className="md:col-span-1 md:row-span-1 bg-blue-50 rounded-3xl p-6 flex flex-col justify-between hover:bg-blue-100 transition-colors">
                    <span className="text-4xl font-bold text-blue-600">10+</span>
                    <span className="text-sm font-medium text-blue-900">Design Variances Available</span>
                </div>

                {/* Remaining Articles */}
                {articles.slice(2).map((article) => (
                    <Link key={article.slug} href={`/variances/bento/article/${article.slug}`} className="md:col-span-1 md:row-span-1 bg-white rounded-3xl p-6 border border-gray-100 hover:border-black transition-colors flex flex-col justify-between group cursor-pointer">
                        <div>
                            <span className="text-xs font-bold text-gray-400 uppercase mb-2 block">{article.category}</span>
                            <h3 className="font-bold leading-snug group-hover:text-blue-600 line-clamp-3">{article.title}</h3>
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                            <span>{article.date}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
