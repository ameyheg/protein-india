"use client";

import { motion } from "framer-motion";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from "recharts";
import { Info, AlertTriangle, TrendingDown } from "lucide-react";
import { constructMetadata } from "@/lib/seo";

// Sample Data for India
const globalComparisonData = [
    { country: "Japan", intake: 85 },
    { country: "USA", intake: 90 },
    { country: "Brazil", intake: 82 },
    { country: "Global Avg", intake: 65 },
    { country: "India", intake: 47 },
];

const dietaryDeficiencyData = [
    { name: "Protein Deficient", value: 73 },
    { name: "Sufficient", value: 27 },
];

const COLORS = ["#ef4444", "#2d6a4f"]; // Destructive Red, Forest Green

export default function CrisisHub() {
    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="mb-12 text-center">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-4 font-extrabold">
                    The Silent Epidemic
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    India is facing a massive, silent protein deficiency crisis. It's not about starvation; it's about hidden hunger.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-20">

                {/* Global Comparison Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border rounded-3xl p-6 shadow-sm"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <TrendingDown className="h-6 w-6 text-destructive" />
                        <h2 className="text-2xl font-bold">India vs The World</h2>
                    </div>
                    <p className="text-muted-foreground mb-6">
                        The average Indian consumes only ~47g of protein per day, significantly lower than other nations and below the recommended 0.8g to 1g per kg of body weight.
                    </p>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={globalComparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                <XAxis dataKey="country" stroke="hsl(var(--foreground))" opacity={0.5} />
                                <YAxis stroke="hsl(var(--foreground))" opacity={0.5} />
                                <Tooltip
                                    cursor={{ fill: 'hsl(var(--muted))' }}
                                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                                />
                                <Bar dataKey="intake" name="Protein (g/day)" radius={[4, 4, 0, 0]}>
                                    {globalComparisonData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.country === 'India' ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.3)'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Dietary Deficiency Pie Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-card border rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="h-6 w-6 text-destructive" />
                        <h2 className="text-2xl font-bold">73% Deficient Diets</h2>
                    </div>
                    <p className="text-muted-foreground mb-6 max-w-md">
                        According to the IMRB survey, 9 out of 10 Indians consider their diet adequate, yet 73% are severely protein deficient.
                    </p>
                    <div className="h-64 w-full flex justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={dietaryDeficiencyData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                                >
                                    {dietaryDeficiencyData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* The Carb Trap / Info Cards */}
            <h2 className="text-3xl font-bold text-center mb-10">Why is this happening?</h2>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
                <div className="bg-muted rounded-2xl p-8">
                    <h3 className="text-xl font-bold mb-3 text-primary">The Carb Trap</h3>
                    <p className="text-muted-foreground">
                        A typical Indian thali is aggressively carbohydrate-dominant. Rice, roti, and sweets push out space for protein-dense foods like paneer, dal, or chicken. You feel full, but your muscles are starving.
                    </p>
                </div>

                <div className="bg-muted rounded-2xl p-8">
                    <h3 className="text-xl font-bold mb-3 text-primary">The "Dal is Enough" Myth</h3>
                    <p className="text-muted-foreground">
                        Many Indians believe dal (lentils) provides all required protein. However, dal is an incomplete protein and often diluted in curries. You would need to eat massive quantities to hit daily goals.
                    </p>
                </div>

                <div className="bg-muted rounded-2xl p-8">
                    <h3 className="text-xl font-bold mb-3 text-primary">Lack of Awareness</h3>
                    <p className="text-muted-foreground">
                        Protein is often viewed as a "supplement for bodybuilders" rather than an essential macronutrient for children, pregnant women, the elderly, and everyday working professionals.
                    </p>
                </div>
            </div>

        </div>
    );
}
