import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function BentoAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="bg-gray-50 min-h-screen p-4 md:p-8 font-sans text-gray-900 flex items-center justify-center">
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Profile Card */}
                <div className="md:col-span-1 md:row-span-2 bg-white rounded-[2rem] p-8 border border-gray-100 text-center flex flex-col items-center">
                    <div className="w-48 h-48 bg-gray-200 rounded-full mb-8 relative overflow-hidden ring-4 ring-offset-4 ring-blue-500">
                        {/* Image Placeholder */}
                    </div>
                    <h1 className="text-3xl font-black mb-2">{author.name}</h1>
                    <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase mb-8">
                        {author.role}
                    </span>
                    <p className="text-gray-500 leading-relaxed text-sm mb-8">
                        {author.bio}
                    </p>
                    <Link href="/variances/bento" className="Button w-full py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-colors">
                        Back to Home
                    </Link>
                </div>

                {/* Stats / Info */}
                <div className="bg-yellow-100 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center">
                    <span className="text-5xl font-black text-yellow-600 mb-2">{articles.length}</span>
                    <span className="font-bold text-yellow-800">Articles Published</span>
                </div>

                {/* Contributing */}
                <div className="bg-purple-100 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center">
                    <span className="text-5xl font-black text-purple-600 mb-2">5y</span>
                    <span className="font-bold text-purple-800">Contributing</span>
                </div>

                {/* Recent Articles List */}
                <div className="md:col-span-2 bg-white rounded-[2rem] p-8 border border-gray-100">
                    <h3 className="font-bold text-gray-400 uppercase text-xs mb-6 tracking-widest">Latest from {author.name.split(' ')[0]}</h3>
                    <div className="space-y-4">
                        {articles.map((article) => (
                            <Link key={article.slug} href={`/variances/bento/article/${article.slug}`} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl transition-colors group cursor-pointer border border-transparent hover:border-gray-200">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl group-hover:bg-white group-hover:shadow-md transition-all">📄</div>
                                    <div>
                                        <h4 className="font-bold group-hover:text-blue-600 transition-colors">{article.title}</h4>
                                        <p className="text-xs text-gray-400">{article.date}</p>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-transparent transition-all">
                                    →
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
