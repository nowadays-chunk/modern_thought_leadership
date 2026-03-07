import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Creative Spark - Igniting Modern Thought",
    description: "Fueling the fire of innovation. Exploring the intersection of creativity, technology, and visionary leadership.",
    keywords: ["creative leadership", "innovation", "tech culture", "visionary thought", "creative spark"],
};

export default function CreativeHome() {
    return (
        <div className="overflow-x-hidden">
            <div className="relative bg-[#FFDD00] p-12 lg:p-24 overflow-hidden min-h-[60vh] flex items-center justify-center">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF0080] rounded-full filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00FFCC] rounded-full filter blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2 animate-bounce"></div>

                <div className="relative z-10 text-center">
                    <span className="font-poppins font-extrabold text-[#FF0080] tracking-widest text-sm uppercase mb-6 inline-block bg-white px-4 py-1 transform -rotate-2 shadow-lg">
                        Creative Collective
                    </span>
                    <h1 className="font-serif text-6xl md:text-9xl font-black italic leading-none mb-8 text-black drop-shadow-sm">
                        Design <br /> <span className="text-white text-stroke-black">Culture</span>
                    </h1>
                </div>
            </div>

            <div className="bg-white transform skew-y-3 -mt-24 pt-32 pb-24 relative z-20">
                <div className="max-w-7xl mx-auto px-6 transform -skew-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article, i) => (
                            <div key={article.slug} className={`group relative ${i % 2 === 0 ? 'mt-12' : ''}`}>
                                <div className="absolute inset-0 bg-[#00FFCC] transform translate-x-2 translate-y-2 rounded-2xl transition-transform group-hover:translate-x-4 group-hover:translate-y-4"></div>
                                <div className="relative bg-white border-2 border-black rounded-2xl p-8 h-full flex flex-col justify-between transition-transform group-hover:-translate-y-2">
                                    <div>
                                        <span className="inline-block bg-[#FF0080] text-white text-xs font-bold px-2 py-1 rounded mb-4 transform -rotate-2">{article.category}</span>
                                        <Link href={`/variances/creative/article/${article.slug}`}>
                                            <h3 className="font-serif text-3xl font-bold mb-3 italic hover:text-[#FF0080] transition-colors">{article.title}</h3>
                                        </Link>
                                        <p className="font-poppins text-gray-600 text-sm">{article.excerpt}</p>
                                    </div>
                                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
                                        <span className="font-bold text-sm">By {article.author}</span>
                                        <Link href={`/variances/creative/article/${article.slug}`} className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center group-hover:bg-[#FF0080] transition-colors">
                                            →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <footer className="bg-[#1A1A1A] text-white py-24 -mt-12 pt-36 relative z-10 text-center font-poppins">
                <h2 className="text-4xl font-bold mb-8 text-[#00FFCC]">Join the Movement</h2>
                <div className="flex justify-center gap-6 mb-12">
                    <Link href="/variances/creative/about" className="hover:text-[#FF0080]">About</Link>
                    <Link href="/variances/creative/author" className="hover:text-[#FF0080]">Creators</Link>
                    <Link href="#" className="hover:text-[#FF0080]">Manifesto</Link>
                    <Link href="#" className="hover:text-[#FF0080]">Contact</Link>
                </div>
                <p className="text-gray-500">© 2024 Creative Collective. Stay weird.</p>
            </footer>
        </div>
    );
}
