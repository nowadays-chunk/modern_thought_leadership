import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function NatureAbout() {
    return (
        <div className="bg-[#F3F6E6] text-[#2C3E2C] font-lora min-h-screen flex items-center justify-center p-8">
            <div className="max-w-3xl w-full bg-white rounded-3xl p-12 md:p-20 shadow-xl shadow-[#4A6741]/5 border border-[#E2E8D5] text-center relative overflow-hidden">
                {/* Decorative leaf shape */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#E2E8D5] rounded-bl-full opacity-50 -mr-16 -mt-16"></div>

                <div className="relative z-10">
                    <span className="font-nunito font-bold uppercase tracking-[0.3em] text-[#7A9672] text-xs mb-8 block">
                        Our Roots
                    </span>
                    <h1 className="text-4xl md:text-5xl font-light text-[#1A261A] mb-8">
                        Growing <span className="text-[#a4c639]">Knowledge</span>.
                    </h1>
                    <p className="text-xl text-[#5F7A56] leading-relaxed mb-12 italic">
                        "{companyInfo.mission}"
                    </p>
                    <p className="text-[#4A5D4A] mb-12 leading-relaxed">
                        {companyInfo.description}
                    </p>

                    <div className="flex justify-center gap-8 font-nunito text-xs font-bold uppercase tracking-widest text-[#7A9672] border-t border-[#F3F6E6] pt-8">
                        <div>Est. {companyInfo.established}</div>
                        <div>{companyInfo.location}</div>
                    </div>

                    <div className="mt-12">
                        <Link href="/variances/nature" className="inline-block px-8 py-3 bg-[#4A6741] text-white rounded-full font-nunito font-bold text-xs uppercase tracking-widest hover:bg-[#2C3E2C] transition-colors shadow-lg shadow-[#4A6741]/20">
                            Explore The Biosphere
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
