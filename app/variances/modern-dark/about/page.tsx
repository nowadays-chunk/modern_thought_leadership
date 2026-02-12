import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function ModernDarkAbout() {
    return (
        <div className="min-h-screen bg-[#0F0F12] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-2xl text-center relative z-10">
                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 mb-8 tracking-tighter">
                    About Us.
                </h1>
                <p className="text-xl md:text-2xl text-purple-200 mb-12">
                    {companyInfo.mission}
                </p>
                <div className="grid grid-cols-2 gap-8 text-left border-t border-[#2A2A30] pt-12">
                    <div>
                        <h3 className="text-white font-bold mb-2">Our Mission</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{companyInfo.description}</p>
                    </div>
                    <div>
                        <h3 className="text-white font-bold mb-2">Details</h3>
                        <p className="text-gray-400 text-sm">Est. {companyInfo.established}</p>
                        <p className="text-gray-400 text-sm">{companyInfo.location}</p>
                    </div>
                </div>
                <Link href="/variances/modern-dark" className="inline-block mt-16 px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all backdrop-blur-sm">
                    Explore Content
                </Link>
            </div>
        </div>
    );
}
