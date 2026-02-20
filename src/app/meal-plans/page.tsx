"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mealPlans } from "@/data/meal-plans";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Utensils } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type RecipeData = {
    id: string;
    title: string;
    protein: string;
    shortDesc: string;
    prepTime: string;
    ingredients: string[];
    instructions: string[];
    color: string;
};

const vegetarianRecipes: RecipeData[] = [
    {
        id: "paneer-tikka-salad",
        title: "Paneer Tikka Salad",
        protein: "25g Protein",
        shortDesc: "Air-fried or lightly pan-seared paneer cubes tossed with fresh bell peppers, onions, cucumber, and a tangy mint-yogurt dressing.",
        prepTime: "15 mins",
        ingredients: [
            "200g Low-fat Paneer, cubed",
            "1/2 cup Bell peppers (mixed colors), diced",
            "1/2 cup Onion, diced",
            "1/2 cup Cucumber, sliced",
            "2 tbsp Yogurt (low-fat)",
            "1 tsp Mint chutney",
            "Salt, pepper, and chaat masala to taste"
        ],
        instructions: [
            "Marinate the paneer cubes in yogurt, mint chutney, and spices for 5 minutes.",
            "Lightly pan-sear or air-fry the paneer cubes until golden brown.",
            "In a bowl, toss the cooked paneer with bell peppers, onions, and cucumber.",
            "Sprinkle with chaat masala and a squeeze of lemon juice before serving."
        ],
        color: "green"
    },
    {
        id: "soya-chunks-stir-fry",
        title: "Soya Chunks Stir Fry",
        protein: "30g Protein",
        shortDesc: "Boiled soya chunks sautéed with chili, garlic, soy sauce, and colorful veggies. A quick, spicy, and chewy high-protein snack.",
        prepTime: "15 mins",
        ingredients: [
            "50g Soya chunks (Nutrela)",
            "1/2 cup Mixed Bell Peppers & Onions, sliced",
            "1 tbsp Garlic, minced",
            "1 Green chili, chopped",
            "1 tbsp Soy sauce",
            "1 tsp Olive oil"
        ],
        instructions: [
            "Boil soya chunks in water until soft. Squeeze out excess water.",
            "Heat olive oil in a pan, add minced garlic and green chili.",
            "Sauté the onions and bell peppers for 2 minutes.",
            "Add the soya chunks, soy sauce, and toss well for another 2-3 minutes.",
            "Serve hot as a snack or side dish."
        ],
        color: "green"
    },
    {
        id: "moong-dal-chilla",
        title: "Moong Dal Chilla",
        protein: "15g Protein",
        shortDesc: "Savory Indian pancakes made from ground yellow lentils (moong dal), stuffed with grated low-fat paneer for an extra protein boost.",
        prepTime: "15 mins",
        ingredients: [
            "1 cup Moong dal (soaked for 2 hours or overnight)",
            "1/4 cup Low-fat Paneer, grated",
            "1 Green chili, chopped",
            "1/2 inch Ginger",
            "Salt and turmeric to taste",
            "1 tsp Oil or ghee"
        ],
        instructions: [
            "Blend the soaked moong dal with green chili, ginger, and a little water to form a smooth batter.",
            "Add salt and turmeric to the batter and mix well.",
            "Heat a tawa (griddle), pour a ladle of batter, and spread it thinly like a crepe.",
            "Cook until golden, flip, and cook the other side.",
            "Stuff with grated paneer, fold, and serve with chutney."
        ],
        color: "green"
    }
];

const nonVegetarianRecipes: RecipeData[] = [
    {
        id: "lemon-herb-grilled-chicken",
        title: "Lemon Herb Grilled Chicken",
        protein: "40g Protein",
        shortDesc: "Chicken breast marinated in lemon juice, garlic, and mixed herbs, grilled to juicy perfection. Serve with a side of roasted vegetables.",
        prepTime: "15 mins",
        ingredients: [
            "200g Chicken breast",
            "1 tbsp Lemon juice",
            "1 Garlic clove, minced",
            "1 tsp Mixed Italian herbs (oregano, thyme, basil)",
            "1 tsp Olive oil",
            "Salt and black pepper to taste"
        ],
        instructions: [
            "Pound the chicken breast to an even thickness.",
            "Marinate the chicken in lemon juice, garlic, herbs, salt, and pepper for at least 5 minutes.",
            "Heat olive oil in a grill pan over medium heat.",
            "Grill the chicken for 5-6 minutes on each side until fully cooked (internal temp 165°F/74°C).",
            "Let it rest for 2 minutes before slicing."
        ],
        color: "red"
    },
    {
        id: "egg-bhurji",
        title: "Egg Bhurji (Scrambled Eggs)",
        protein: "18g Protein",
        shortDesc: "Spicy Indian-style scrambled eggs made with 3 whole eggs, onions, tomatoes, green chilies, and fresh coriander.",
        prepTime: "10 mins",
        ingredients: [
            "3 Whole eggs",
            "1/2 Onion, chopped",
            "1/2 Tomato, chopped",
            "1 Green chili, finely chopped",
            "1/4 tsp Turmeric, 1/4 tsp Red chili powder",
            "1 tsp Oil or butter",
            "Fresh coriander for garnish"
        ],
        instructions: [
            "Whisk the eggs in a bowl with a pinch of salt.",
            "Heat oil in a pan, add onions and green chilies, and sauté until soft.",
            "Add tomatoes and spices, cooking until tomatoes are mushy.",
            "Pour in the eggs and scramble continuously over medium-low heat until cooked to your liking.",
            "Garnish with fresh coriander."
        ],
        color: "red"
    },
    {
        id: "healthy-fish-tikka",
        title: "Healthy Fish Tikka",
        protein: "35g Protein",
        shortDesc: "White fish fillets coated in a spiced yogurt marinade and baked or air-fried until tender. High in protein and healthy omega-3s.",
        prepTime: "15 mins",
        ingredients: [
            "200g White fish fillet (Tilapia or Basa), cubed",
            "2 tbsp Thick yogurt",
            "1 tsp Ginger-garlic paste",
            "1/2 tsp Turmeric, 1/2 tsp Garam masala",
            "1 tsp Lemon juice",
            "Salt and chili powder to taste"
        ],
        instructions: [
            "Mix yogurt, ginger-garlic paste, spices, and lemon juice to make the marinade.",
            "Coat the fish cubes well and let sit for 5 minutes.",
            "Preheat air fryer to 375°F (190°C) or use a non-stick pan.",
            "Air fry or pan-sear the fish for 8-10 minutes, flipping halfway, until the fish is opaque and slightly charred.",
            "Serve with onion rings and lemon wedges."
        ],
        color: "red"
    }
];

