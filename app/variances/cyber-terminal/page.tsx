import Link from 'next/link';
import { articles } from '../../../lib/dummy-data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "The Terminal - Low-Level Insights for High-Level Thinking",
    description: "Decrypting the future of tech. Deep dives into software, systems, and the digital philosophy of tomorrow.",
    keywords: ["cyber terminal", "tech philosophy", "software engineering", "digital future", "tech insights"],
};

export default function CyberHome() {
    return (
        <div className="bg-black min-h-screen text-[#00FF00] font-share-tech-mono p-4 md:p-8">
            <div className="border border-[#00FF00] rounded p-2 mb-8 shadow-[0_0_10px_rgba(0,255,0,0.3)] bg-black/50 backdrop-blur-sm sticky top-4 z-50">
                <div className="flex justify-between items-center">
                    <span className="font-bold">root@mainframe:~/thought-leadership $</span>
                    <Link href="/variances/cyber-terminal/about" className="hover:bg-[#00FF00] hover:text-black px-2 transition-colors">[ --help ]</Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 border-r border-[#00FF00]/30 pr-8 hidden lg:block">
                    <h3 className="border-b border-[#00FF00] pb-2 mb-4 font-bold">./DIRECTORIES</h3>
                    <ul className="space-y-2">
                        <li className="hover:text-white cursor-pointer"><Link href="/variances/cyber-terminal">/home</Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/variances/cyber-terminal/category/technology">/tech-stack</Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/variances/cyber-terminal/category/design">/ui-ux</Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/variances/cyber-terminal/category/security">/security</Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/variances/cyber-terminal/author">/users</Link></li>
                    </ul>

                    <h3 className="border-b border-[#00FF00] pb-2 mb-4 font-bold mt-8">./SYSTEM_STATUS</h3>
                    <div className="text-xs space-y-1 opacity-70">
                        <p>UPTIME: 99.99%</p>
                        <p>CPU: 12%</p>
                        <p>MEM: 4GB / 32GB</p>
                        <p>NET: CONNECTED</p>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <div className="mb-8">
                        <p className="typing-effect mb-4 w-full overflow-hidden whitespace-nowrap border-r-2 border-[#00FF00] animate-typing">
                            Listing files in ./articles...
                        </p>
                    </div>

                    <div className="grid gap-6">
                        {articles.map((article, i) => (
                            <Link key={article.slug} href={`/variances/cyber-terminal/article/${article.slug}`}>
                                <div className="border border-[#00FF00]/50 p-4 hover:bg-[#001100] hover:border-[#00FF00] transition-colors group cursor-pointer">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-bold group-hover:underline">./{article.slug}.md</span>
                                        <span className="text-xs bg-[#00FF00] text-black px-1">{article.readTime}</span>
                                    </div>
                                    <h2 className="text-xl font-bold mb-2 text-white group-hover:text-[#00FF00]">{article.title}</h2>
                                    <div className="text-xs opacity-70 flex gap-4">
                                        <span>AUTHOR: {article.author}</span>
                                        <span>DATE: {article.date}</span>
                                        <span>SIZE: 24KB</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
