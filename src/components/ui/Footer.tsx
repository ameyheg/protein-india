"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="bg-muted text-muted-foreground border-t">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <Link href="/" className="text-2xl font-bold text-primary mb-4 block">
                            ProteinForIndia
                        </Link>
                        <p className="text-sm mb-4">
                            Creating mass awareness about the protein deficiency crisis in India and empowering every Indian to eat sufficient protein daily.
                        </p>

                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/crisis" className="hover:text-primary transition-colors">The Protein Crisis</Link></li>
                            <li><Link href="/calculator" className="hover:text-primary transition-colors">Protein Calculator</Link></li>
                            <li><Link href="/food-guide" className="hover:text-primary transition-colors">Indian Food Guide</Link></li>
                            <li><Link href="/meal-plans" className="hover:text-primary transition-colors">Free Meal Plans</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">Resources</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/myths" className="hover:text-primary transition-colors">Myth Busters</Link></li>
                            <li><Link href="/blog" className="hover:text-primary transition-colors">Knowledge Hub</Link></li>
                            <li><Link href="/tracker" className="hover:text-primary transition-colors">Daily Tracker</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">About the Movement</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">Join the Movement</h3>
                        <p className="text-sm mb-4">Subscribe to our newsletter for weekly high-protein Indian recipes and tips.</p>
                        <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                            <Input type="email" placeholder="Email address" className="bg-background" />
                            <Button type="submit" className="text-primary-foreground">Subscribe</Button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm">
                        &copy; {new Date().getFullYear()} ProteinForIndia. A public health initiative.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
                        <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
