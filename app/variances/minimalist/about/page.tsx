import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function MinimalistAbout() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="max-w-2xl text-center">
                <div className="w-px h-16 bg-gray-200 mx-auto mb-8"></div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-8">Our Philosophy</p>
                <h1 className="text-3xl md:text-5xl font-light leading-snug mb-12 text-gray-800">
                    "{companyInfo.mission}"
                </h1>
                <p className="text-gray-500 font-light leading-relaxed mb-16 max-w-lg mx-auto">
                    {companyInfo.description}
                </p>
                <Link href="/variances/minimalist" className="text-xs border border-gray-200 px-8 py-4 rounded-full hover:border-black transition-colors uppercase tracking-widest">
                    Start Reading
                </Link>
            </div>
        </div>
    );
}
