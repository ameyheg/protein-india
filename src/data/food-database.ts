export type FoodCategory = "Vegetarian" | "Eggetarian" | "Non-Vegetarian" | "Dairy" | "Supplements";
export type Region = "North" | "South" | "East" | "West" | "Northeast" | "Pan-India";

export interface FoodItem {
    id: string;
    name: string;
    category: FoodCategory;
    proteinPer100g: number;
    servingSize: string;
    proteinPerServing: number;
    costPer10g: number; // in INR
    region: Region;
    bioavailability: "High" | "Medium" | "Low";
    dishes: string[];
    emoji: string;
}

export const foodDatabase: FoodItem[] = [
    // DAIRY
    { id: "1", name: "Paneer (Cottage Cheese)", category: "Dairy", proteinPer100g: 18, servingSize: "100g", proteinPerServing: 18, costPer10g: 22, region: "Pan-India", bioavailability: "High", dishes: ["Palak Paneer", "Paneer Bhurji", "Paneer Tikka"], emoji: "🧀" },
    { id: "2", name: "Greek Yogurt (Hung Curd)", category: "Dairy", proteinPer100g: 10, servingSize: "150g", proteinPerServing: 15, costPer10g: 30, region: "Pan-India", bioavailability: "High", dishes: ["Raita", "Smoothies", "Shrikhand"], emoji: "🥣" },
    { id: "3", name: "Milk (Cow)", category: "Dairy", proteinPer100g: 3.4, servingSize: "250ml", proteinPerServing: 8.5, costPer10g: 15, region: "Pan-India", bioavailability: "High", dishes: ["Turmeric Milk", "Oats with Milk", "Tea/Coffee"], emoji: "🥛" },
    { id: "4", name: "Cheese (Processed)", category: "Dairy", proteinPer100g: 22, servingSize: "30g (2 slices)", proteinPerServing: 6.6, costPer10g: 25, region: "Pan-India", bioavailability: "High", dishes: ["Sandwiches", "Omelettes"], emoji: "🧀" },
    { id: "5", name: "Buttermilk (Chaas)", category: "Dairy", proteinPer100g: 2.5, servingSize: "300ml", proteinPerServing: 7.5, costPer10g: 12, region: "Pan-India", bioavailability: "High", dishes: ["Beverage"], emoji: "🥛" },

    // VEGETARIAN (Legumes, Lentils, Seeds, Nuts)
    { id: "6", name: "Soya Chunks / Nutrela", category: "Vegetarian", proteinPer100g: 52, servingSize: "50g (dry)", proteinPerServing: 26, costPer10g: 4, region: "Pan-India", bioavailability: "Medium", dishes: ["Soya Pulao", "Soya Curry", "Soya Bhurji"], emoji: "🧆" },
    { id: "7", name: "Toor Dal (Pigeon Peas)", category: "Vegetarian", proteinPer100g: 22, servingSize: "50g (dry)", proteinPerServing: 11, costPer10g: 8, region: "Pan-India", bioavailability: "Medium", dishes: ["Dal Tadka", "Sambar", "Puran Poli"], emoji: "🍛" },
    { id: "8", name: "Moong Dal (Green Gram)", category: "Vegetarian", proteinPer100g: 24, servingSize: "50g (dry)", proteinPerServing: 12, costPer10g: 7, region: "Pan-India", bioavailability: "Medium", dishes: ["Moong Dal Chilla", "Khichdi", "Sprouts Salad"], emoji: "🥗" },
    { id: "9", name: "Rajma (Kidney Beans)", category: "Vegetarian", proteinPer100g: 24, servingSize: "50g (dry)", proteinPerServing: 12, costPer10g: 8, region: "North", bioavailability: "Medium", dishes: ["Rajma Chawal", "Salads", "Wraps"], emoji: "🫘" },
    { id: "10", name: "Kabuli Chana (Chickpeas)", category: "Vegetarian", proteinPer100g: 19, servingSize: "50g (dry)", proteinPerServing: 9.5, costPer10g: 7, region: "North", bioavailability: "Medium", dishes: ["Chole", "Hummus", "Roasted Chana"], emoji: "🥣" },
    { id: "11", name: "Kala Chana (Black Chickpeas)", category: "Vegetarian", proteinPer100g: 20, servingSize: "50g (dry)", proteinPerServing: 10, costPer10g: 6, region: "North", bioavailability: "Medium", dishes: ["Chana Masala", "Sprouts", "Sookha Chana"], emoji: "🥘" },
    { id: "12", name: "Sattu (Roasted Gram Flour)", category: "Vegetarian", proteinPer100g: 20, servingSize: "50g", proteinPerServing: 10, costPer10g: 6, region: "East", bioavailability: "Medium", dishes: ["Sattu Sherbet", "Litti", "Sattu Paratha"], emoji: "🥤" },
    { id: "13", name: "Besan (Gram Flour)", category: "Vegetarian", proteinPer100g: 22, servingSize: "50g", proteinPerServing: 11, costPer10g: 5, region: "Pan-India", bioavailability: "Medium", dishes: ["Besan Chilla", "Dhokla", "Kadhi"], emoji: "🥞" },
    { id: "14", name: "Peanuts (Groundnuts)", category: "Vegetarian", proteinPer100g: 26, servingSize: "30g", proteinPerServing: 7.8, costPer10g: 8, region: "West", bioavailability: "Medium", dishes: ["Snack", "Peanut Chutney", "Peanut Butter"], emoji: "🥜" },
    { id: "15", name: "Almonds (Badam)", category: "Vegetarian", proteinPer100g: 21, servingSize: "30g", proteinPerServing: 6.3, costPer10g: 40, region: "Pan-India", bioavailability: "Medium", dishes: ["Snack", "Badam Milk", "Desserts"], emoji: "🌰" },
    { id: "16", name: "Pumpkin Seeds", category: "Vegetarian", proteinPer100g: 30, servingSize: "30g", proteinPerServing: 9, costPer10g: 25, region: "Pan-India", bioavailability: "Medium", dishes: ["Smoothies", "Snack", "Salads"], emoji: "🥒" },
    { id: "17", name: "Chia Seeds", category: "Vegetarian", proteinPer100g: 17, servingSize: "15g", proteinPerServing: 2.5, costPer10g: 35, region: "Pan-India", bioavailability: "Medium", dishes: ["Puddings", "Smoothies", "Water"], emoji: "🪴" },
    { id: "18", name: "Tofu", category: "Vegetarian", proteinPer100g: 16, servingSize: "100g", proteinPerServing: 16, costPer10g: 25, region: "Pan-India", bioavailability: "Medium", dishes: ["Tofu Bhurji", "Salads", "Stir Fry"], emoji: "🧈" },
    { id: "19", name: "Tempeh", category: "Vegetarian", proteinPer100g: 19, servingSize: "100g", proteinPerServing: 19, costPer10g: 30, region: "Pan-India", bioavailability: "Medium", dishes: ["Curries", "Stir Fry"], emoji: "🍱" },
    { id: "20", name: "Amaranth (Rajgira)", category: "Vegetarian", proteinPer100g: 14, servingSize: "50g (dry)", proteinPerServing: 7, costPer10g: 10, region: "North", bioavailability: "Medium", dishes: ["Porridge", "Patties", "Chikki"], emoji: "🥣" },
    { id: "21", name: "Quinoa", category: "Vegetarian", proteinPer100g: 14, servingSize: "50g (dry)", proteinPerServing: 7, costPer10g: 20, region: "Pan-India", bioavailability: "Medium", dishes: ["Pulao", "Salads", "Upma"], emoji: "🍚" },
    { id: "22", name: "Ragi (Finger Millet)", category: "Vegetarian", proteinPer100g: 7.3, servingSize: "50g (dry)", proteinPerServing: 3.6, costPer10g: 8, region: "South", bioavailability: "Low", dishes: ["Ragi Mudde", "Dosa", "Malt"], emoji: "🍘" },
    { id: "23", name: "Matki (Moth Beans)", category: "Vegetarian", proteinPer100g: 23, servingSize: "50g (dry)", proteinPerServing: 11.5, costPer10g: 9, region: "West", bioavailability: "Medium", dishes: ["Misal Pav", "Usal", "Sprouts"], emoji: "🍲" },
    { id: "24", name: "Urad Dal (Black Gram)", category: "Vegetarian", proteinPer100g: 25, servingSize: "50g (dry)", proteinPerServing: 12.5, costPer10g: 9, region: "South", bioavailability: "Medium", dishes: ["Idli/Dosa Batter", "Dal Makhani", "Vada"], emoji: "🥣" },
    { id: "25", name: "Masoor Dal (Red Lentil)", category: "Vegetarian", proteinPer100g: 24, servingSize: "50g (dry)", proteinPerServing: 12, costPer10g: 7, region: "Pan-India", bioavailability: "Medium", dishes: ["Dal Fry", "Khichdi"], emoji: "🍲" },
    { id: "26", name: "Chowli (Black-eyed Peas)", category: "Vegetarian", proteinPer100g: 24, servingSize: "50g (dry)", proteinPerServing: 12, costPer10g: 8, region: "West", bioavailability: "Medium", dishes: ["Chowli Curry", "Sundal"], emoji: "🫘" },
    { id: "27", name: "Akhuni (Fermented Soy)", category: "Vegetarian", proteinPer100g: 35, servingSize: "30g", proteinPerServing: 10.5, costPer10g: 15, region: "Northeast", bioavailability: "High", dishes: ["Chutney", "Akhuni Curries"], emoji: "🍱" },
    { id: "28", name: "Flaxseeds (Alsi)", category: "Vegetarian", proteinPer100g: 18, servingSize: "15g", proteinPerServing: 2.7, costPer10g: 15, region: "Pan-India", bioavailability: "Medium", dishes: ["Smoothies", "Chutney powder"], emoji: "🌰" },
    { id: "29", name: "Walnuts (Akhrot)", category: "Vegetarian", proteinPer100g: 15, servingSize: "30g", proteinPerServing: 4.5, costPer10g: 50, region: "Pan-India", bioavailability: "Medium", dishes: ["Snack", "Oatmeal"], emoji: "🥜" },
    { id: "30", name: "Oats", category: "Vegetarian", proteinPer100g: 13, servingSize: "50g (dry)", proteinPerServing: 6.5, costPer10g: 10, region: "Pan-India", bioavailability: "Medium", dishes: ["Porridge", "Oats Chilla", "Smoothies"], emoji: "🥣" },

    // EGGETARIAN
    { id: "31", name: "Whole Egg", category: "Eggetarian", proteinPer100g: 13, servingSize: "2 Large (100g)", proteinPerServing: 13, costPer10g: 11, region: "Pan-India", bioavailability: "High", dishes: ["Boiled Eggs", "Bhurji", "Omelette"], emoji: "🥚" },
    { id: "32", name: "Egg Whites", category: "Eggetarian", proteinPer100g: 11, servingSize: "4 Whites (130g)", proteinPerServing: 14, costPer10g: 18, region: "Pan-India", bioavailability: "High", dishes: ["Omelette", "Scrambled"], emoji: "🥚" },

    // NON-VEGETARIAN
    { id: "33", name: "Chicken Breast (Skinless)", category: "Non-Vegetarian", proteinPer100g: 31, servingSize: "150g", proteinPerServing: 46.5, costPer10g: 9, region: "Pan-India", bioavailability: "High", dishes: ["Chicken Tikka", "Grilled Chicken", "Curry"], emoji: "🍗" },
    { id: "34", name: "Chicken Thigh/Leg", category: "Non-Vegetarian", proteinPer100g: 24, servingSize: "150g", proteinPerServing: 36, costPer10g: 8, region: "Pan-India", bioavailability: "High", dishes: ["Tandoori Chicken", "Chicken Curry"], emoji: "🍗" },
    { id: "35", name: "Rohu Fish", category: "Non-Vegetarian", proteinPer100g: 16, servingSize: "150g", proteinPerServing: 24, costPer10g: 12, region: "East", bioavailability: "High", dishes: ["Machher Jhol", "Fish Fry"], emoji: "🐟" },
    { id: "36", name: "Pomfret", category: "Non-Vegetarian", proteinPer100g: 18, servingSize: "150g", proteinPerServing: 27, costPer10g: 40, region: "West", bioavailability: "High", dishes: ["Tandoori Pomfret", "Fish Curry"], emoji: "🐟" },
    { id: "37", name: "Surmai (King Fish)", category: "Non-Vegetarian", proteinPer100g: 20, servingSize: "150g", proteinPerServing: 30, costPer10g: 45, region: "South", bioavailability: "High", dishes: ["Fish Fry", "Fish Curry"], emoji: "🐟" },
    { id: "38", name: "Mutton (Lean Cut)", category: "Non-Vegetarian", proteinPer100g: 25, servingSize: "150g", proteinPerServing: 37.5, costPer10g: 35, region: "Pan-India", bioavailability: "High", dishes: ["Mutton Rogan Josh", "Keema", "Bhuna Gosht"], emoji: "🥩" },
    { id: "39", name: "Prawns", category: "Non-Vegetarian", proteinPer100g: 24, servingSize: "100g", proteinPerServing: 24, costPer10g: 30, region: "South", bioavailability: "High", dishes: ["Prawn Masala", "Prawn Fry"], emoji: "🦐" },
    { id: "40", name: "Chicken Liver", category: "Non-Vegetarian", proteinPer100g: 24, servingSize: "100g", proteinPerServing: 24, costPer10g: 6, region: "Pan-India", bioavailability: "High", dishes: ["Liver Fry", "Curry"], emoji: "🥩" },
    { id: "41", name: "Sardines (Mathi/Tarli)", category: "Non-Vegetarian", proteinPer100g: 25, servingSize: "100g", proteinPerServing: 25, costPer10g: 10, region: "South", bioavailability: "High", dishes: ["Fish Curry", "Fish Fry"], emoji: "🐟" },

    { id: "43", name: "Dried Bombil (Bombay Duck)", category: "Non-Vegetarian", proteinPer100g: 60, servingSize: "30g", proteinPerServing: 18, costPer10g: 15, region: "West", bioavailability: "High", dishes: ["Chutney", "Fry"], emoji: "🐟" },

    // SUPPLEMENTS
    { id: "44", name: "Whey Protein Concentrate (80%)", category: "Supplements", proteinPer100g: 80, servingSize: "30g (1 scoop)", proteinPerServing: 24, costPer10g: 30, region: "Pan-India", bioavailability: "High", dishes: ["Shakes", "Oats", "Smoothies"], emoji: "🥤" },
    { id: "45", name: "Whey Protein Isolate (90%)", category: "Supplements", proteinPer100g: 90, servingSize: "30g (1 scoop)", proteinPerServing: 27, costPer10g: 45, region: "Pan-India", bioavailability: "High", dishes: ["Shakes", "Post-workout"], emoji: "🥤" },
    { id: "46", name: "Plant Protein Blend (Pea/Rice)", category: "Supplements", proteinPer100g: 75, servingSize: "30g (1 scoop)", proteinPerServing: 22.5, costPer10g: 35, region: "Pan-India", bioavailability: "Medium", dishes: ["Shakes", "Smoothies", "Baking"], emoji: "🌱" },
    { id: "47", name: "Casein Protein", category: "Supplements", proteinPer100g: 75, servingSize: "30g (1 scoop)", proteinPerServing: 22.5, costPer10g: 40, region: "Pan-India", bioavailability: "High", dishes: ["Night Shake", "Pudding"], emoji: "🥛" },
    { id: "48", name: "Soy Protein Isolate", category: "Supplements", proteinPer100g: 90, servingSize: "30g (1 scoop)", proteinPerServing: 27, costPer10g: 20, region: "Pan-India", bioavailability: "High", dishes: ["Shakes", "Baking"], emoji: "🫘" },

    // ADDITIONAL VEG
    { id: "49", name: "Seitan (Wheat Gluten)", category: "Vegetarian", proteinPer100g: 75, servingSize: "50g", proteinPerServing: 37.5, costPer10g: 15, region: "Pan-India", bioavailability: "Medium", dishes: ["Mock Meat Curries", "Stir Fry"], emoji: "🥖" },
    { id: "50", name: "Green Peas (Matar)", category: "Vegetarian", proteinPer100g: 5, servingSize: "100g", proteinPerServing: 5, costPer10g: 15, region: "Pan-India", bioavailability: "Medium", dishes: ["Matar Paneer", "Pulao"], emoji: "🫛" }
];
