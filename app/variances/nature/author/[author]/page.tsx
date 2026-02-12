import Link from 'next/link';
import { authors, articles } from '../../../../../lib/dummy-data';

export default async function NatureAuthor({ params }: { params: Promise<{ author: string }> }) {
    const { author: authorParam } = await params;
    const authorId = authorParam;
    const author = authors.find(a => a.id === authorId) || authors[0];

    return (
        <div className="bg-[#F3F6E6] text-[#2C3E2C] font-lora min-h-screen">
            <div className="h-64 bg-[#E2E8D5] relative overflow-hidden">
                <div className="absolute inset-0 bg-[#4A6741]/10"></div>
                <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0]">
                    <svg className="relative block w-[calc(100%+1.3px)] h-[50px] text-[#F3F6E6]" fill="currentColor" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                    </svg>
                </div>
                <Link href="/variances/nature" className="absolute top-8 left-8 text-[#4A6741] bg-white/50 backdrop-blur px-4 py-2 rounded-full font-nunito text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
                    ← Return
                </Link>
            </div>

            <div className="max-w-4xl mx-auto px-8 -mt-20 relative z-10 text-center">
                <div className="w-40 h-40 bg-white p-2 rounded-full mx-auto shadow-sm mb-6">
                    <div className="w-full h-full bg-[#D4DEC3] rounded-full overflow-hidden"></div>
                </div>
                <h1 className="text-4xl font-light text-[#1A261A] mb-2">{author.name}</h1>
                <p className="font-nunito text-xs font-bold uppercase tracking-widest text-[#7A9672] mb-8">{author.role} • Cultivator</p>
                <p className="text-xl text-[#5F7A56] leading-relaxed max-w-2xl mx-auto mb-16">
                    "{author.bio}"
                </p>

                <div className="border-t border-[#E2E8D5] pt-16">
                    <h3 className="font-nunito font-bold uppercase tracking-widest text-[#4A6741] text-sm mb-12">Recent Writings</h3>
                    <div className="grid md:grid-cols-2 gap-8 text-left">
                        {articles.map(article => (
                            <Link key={article.slug} href={`/variances/nature/article/${article.slug}`}>
                                <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E2E8D5] hover:shadow-md hover:border-[#B5C9A9] transition-all h-full flex flex-col">
                                    <span className="text-xs text-[#7A9672] font-nunito uppercase mb-4 block">{article.date}</span>
                                    <h4 className="text-xl font-medium text-[#1A261A] mb-4 flex-1">{article.title}</h4>
                                    <span className="text-sm text-[#4A6741] font-bold">Read &rarr;</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
