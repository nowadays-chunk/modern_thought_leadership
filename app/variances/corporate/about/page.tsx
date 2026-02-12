import Link from 'next/link';
import { companyInfo } from '../../../../lib/dummy-data';

export default function CorporateAbout() {
    return (
        <div className="font-roboto bg-slate-50 min-h-screen">
            <nav className="bg-[#003366] text-white p-4 shadow-md">
                <Link href="/variances/corporate" className="font-bold">← EnterpriseInsights</Link>
            </nav>

            <div className="max-w-7xl mx-auto py-16 px-4">
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-slate-100 p-12 text-center border-b border-slate-200">
                        <h1 className="text-4xl font-bold text-[#003366] mb-4">About Our Organization</h1>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            "{companyInfo.mission}"
                        </p>
                    </div>

                    <div className="p-12">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Who We Are</h2>
                            <p className="text-slate-700 leading-relaxed mb-8">
                                {companyInfo.description}
                            </p>

                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Corporate Fact Sheet</h2>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="p-4 bg-slate-50 rounded border border-slate-100">
                                    <span className="block text-slate-500 font-bold uppercase text-xs mb-1">Founded</span>
                                    <span className="font-medium text-slate-900">{companyInfo.established}</span>
                                </div>
                                <div className="p-4 bg-slate-50 rounded border border-slate-100">
                                    <span className="block text-slate-500 font-bold uppercase text-xs mb-1">Headquarters</span>
                                    <span className="font-medium text-slate-900">{companyInfo.location}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
