"use client";

import { FileText, Play, Download, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function ResourcesPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-6xl min-h-[80vh]">
            <div className="text-center mb-16">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-6 font-extrabold">
                    Media & Resources
                </h1>
                <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                    Downloadable guides, research papers from ICMR, and curated video content to deepen your understanding.
                </p>
            </div>

            <TabsSection />

        </div>
    );
}

// Extracting a quick component to keep it clean
function TabsSection() {
    return (
        <div className="space-y-16">

            {/* Downloads */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <Download className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold">Printables & Downloads</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-card border rounded-2xl p-6 flex justify-between items-center group cursor-pointer hover:border-primary transition-colors">
                        <div>
                            <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">Quick Fridge Grocery List</h3>
                            <p className="text-sm text-muted-foreground">PDF • A4 Size • Veg & Non-Veg</p>
                        </div>
                        <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="bg-card border rounded-2xl p-6 flex justify-between items-center group cursor-pointer hover:border-primary transition-colors">
                        <div>
                            <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">7-Day Meal Plan (Budget)</h3>
                            <p className="text-sm text-muted-foreground">PDF • Detailed Macros</p>
                        </div>
                        <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                </div>
            </div>

            {/* Videos */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <Play className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold">Recommended Videos</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="group">
                            <div className="aspect-video bg-muted rounded-2xl mb-4 relative overflow-hidden border flex items-center justify-center">
                                <Play className="w-12 h-12 text-background fill-primary/80 group-hover:scale-110 transition-transform" />
                            </div>
                            <h3 className="font-bold leading-tight mb-2 group-hover:text-primary transition-colors">The truth about Indian Diets & Protein Deficiency</h3>
                            <p className="text-xs text-muted-foreground">Dr. Pal Manickam • 1.2M Views</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Research Papers */}
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <FileText className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl font-bold">ICMR & Scientific Literature</h2>
                </div>
                <div className="bg-card border rounded-3xl overflow-hidden divide-y">
                    <Link href="#" className="flex items-center justify-between p-6 hover:bg-muted/50 transition-colors">
                        <div>
                            <h3 className="font-bold text-lg mb-1">ICMR-NIN Dietary Guidelines for Indians</h3>
                            <p className="text-sm text-muted-foreground">Published 2024</p>
                        </div>
                        <ExternalLink className="w-5 h-5 text-primary" />
                    </Link>
                    <Link href="#" className="flex items-center justify-between p-6 hover:bg-muted/50 transition-colors">
                        <div>
                            <h3 className="font-bold text-lg mb-1">Prevalence of Sarcopenia in Indian Adults</h3>
                            <p className="text-sm text-muted-foreground">Journal of Clinical Endocrinology • 2021</p>
                        </div>
                        <ExternalLink className="w-5 h-5 text-primary" />
                    </Link>
                </div>
            </div>

        </div>
    );
}
