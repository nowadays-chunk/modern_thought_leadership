import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function CreativeAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="min-h-screen bg-[#FFFDF5]">
            <div className="bg-[#FF0080] text-white p-12 md:p-24 relative overflow-hidden">
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <div className="w-40 h-40 mx-auto bg-white rounded-full border-8 border-[#FFDD00] shadow-xl mb-8"></div>
                    <h1 className="font-serif text-6xl font-black italic mb-4">{author.name}</h1>
                    <p className="font-poppins font-bold uppercase tracking-widest text-[#FFDD00] mb-8">{author.role}</p>
                    <p className="font-poppins text-xl leading-relaxed max-w-2xl mx-auto">
                        {author.bio}
                    </p>
                    <Link href="/variances/creative" className="inline-block mt-12 bg-white text-[#FF0080] px-8 py-3 rounded-full font-bold shadow-lg hover:scale-110 transition-transform">
                        Return Home
                    </Link>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#FFDD00] rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00FFCC] rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-24">
                <h2 className="font-bold text-3xl mb-12 flex items-center">
                    <span className="w-12 h-1 bg-black mr-4"></span>
                    Latest Stories
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles.map(article => (
                        <Link key={article.slug} href={`/variances/creative/article/${article.slug}`}>
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#FF0080] transition-all group">
                                <span className="text-xs font-bold text-gray-400 uppercase mb-4 block">{article.date}</span>
                                <h3 className="font-serif text-2xl font-bold italic mb-4 group-hover:text-[#FF0080] transition-colors">{article.title}</h3>
                                <p className="text-sm text-gray-500">{article.excerpt}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
