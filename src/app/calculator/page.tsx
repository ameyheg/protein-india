"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Share2, ArrowRight, RotateCcw } from "lucide-react";

type ActivityLevel = "sedentary" | "moderate" | "active" | "athlete";
type Goal = "maintain" | "muscle" | "weight_loss" | "recovery";

export default function CalculatorPage() {
    const [step, setStep] = useState(1);
    const [weight, setWeight] = useState("");
    const [activity, setActivity] = useState<ActivityLevel>("sedentary");
    const [goal, setGoal] = useState<Goal>("maintain");
    const [result, setResult] = useState<number | null>(null);

    const calculateProtein = () => {
        const w = parseFloat(weight);
        if (!w || isNaN(w)) return;

        let multiplier = 0.8; // baseline
        if (activity === "moderate") multiplier = 1.0;
        if (activity === "active") multiplier = 1.2;
        if (activity === "athlete") multiplier = 1.6;

        if (goal === "muscle") multiplier += 0.4;
        if (goal === "weight_loss") multiplier += 0.2;
        if (goal === "recovery") multiplier += 0.3;

        setResult(Math.round(w * multiplier));
        setStep(4); // Results step
    };

    const copyResults = () => {
        if (result) {
            navigator.clipboard.writeText(`My daily protein requirement is ${result}g. Find yours at ProteinForIndia.com!`);
            alert("Copied to clipboard!");
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl min-h-[80vh] flex flex-col items-center justify-center">

            <div className="text-center mb-10 w-full">
                <h1 className="text-3xl font-bold mb-4">Calculate Your True Protein Needs</h1>
                <p className="text-muted-foreground">Find out exactly how much protein your body needs every day to stay optimal.</p>

                {/* Progress Bar */}
                <div className="w-full bg-muted h-2 rounded-full mt-8 overflow-hidden">
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ width: "25%" }}
                        animate={{ width: `${(step / 4) * 100}%` }}
                    />
                </div>
            </div>

            <div className="w-full bg-card border rounded-2xl shadow-lg p-6 md:p-10 relative overflow-hidden">
                <AnimatePresence mode="wait">

                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-semibold border-b pb-4">Step 1: Your Weight</h2>
                            <div className="space-y-2">
                                <Label htmlFor="weight" className="text-lg">What is your current weight? (kg)</Label>
                                <Input
                                    id="weight"
                                    type="number"
                                    placeholder="e.g. 70"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    className="text-xl py-6"
                                />
                            </div>
                            <Button
                                onClick={() => setStep(2)}
                                disabled={!weight || parseFloat(weight) <= 0}
                                className="w-full py-6 text-lg text-primary-foreground"
                            >
                                Next <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-semibold border-b pb-4">Step 2: Activity Level</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { id: "sedentary", label: "Sedentary", desc: "Desk job, little exercise" },
                                    { id: "moderate", label: "Moderate", desc: "Light exercise 1-3 days/week" },
                                    { id: "active", label: "Active", desc: "Sports/Workout 3-5 days/week" },
                                    { id: "athlete", label: "Athlete", desc: "Intense daily training" },
                                ].map((act) => (
                                    <div
                                        key={act.id}
                                        onClick={() => setActivity(act.id as ActivityLevel)}
                                        className={`p-4 border rounded-xl cursor-pointer transition-colors ${activity === act.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                                    >
                                        <div className="font-semibold">{act.label}</div>
                                        <div className="text-sm text-muted-foreground">{act.desc}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline" onClick={() => setStep(1)} className="py-6 flex-1">Back</Button>
                                <Button onClick={() => setStep(3)} className="flex-2 py-6 text-primary-foreground w-2/3">
                                    Next <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -50, opacity: 0 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-semibold border-b pb-4">Step 3: Primary Goal</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { id: "maintain", label: "General Health", desc: "Maintain current state" },
                                    { id: "muscle", label: "Build Muscle", desc: "Hypertrophy & strength" },
                                    { id: "weight_loss", label: "Weight Loss", desc: "Preserve muscle while cutting fat" },
                                    { id: "recovery", label: "Recovery", desc: "Healing from injury or illness" },
                                ].map((act) => (
                                    <div
                                        key={act.id}
                                        onClick={() => setGoal(act.id as Goal)}
                                        className={`p-4 border rounded-xl cursor-pointer transition-colors ${goal === act.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
                                    >
                                        <div className="font-semibold">{act.label}</div>
                                        <div className="text-sm text-muted-foreground">{act.desc}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-4">
                                <Button variant="outline" onClick={() => setStep(2)} className="py-6 flex-1">Back</Button>
                                <Button onClick={calculateProtein} className="flex-2 py-6 text-primary-foreground w-2/3">
                                    Calculate Results
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 4 && result !== null && (
                        <motion.div
                            key="step4"
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="space-y-8 text-center"
                        >
                            <div className="bg-primary/10 rounded-3xl p-8 mb-6">
                                <h3 className="text-xl font-medium mb-2 text-primary">Your Daily Requirement</h3>
                                <div className="text-6xl font-black text-foreground mb-4">
                                    {result}<span className="text-3xl text-muted-foreground font-semibold">g</span>
                                </div>
                                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                                    Based on a weight of {weight}kg, {activity} lifestyle, and {goal.replace('_', ' ')} goals.
                                </p>
                            </div>

                            <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-xl p-4 text-sm font-medium">
                                ⚠️ The average Indian consumes only 47g per day. You have to actively plan to hit {result}g!
                            </div>

                            <div className="grid grid-cols-4 gap-2 text-left bg-muted p-4 rounded-xl">
                                <div className="col-span-4 mb-2 font-semibold">Suggested Meal Split:</div>
                                <div className="col-span-1 border-r border-border pr-2">
                                    <div className="text-xs text-muted-foreground">Breakfast</div>
                                    <div className="font-bold">{Math.round(result * 0.25)}g</div>
                                </div>
                                <div className="col-span-1 border-r border-border px-2">
                                    <div className="text-xs text-muted-foreground">Lunch</div>
                                    <div className="font-bold">{Math.round(result * 0.35)}g</div>
                                </div>
                                <div className="col-span-1 border-r border-border px-2">
                                    <div className="text-xs text-muted-foreground">Snack</div>
                                    <div className="font-bold">{Math.round(result * 0.15)}g</div>
                                </div>
                                <div className="col-span-1 pl-2">
                                    <div className="text-xs text-muted-foreground">Dinner</div>
                                    <div className="font-bold">{Math.round(result * 0.25)}g</div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
                                <Button variant="outline" onClick={copyResults} className="flex-1">
                                    <Copy className="w-4 h-4 mr-2" /> Copy Link
                                </Button>
                                <Button onClick={() => window.location.href = '/food-guide'} className="flex-1 text-primary-foreground">
                                    Find Indian Foods <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                                <Button variant="secondary" onClick={() => setStep(1)} className="px-3" title="Recalculate">
                                    <RotateCcw className="w-5 h-5" />
                                </Button>
                            </div>

                        </motion.div>
                    )}

                </AnimatePresence>
            </div>
        </div>
    );
}
