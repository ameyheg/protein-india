"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mealPlans } from "@/data/meal-plans";
import { Button } from "@/components/ui/button";
import { Download, Share2, CheckCircle2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function MealPlansPage() {
    const [activePlan, setActivePlan] = useState(mealPlans[0].id);

    const selectedPlan = mealPlans.find(p => p.id === activePlan) || mealPlans[0];

    const handleDownload = () => {
        alert("In a real app, this would generate and download a PDF of the meal plan.");
    };

    const handleShare = () => {
        alert("In a real app, this would open WhatsApp share sheet.");
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="text-center mb-12">
                <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4 border border-accent/20">
                    100% Free & Printable
                </span>
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-4 font-extrabold">
                    7-Day Indian Protein Meal Plans
                </h1>
                <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                    Not sure how to structure your diet? Pick a plan that matches your lifestyle and dietary preferences to easily hit your daily protein goals.
                </p>
            </div>

            <Tabs defaultValue={activePlan} onValueChange={setActivePlan} className="w-full">
                <div className="flex justify-center mb-8">
                    <TabsList className="grid grid-cols-1 sm:grid-cols-3 bg-muted h-auto rounded-2xl p-2 gap-2 w-full max-w-3xl">
                        {mealPlans.map((plan) => (
                            <TabsTrigger
                                key={plan.id}
                                value={plan.id}
                                className="rounded-xl py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                            >
                                {plan.title}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedPlan.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                            <div className="bg-primary/5 border-b p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                <div>
                                    <h2 className="text-3xl font-bold mb-2">{selectedPlan.title}</h2>
                                    <p className="text-muted-foreground">{selectedPlan.description}</p>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-background rounded-xl p-4 border shadow-sm text-center">
                                        <div className="text-xs text-muted-foreground mb-1">Target Protein</div>
                                        <div className="text-xl font-bold text-primary">{selectedPlan.targetProtein}</div>
                                    </div>
                                    <div className="bg-background rounded-xl p-4 border shadow-sm text-center">
                                        <div className="text-xs text-muted-foreground mb-1">Avg Cost/Day</div>
                                        <div className="text-xl font-bold text-primary">{selectedPlan.costPerDay}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-xl font-semibold">The 7-Day Plan</h3>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" onClick={handleShare}>
                                            <Share2 className="w-4 h-4 mr-2" /> Share
                                        </Button>
                                        <Button size="sm" onClick={handleDownload} className="text-primary-foreground">
                                            <Download className="w-4 h-4 mr-2" /> PDF
                                        </Button>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    {selectedPlan.days.map((day) => (
                                        <div key={day.day} className="border rounded-2xl overflow-hidden relative">
                                            <div className="bg-muted px-6 py-4 flex justify-between items-center font-medium border-b">
                                                <span className="text-lg">Day {day.day}</span>
                                                <div className="flex gap-4 text-sm">
                                                    <span className="bg-background px-3 py-1 rounded-full border">{day.totalCalories} kcal</span>
                                                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">{day.totalProtein}g Protein</span>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x">

                                                {/* Breakfast */}
                                                <div className="p-4">
                                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-semibold">Breakfast</div>
                                                    <div className="font-semibold mb-2">{day.breakfast.name}</div>
                                                    <ul className="text-sm text-muted-foreground mb-3 space-y-1">
                                                        {day.breakfast.items.map((item, idx) => <li key={idx} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {item}</li>)}
                                                    </ul>
                                                    <div className="text-sm font-bold text-secondary">{day.breakfast.protein}g protein</div>
                                                </div>

                                                {/* Lunch */}
                                                <div className="p-4 bg-muted/20">
                                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-semibold">Lunch</div>
                                                    <div className="font-semibold mb-2">{day.lunch.name}</div>
                                                    <ul className="text-sm text-muted-foreground mb-3 space-y-1">
                                                        {day.lunch.items.map((item, idx) => <li key={idx} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {item}</li>)}
                                                    </ul>
                                                    <div className="text-sm font-bold text-secondary">{day.lunch.protein}g protein</div>
                                                </div>

                                                {/* Snack */}
                                                <div className="p-4">
                                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-semibold">Snack</div>
                                                    <div className="font-semibold mb-2">{day.snack.name}</div>
                                                    <ul className="text-sm text-muted-foreground mb-3 space-y-1">
                                                        {day.snack.items.map((item, idx) => <li key={idx} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {item}</li>)}
                                                    </ul>
                                                    <div className="text-sm font-bold text-secondary">{day.snack.protein}g protein</div>
                                                </div>

                                                {/* Dinner */}
                                                <div className="p-4 bg-muted/20">
                                                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-semibold">Dinner</div>
                                                    <div className="font-semibold mb-2">{day.dinner.name}</div>
                                                    <ul className="text-sm text-muted-foreground mb-3 space-y-1">
                                                        {day.dinner.items.map((item, idx) => <li key={idx} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {item}</li>)}
                                                    </ul>
                                                    <div className="text-sm font-bold text-secondary">{day.dinner.protein}g protein</div>
                                                </div>

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </Tabs>

        </div>
    );
}
