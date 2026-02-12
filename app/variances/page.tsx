import Link from 'next/link';

export default function VariancesPage() {
    const variances = [
        { name: 'Classic Editorial', path: 'classic', description: 'Serif typography, cream background, high readability.' },
        { name: 'Modern Dark Tech', path: 'modern-dark', description: 'Dark mode, neon accents, sleek sans-serif.' },
        { name: 'Brutalist Bold', path: 'brutalist', description: 'High contrast, raw aesthetic, bold borders.' },
        { name: 'Minimalist Focus', path: 'minimalist', description: 'Whitespace driven, clean, distraction-free.' },
        { name: 'Corporate Trust', path: 'corporate', description: 'Professional blue/grey palette, card layout.' },
        { name: 'Creative Vibrant', path: 'creative', description: 'Playful gradients, diagonal sections, dynamic.' },
        { name: 'Newspaper Retro', path: 'newspaper', description: 'Textured paper, multi-column layout, old-school.' },
        { name: 'Cyber Terminal', path: 'cyber-terminal', description: 'Green-on-black, monospace, command line style.' },
        { name: 'Nature Organic', path: 'nature', description: 'Earthy tones, rounded shapes, fluid design.' },
        { name: 'Bento Grid', path: 'bento', description: 'Grid-based layout, modular, organized.' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center tracking-tight">
                    Design Variances
                </h1>
                <p className="text-lg text-gray-600 mb-12 text-center max-w-2xl mx-auto">
                    Exploring the same content through 10 distinct design lenses.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    {variances.map((variance) => (
                        <Link
                            key={variance.path}
                            href={`/variances/${variance.path}`}
                            className="group block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-100"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                    {variance.name}
                                </h2>
                                <span className="text-gray-300 group-hover:text-blue-400 transition-colors">
                                    →
                                </span>
                            </div>
                            <p className="text-gray-500 text-sm">
                                {variance.description}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