export default function MealPlansPage() {
    const [activePlan, setActivePlan] = useState(mealPlans[0].id);
    const [selectedRecipe, setSelectedRecipe] = useState<RecipeData | null>(null);

    const selectedPlan = mealPlans.find(p => p.id === activePlan) || mealPlans[0];

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="text-center mb-12">
                <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4 border border-accent/20">
                    100% Free Meal Plans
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

            {/* Recipes Section */}
            <div className="mt-24 mb-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Easy & Tasty Protein Recipes</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Quick, delicious, and high-protein recipes for both vegetarians and non-vegetarians. Perfect for meal prep!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Vegetarian */}
                    <div className="bg-card border rounded-3xl overflow-hidden shadow-sm flex flex-col">
                        <div className="bg-green-500/10 border-b p-6">
                            <h3 className="text-2xl font-bold text-green-700 dark:text-green-500">Vegetarian Cooks In 15 Mins</h3>
                        </div>
                        <div className="p-6 space-y-6 flex-1 bg-background">
                            {vegetarianRecipes.map((recipe) => (
                                <div
                                    key={recipe.id}
                                    onClick={() => setSelectedRecipe(recipe)}
                                    className="space-y-4 p-4 -m-4 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer group"
                                >
                                    <h4 className="text-lg font-semibold flex justify-between items-center">
                                        <span className="group-hover:text-primary transition-colors flex items-center gap-2">
                                            {recipe.title}
                                            <Utensils className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                                        </span>
                                        <span className="text-sm font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-md">{recipe.protein}</span>
                                    </h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{recipe.shortDesc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Non-Vegetarian */}
                    <div className="bg-card border rounded-3xl overflow-hidden shadow-sm flex flex-col">
                        <div className="bg-red-500/10 border-b p-6">
                            <h3 className="text-2xl font-bold text-red-700 dark:text-red-500">Non-Vegetarian Cooks In 15 Mins</h3>
                        </div>
                        <div className="p-6 space-y-6 flex-1 bg-background">
                            {nonVegetarianRecipes.map((recipe) => (
                                <div
                                    key={recipe.id}
                                    onClick={() => setSelectedRecipe(recipe)}
                                    className="space-y-4 p-4 -m-4 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer group"
                                >
                                    <h4 className="text-lg font-semibold flex justify-between items-center">
                                        <span className="group-hover:text-primary transition-colors flex items-center gap-2">
                                            {recipe.title}
                                            <Utensils className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                                        </span>
                                        <span className="text-sm font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-md">{recipe.protein}</span>
                                    </h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{recipe.shortDesc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recipe Modal */}
            <Dialog open={!!selectedRecipe} onOpenChange={(open) => !open && setSelectedRecipe(null)}>
                <DialogContent className="max-w-2xl">
                    {selectedRecipe && (
                        <>
                            <DialogHeader className="mb-4 text-left">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                                    <DialogTitle className="text-2xl">{selectedRecipe.title}</DialogTitle>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-md">{selectedRecipe.protein}</span>
                                        <span className="text-sm text-muted-foreground">{selectedRecipe.prepTime}</span>
                                    </div>
                                </div>
                                <DialogDescription className="text-base text-foreground/80 mt-2">
                                    {selectedRecipe.shortDesc}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid md:grid-cols-2 gap-8 py-4">
                                <div>
                                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-primary" />
                                        Ingredients
                                    </h4>
                                    <ul className="space-y-2 text-muted-foreground">
                                        {selectedRecipe.ingredients.map((ingredient, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                                                <span className="text-sm">{ingredient}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                                        <Utensils className="w-5 h-5 text-primary" />
                                        Instructions
                                    </h4>
                                    <ul className="space-y-4 text-muted-foreground">
                                        {selectedRecipe.instructions.map((step, idx) => (
                                            <li key={idx} className="flex gap-3">
                                                <span className="font-bold text-primary shrink-0">{idx + 1}.</span>
                                                <span className="text-sm leading-relaxed">{step}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>

        </div>
    );
}
