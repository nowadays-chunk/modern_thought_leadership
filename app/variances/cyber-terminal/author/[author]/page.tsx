import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function CyberAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="bg-black min-h-screen text-[#00FF00] font-share-tech-mono p-4 md:p-12 flex items-center justify-center">
            <div className="w-full max-w-4xl border-2 border-[#00FF00] bg-[#050505] p-2 shadow-[0_0_50px_rgba(0,255,0,0.15)]">
                <div className="bg-[#00FF00] text-black font-bold p-2 mb-8 flex justify-between">
                    <span>USER_PROFILE_VIEWER_V1.0</span>
                    <Link href="/variances/cyber-terminal" className="hover:bg-black hover:text-[#00FF00] px-2">[ X ]</Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8 p-4">
                    <div className="md:col-span-1">
                        <div className="aspect-square border border-[#00FF00] bg-[#001100] flex items-center justify-center mb-4 relative overflow-hidden">
                            <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 opacity-20">
                                {Array.from({ length: 64 }).map((_, i) => (
                                    <div key={i} className="border border-[#00FF00]"></div>
                                ))}
                            </div>
                            <span className="text-6xl font-bold">👾</span>
                        </div>
                        <div className="border border-[#00FF00] p-2 text-xs">
                            <p>ID: {author.id}</p>
                            <p>ROLE: {author.role}</p>
                            <p>ACCESS: LEVEL 5</p>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <h1 className="text-4xl font-bold mb-2 glitch-text">{author.name}</h1>
                        <p className="text-white border-l-2 border-[#00FF00] pl-4 py-2 mb-8 bg-[#001100]">
                            {author.bio}
                        </p>

                        <h3 className="font-bold text-white bg-[#00FF00]/20 inline-block px-2 mb-4">./RECENT_ACTIVITY_LOG</h3>
                        <div className="space-y-2">
                            {articles.map(article => (
                                <Link key={article.slug} href={`/variances/cyber-terminal/article/${article.slug}`}>
                                    <div className="flex gap-4 hover:bg-[#00FF00] hover:text-black cursor-pointer p-1 transition-colors">
                                        <span className="opacity-70 text-xs mt-1">[{article.date}]</span>
                                        <span className="font-bold underline">PUBLISHED: {article.title}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
