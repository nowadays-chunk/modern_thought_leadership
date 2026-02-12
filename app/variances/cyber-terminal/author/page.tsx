import Link from 'next/link';
import { authors } from '../../../../lib/dummy-data';

export default function CyberAuthors() {
    return (
        <div className="bg-black text-[#00FF00] font-share-tech-mono min-h-screen p-4 md:p-8 selection:bg-[#00FF00] selection:text-black">
            <nav className="border-b border-[#00FF00]/50 pb-4 mb-4 flex justify-between items-center bg-black/90 sticky top-0 z-50">
                <div className="text-xl animate-pulse">{'>>'} USERS_DB.EXE</div>
                <Link href="/variances/cyber-terminal" className="hover:bg-[#00FF00] hover:text-black px-2 py-1 transition-colors border border-[#00FF00]">
                    [ RETURN_ROOT ]
                </Link>
            </nav>

            <main className="max-w-5xl mx-auto py-12">
                <div className="grid grid-cols-1 gap-2 border border-[#00FF00]/30 p-2 bg-[#0C0C0C]">
                    {/* Header Row */}
                    <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 text-[#00FF00] font-bold border-b border-[#00FF00] opacity-70">
                        <div className="col-span-1">ID</div>
                        <div className="col-span-3">USER_HANDLE</div>
                        <div className="col-span-2">ROLE_CLASS</div>
                        <div className="col-span-4">BIO_DATA</div>
                        <div className="col-span-2 text-right">ACTION</div>
                    </div>

                    {authors.map((author, i) => (
                        <div key={author.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 py-4 hover:bg-[#00FF00]/10 border-b border-[#00FF00]/20 font-mono text-sm items-center group">
                            <div className="md:col-span-1 opacity-50">0x0{i + 1}</div>
                            <div className="md:col-span-3 font-bold text-lg group-hover:text-white transition-colors">
                                <span className="md:hidden text-[#00FF00]/50 text-xs">HANDLE: </span>
                                {author.name.replace(' ', '_').toUpperCase()}
                            </div>
                            <div className="md:col-span-2">
                                <span className="bg-[#003300] text-[#00FF00] px-1 border border-[#00FF00]/50 text-xs">
                                    {author.role.toUpperCase()}
                                </span>
                            </div>
                            <div className="md:col-span-4 text-[#00FF00]/80 truncate">
                                {author.bio}
                            </div>
                            <div className="md:col-span-2 text-right">
                                <Link href={`/variances/cyber-terminal/author/${author.id}`} className="inline-block hover:animate-pulse">
                                    [ ACCESS_FILE ]
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-4 text-xs animate-pulse opacity-70">
                    Scanning for new connections...
                </div>
            </main>
        </div>
    );
}
