"use client";

import { PhoneCall, Mail, MapPin, Users, Activity, Target } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-6xl">
            <div className="text-center mb-16">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-6xl mb-6 font-extrabold">
                    More Than A Website.<br />
                    <span className="text-primary">It's A Movement.</span>
                </h1>
                <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                    ProteinForIndia was born out of a stark realization: 73% of Indians are protein deficient. We are on a mission to democratize nutritional knowledge.
                </p>
            </div>

            {/* The Mission */}
            <section className="mb-24 bg-card border rounded-3xl p-10 shadow-sm relative overflow-hidden">
                <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            In a country where dietary habits are deeply tied to culture, tradition, and emotion, introducing scientific nutrition is a monumental challenge. Most people aren't ignoring protein deliberately; they simply lack the awareness of how deficient traditional diets have become over generations.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            We aim to break down the complex, often intimidating world of macros, amino acids, and hypertrophic science into accessible, culturally relevant, actionable micro-habits for the average Indian household.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-background rounded-2xl p-6 border text-center">
                            <Users className="w-10 h-10 text-primary mx-auto mb-4" />
                            <div className="text-3xl font-black mb-1">10M+</div>
                            <div className="text-sm font-medium text-muted-foreground">Lives to Impact</div>
                        </div>
                        <div className="bg-background rounded-2xl p-6 border text-center">
                            <Activity className="w-10 h-10 text-primary mx-auto mb-4" />
                            <div className="text-3xl font-black mb-1">73%</div>
                            <div className="text-sm font-medium text-muted-foreground">Deficiency Rate</div>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            </section>

            {/* Meet the team / Core Members */}
            <section className="mb-24">
                <h2 className="text-3xl font-bold text-center mb-12">The Voices Behind the Movement</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { name: "Dr. Anirudh Sharma", role: "Chief Medical Advisor", bio: "Leading endocrinologist specializing in age-related sarcopenia." },
                        { name: "Meera Desai", role: "Head of Nutrition", bio: "Registered dietitian focusing on plant-based Indian diets." },
                        { name: "Harshil Patel", role: "Founder & Developer", bio: "Tech entrepreneur passionate about leveraging code for public health." }
                    ].map(person => (
                        <div key={person.name} className="bg-card border rounded-3xl p-8 text-center hover:shadow-lg transition-shadow">
                            <div className="w-24 h-24 mx-auto bg-muted rounded-full mb-6 border-4 border-background shadow-inner"></div>
                            <h3 className="text-xl font-bold mb-1">{person.name}</h3>
                            <div className="text-sm text-primary font-semibold mb-4">{person.role}</div>
                            <p className="text-muted-foreground text-sm">{person.bio}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Section */}
            <section className="bg-primary/5 border border-primary/20 rounded-3xl p-10 text-center">
                <h2 className="text-2xl font-bold mb-4">Want to partner with us?</h2>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                    Whether you're a doctor, nutritionist, FMCG brand, or just someone who wants to volunteer—we need all hands on deck to solve this crisis.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                    <div className="flex items-center justify-center gap-2 text-sm font-medium bg-background px-6 py-3 rounded-full border shadow-sm">
                        <Mail className="w-4 h-4 text-primary" /> hello@proteinforindia.org
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm font-medium bg-background px-6 py-3 rounded-full border shadow-sm">
                        <PhoneCall className="w-4 h-4 text-primary" /> +91 98765 43210
                    </div>
                </div>
            </section>

        </div>
    );
}
