import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function CreativeAbout() {
    return (
        <div className="min-h-screen bg-[#FFFDF5] p-6 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF0080]/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#00FFCC]/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

            <div className="relative z-10 max-w-4xl text-center bg-white/80 backdrop-blur-md p-12 md:p-24 rounded-[3rem] shadow-2xl border border-white">
                <span className="font-poppins font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF0080] to-[#FFDD00] uppercase tracking-widest text-sm mb-6 block">
                    Our Story
                </span>
                <h1 className="font-serif text-5xl md:text-7xl font-black italic text-gray-900 mb-12">
                    We Believe in <br /> <span className="underline decoration-[#00FFCC] decoration-[6px] underline-offset-4">Beautiful</span> Ideas.
                </h1>
                <p className="font-poppins text-xl text-gray-600 leading-relaxed mb-12">
                    {companyInfo.mission}<br /><br />
                    {companyInfo.description}
                </p>
                <div className="flex justify-center gap-4 font-bold">
                    <Link href="/variances/creative" className="bg-[#1A1A1A] text-white px-8 py-3 rounded-full hover:bg-black hover:shadow-lg transition-all">
                        The Work
                    </Link>
                    <Link href="#" className="bg-white text-black border-2 border-black px-8 py-3 rounded-full hover:bg-gray-50 transition-all">
                        Get in Touch
                    </Link>
                </div>
            </div>
        </div>
    );
}
