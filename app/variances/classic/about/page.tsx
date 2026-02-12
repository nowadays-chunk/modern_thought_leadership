import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function ClassicAbout() {
    return (
        <div className="max-w-2xl mx-auto py-20 px-6">
            <div className="border-4 border-double border-black p-12 text-center">
                <h1 className="text-5xl font-black mb-8 uppercase tracking-tight">About Us</h1>
                <p className="text-2xl font-serif italic mb-12 leading-relaxed text-gray-800">
                    {companyInfo.mission}
                </p>
                <div className="w-full h-px bg-black mb-12"></div>
                <p className="text-lg mb-8">{companyInfo.description}</p>
                <div className="text-sm font-bold uppercase tracking-widest mt-12 pt-12 border-t border-black">
                    Est. {companyInfo.established} • {companyInfo.location}
                </div>
                <div className="mt-12">
                    <Link href="/variances/classic" className="inline-block px-8 py-3 bg-black text-white font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-colors">
                        Return to Front Page
                    </Link>
                </div>
            </div>
        </div>
    );
}
