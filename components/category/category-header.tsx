
interface CategoryHeaderProps {
    title: string;
    description: string;
}

export function CategoryHeader({ title, description }: CategoryHeaderProps) {
    return (
        <div className="py-16 md:py-24 border-b border-border bg-muted/20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                    <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Collection</p>
                    <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 capitalize tracking-tight">
                        {title}
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed font-light">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
}
