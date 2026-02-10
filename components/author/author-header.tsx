
import { Twitter, Linkedin, Mail } from "lucide-react";

interface AuthorHeaderProps {
    name: string;
    role: string;
    bio: string;
    location: string;
}

export function AuthorHeader({ name, role, bio, location }: AuthorHeaderProps) {
    return (
        <div className="py-16 md:py-24 border-b border-border bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
                    <div className="md:col-span-4 lg:col-span-3">
                        <div className="aspect-square w-full rounded-lg bg-muted overflow-hidden relative grayscale">
                            {/* Author Image Placeholder */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-gray-400" />
                        </div>
                    </div>

                    <div className="md:col-span-8 lg:col-span-9 space-y-6">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">{role}</p>
                            <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-2">
                                {name}
                            </h1>
                            <p className="text-sm text-muted-foreground">{location}</p>
                        </div>

                        <p className="text-xl leading-relaxed text-muted-foreground max-w-2xl font-light">
                            {bio}
                        </p>

                        <div className="flex items-center gap-4 pt-4">
                            <button className="p-2 border border-border rounded-full hover:bg-muted transition-colors">
                                <Twitter className="h-4 w-4" />
                            </button>
                            <button className="p-2 border border-border rounded-full hover:bg-muted transition-colors">
                                <Linkedin className="h-4 w-4" />
                            </button>
                            <button className="p-2 border border-border rounded-full hover:bg-muted transition-colors">
                                <Mail className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
