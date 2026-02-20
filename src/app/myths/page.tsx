"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { myths } from "@/data/myths";
import { CheckCircle2, XCircle, AlertCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MythBustersPage() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);

    const currentMyth = myths[currentIndex];

    const handleNext = () => {
        setFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % myths.length);
        }, 150);
    };

    const handlePrev = () => {
        setFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + myths.length) % myths.length);
        }, 150);
    };

    const getVerdictIcon = (verdict: string) => {
        switch (verdict) {
            case "Fact": return <CheckCircle2 className="w-8 h-8 text-green-500 mb-2" />;
            case "Myth": return <XCircle className="w-8 h-8 text-destructive mb-2" />;
            case "Partial Truth": return <AlertCircle className="w-8 h-8 text-yellow-500 mb-2" />;
            default: return null;
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl min-h-[80vh] flex flex-col items-center">
            <div className="text-center mb-12">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-4 font-extrabold">
                    Myth Busters
                </h1>
                <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                    WhatsApp university is full of lies. Let's debunk the most common Indian myths about protein, backed by science.
                </p>
            </div>

            <div className="w-full max-w-xl perspective-1000">
                <div className="mb-4 flex justify-between items-center text-sm font-medium text-muted-foreground">
                    <span>Card {currentIndex + 1} of {myths.length}</span>
                    <span>Click card to reveal</span>
                </div>

                <motion.div
                    className="relative w-full aspect-[4/3] sm:aspect-video cursor-pointer"
                    onClick={() => setFlipped(!flipped)}
                    initial={false}
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    {/* FRONT OF CARD */}
                    <div className="absolute inset-0 w-full h-full bg-card border-2 shadow-xl rounded-3xl p-8 flex flex-col items-center justify-center text-center backface-hidden"
                        style={{ backfaceVisibility: "hidden" }}>
                        <div className="text-primary/20 text-6xl font-serif absolute top-4 left-6">"</div>
                        <h2 className="text-2xl sm:text-3xl font-bold leading-tight z-10">{currentMyth.statement}</h2>
                        <div className="text-primary/20 text-6xl font-serif absolute bottom-0 right-6">"</div>

                        <div className="absolute bottom-6 text-sm text-primary font-semibold animate-pulse">
                            Tap to reveal truth
                        </div>
                    </div>

                    {/* BACK OF CARD */}
                    <div className="absolute inset-0 w-full h-full bg-muted border-2 shadow-xl rounded-3xl p-8 flex flex-col items-center justify-center text-center backface-hidden"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                        {getVerdictIcon(currentMyth.verdict)}
                        <h2 className="text-2xl font-black mb-4 uppercase tracking-wider"
                            style={{
                                color: currentMyth.verdict === 'Myth' ? 'hsl(var(--destructive))' :
                                    currentMyth.verdict === 'Fact' ? '#22c55e' : '#eab308'
                            }}>
                            {currentMyth.verdict}
                        </h2>
                        <p className="text-base sm:text-lg text-foreground/90 font-medium">
                            {currentMyth.explanation}
                        </p>
                    </div>
                </motion.div>

                <div className="flex justify-between mt-10">
                    <Button variant="outline" size="lg" onClick={handlePrev} className="rounded-full w-14 h-14 p-0">
                        <ArrowLeft className="w-6 h-6" />
                    </Button>
                    <Button variant="outline" size="lg" onClick={handleNext} className="rounded-full w-14 h-14 p-0">
                        <ArrowRight className="w-6 h-6" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
