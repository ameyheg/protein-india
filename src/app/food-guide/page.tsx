"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { foodDatabase, FoodCategory, Region } from "@/data/food-database";
import { Input } from "@/components/ui/input";
import { Search, Filter, IndianRupee } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function FoodGuidePage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<string>("All");

    const categories = ["All", "Vegetarian", "Eggetarian", "Non-Vegetarian", "Dairy", "Supplements"];

    const filteredFoods = foodDatabase.filter(food => {
        const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            food.dishes.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCategory = activeCategory === "All" || food.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="container mx-auto px-4 py-12 max-w-7xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl form-bold tracking-tight text-foreground sm:text-5xl mb-4 font-extrabold">
                    Indian Protein Food Guide
                </h1>
                <p className="text-lg text-muted-foreground w-full max-w-2xl mx-auto">
                    Discover high-quality protein sources that fit your Indian diet, culture, and budget.
                </p>
            </div>

            {/* Protein on a Budget Section */}
            <section className="mb-16 bg-primary/5 rounded-3xl p-8 border border-primary/20">
                <div className="flex items-center gap-3 mb-6">
                    <IndianRupee className="w-8 h-8 text-primary" />
                    <h2 className="text-2xl font-bold text-foreground">Protein on a Budget</h2>
                </div>
                <p className="text-muted-foreground mb-6">Hitting 100g of protein a day doesn't have to be expensive. Here are the most cost-effective Indian sources:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { name: "Soya Chunks", cost: "₹4 / 10g", icon: "🧆" },
                        { name: "Besan / Sattu", cost: "₹5-6 / 10g", icon: "🥞" },
                        { name: "Kala Chana", cost: "₹6 / 10g", icon: "🍲" },
                        { name: "Eggs", cost: "₹11 / 10g", icon: "🥚" }
                    ].map(item => (
                        <div key={item.name} className="bg-background rounded-xl p-4 border flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{item.icon}</span>
                                <span className="font-semibold">{item.name}</span>
                            </div>
                            <span className="text-sm font-bold text-primary">{item.cost}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Database Filters */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                <div className="relative w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Search foods, dishes (e.g., Paneer)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>

                <Tabs defaultValue="All" className="w-full md:w-auto overflow-x-auto pb-2" onValueChange={setActiveCategory}>
                    <TabsList className="bg-muted">
                        {categories.map(cat => (
                            <TabsTrigger key={cat} value={cat} className="data-[state=active]:bg-background">
                                {cat}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                    {filteredFoods.map((food) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            key={food.id}
                            className="bg-card border rounded-2xl overflow-hidden hover:shadow-md transition-shadow group flex flex-col"
                        >
                            <div className="p-6 bg-muted/50 border-b flex justify-between items-start">
                                <div>
                                    <div className="text-4xl mb-2">{food.emoji}</div>
                                    <h3 className="font-bold text-lg leading-tight">{food.name}</h3>
                                </div>
                                <span className="text-xs font-semibold px-2 py-1 bg-background rounded-full border">
                                    {food.category}
                                </span>
                            </div>

                            <div className="p-6 flex-1 flex flex-col gap-4 text-sm">
                                <div className="grid grid-cols-2 gap-y-4">
                                    <div>
                                        <div className="text-muted-foreground">Protein / 100g</div>
                                        <div className="font-semibold text-base">{food.proteinPer100g}g</div>
                                    </div>
                                    <div>
                                        <div className="text-muted-foreground">Cost / 10g</div>
                                        <div className="font-semibold text-primary text-base">₹{food.costPer10g}</div>
                                    </div>
                                    <div>
                                        <div className="text-muted-foreground">Serving Size</div>
                                        <div className="font-medium">{food.servingSize}</div>
                                    </div>
                                    <div>
                                        <div className="text-muted-foreground">Per Serving</div>
                                        <div className="font-medium text-secondary hover:text-secondary-foreground">{food.proteinPerServing}g</div>
                                    </div>
                                </div>

                                <div className="mt-auto pt-4 border-t">
                                    <div className="text-muted-foreground mb-1 text-xs">Common Dishes:</div>
                                    <div className="font-medium line-clamp-1 truncate">
                                        {food.dishes.join(", ")}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredFoods.length === 0 && (
                <div className="text-center py-20">
                    <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">No foods found</h3>
                    <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
                </div>
            )}

        </div>
    );
}
