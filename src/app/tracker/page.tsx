"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, CheckCircle2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { foodDatabase } from "@/data/food-database";

type LoggedFood = {
    id: string;
    name: string;
    protein: number;
    time: string;
};

export default function TrackerPage() {
    const [target, setTarget] = useState<number>(60);
    const [targetInput, setTargetInput] = useState<string>("60");
    const [logs, setLogs] = useState<LoggedFood[]>([]);
    const [search, setSearch] = useState("");
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        const savedLogs = localStorage.getItem("pfi_logs");
        const savedTarget = localStorage.getItem("pfi_target");

        if (savedLogs) {
            try {
                setLogs(JSON.parse(savedLogs));
            } catch (e) { }
        }
        if (savedTarget) {
            setTarget(parseInt(savedTarget));
            setTargetInput(savedTarget);
        }
    }, []);

    useEffect(() => {
        if (isClient) {
            localStorage.setItem("pfi_logs", JSON.stringify(logs));
            localStorage.setItem("pfi_target", target.toString());
        }
    }, [logs, target, isClient]);

    const totalLogged = logs.reduce((sum, item) => sum + item.protein, 0);
    const progressPercent = Math.min(100, Math.round((totalLogged / target) * 100)) || 0;

    const handleUpdateTarget = () => {
        const t = parseInt(targetInput);
        if (!isNaN(t) && t > 0) setTarget(t);
    };

    const addFood = (food: { name: string; protein: number }) => {
        const newLog: LoggedFood = {
            id: Math.random().toString(36).substr(2, 9),
            name: food.name,
            protein: food.protein,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setLogs([newLog, ...logs]);
        setSearch("");
    };

    const removeFood = (id: string) => {
        setLogs(logs.filter(l => l.id !== id));
    };

    const clearLogs = () => {
        if (confirm("Are you sure you want to clear all logs for today?")) {
            setLogs([]);
        }
    };

    const filteredSuggestions = search.length > 1
        ? foodDatabase.filter(f => f.name.toLowerCase().includes(search.toLowerCase())).slice(0, 5)
        : [];

    if (!isClient) return <div className="min-h-screen"></div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl min-h-[80vh]">
            <div className="text-center mb-10">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-4 font-extrabold">
                    Daily Protein Tracker
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                    Log what you eat and see how close you get to your daily goal. Your data is stored locally on your device.
                </p>
            </div>

            <div className="grid md:grid-cols-5 gap-8">

                {/* Progress Section */}
                <div className="md:col-span-2 bg-card border rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">

                    <h2 className="text-xl font-bold mb-6 z-10">Today's Progress</h2>

                    <div className="relative w-48 h-48 mb-8 z-10">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted" />
                            <circle
                                cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8"
                                className="text-primary transition-all duration-1000 ease-out"
                                strokeDasharray="283"
                                strokeDashoffset={283 - (283 * progressPercent) / 100}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-5xl font-black text-foreground">{totalLogged}</span>
                            <span className="text-sm font-medium text-muted-foreground mt-1">/ {target}g</span>
                        </div>
                    </div>

                    {progressPercent >= 100 ? (
                        <div className="flex items-center gap-2 text-green-500 font-bold bg-green-500/10 px-4 py-2 rounded-full z-10">
                            <Trophy className="w-5 h-5" /> Goal Achieved!
                        </div>
                    ) : (
                        <p className="text-muted-foreground text-sm font-medium z-10 w-full px-4">
                            You need <strong className="text-foreground">{Math.max(0, target - totalLogged)}g</strong> more to hit your goal.
                        </p>
                    )}

                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary opacity-[0.03] rounded-full blur-2xl"></div>
                </div>

                {/* Input & List Section */}
                <div className="md:col-span-3 flex flex-col gap-6">

                    <div className="bg-card border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-end gap-4">
                        <div className="flex-1 w-full space-y-2">
                            <label className="text-sm font-medium text-foreground">Set Daily Target (g)</label>
                            <Input
                                type="number"
                                value={targetInput}
                                onChange={(e) => setTargetInput(e.target.value)}
                                className="bg-background"
                            />
                        </div>
                        <Button onClick={handleUpdateTarget} className="w-full sm:w-auto text-primary-foreground">Update Goal</Button>
                    </div>

                    <div className="bg-card border rounded-2xl p-6 shadow-sm relative z-20">
                        <h3 className="font-bold mb-4">Log Food</h3>
                        <div className="relative">
                            <Input
                                placeholder="Search Indian foods (e.g., Paneer, Soya, Chicken)..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="bg-background py-6"
                            />

                            {filteredSuggestions.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-xl shadow-xl overflow-hidden z-50">
                                    {filteredSuggestions.map(food => (
                                        <div
                                            key={food.id}
                                            className="px-4 py-3 hover:bg-muted cursor-pointer flex justify-between items-center transition-colors"
                                            onClick={() => addFood({ name: food.name + " (" + food.servingSize + ")", protein: food.proteinPerServing })}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span>{food.emoji}</span>
                                                <span className="font-medium">{food.name}</span>
                                                <span className="text-xs text-muted-foreground ml-2">({food.servingSize})</span>
                                            </div>
                                            <Button size="sm" variant="ghost" className="h-8 text-primary shrink-0 font-bold">
                                                + {food.proteinPerServing}g
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Quick Adds */}
                        <div className="mt-4">
                            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2 block">Quick Add</span>
                            <div className="flex flex-wrap gap-2">
                                <span onClick={() => addFood({ name: "1 Scoop Whey", protein: 24 })} className="text-xs px-3 py-1.5 bg-muted hover:bg-primary/10 hover:text-primary rounded-full cursor-pointer transition-colors border font-medium">Whey (24g)</span>
                                <span onClick={() => addFood({ name: "1 Bowl Thick Dal", protein: 12 })} className="text-xs px-3 py-1.5 bg-muted hover:bg-primary/10 hover:text-primary rounded-full cursor-pointer transition-colors border font-medium">Thick Dal (12g)</span>
                                <span onClick={() => addFood({ name: "2 Whole Eggs", protein: 12 })} className="text-xs px-3 py-1.5 bg-muted hover:bg-primary/10 hover:text-primary rounded-full cursor-pointer transition-colors border font-medium">2 Eggs (12g)</span>
                                <span onClick={() => addFood({ name: "100g Paneer", protein: 18 })} className="text-xs px-3 py-1.5 bg-muted hover:bg-primary/10 hover:text-primary rounded-full cursor-pointer transition-colors border font-medium">100g Paneer (18g)</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border rounded-2xl p-6 shadow-sm flex-1">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold">Today's Log</h3>
                            {logs.length > 0 && (
                                <button onClick={clearLogs} className="text-sm text-destructive hover:underline font-medium">
                                    Clear All
                                </button>
                            )}
                        </div>

                        {logs.length === 0 ? (
                            <div className="text-center py-10 text-muted-foreground">
                                <CheckCircle2 className="w-10 h-10 mx-auto mb-2 opacity-20" />
                                <p className="text-sm">You haven't logged any food yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {logs.map(log => (
                                    <div key={log.id} className="flex items-center justify-between p-3 rounded-xl border bg-background group">
                                        <div>
                                            <div className="font-semibold text-sm">{log.name}</div>
                                            <div className="text-xs text-muted-foreground">{log.time}</div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-primary">{log.protein}g</span>
                                            <button onClick={() => removeFood(log.id)} className="text-muted-foreground hover:text-destructive transition-colors group-hover:opacity-100 opacity-50">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div >
    );
}
