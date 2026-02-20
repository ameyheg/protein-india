export type Meal = {
    name: string;
    items: string[];
    protein: number;
};

export type DayPlan = {
    day: number;
    breakfast: Meal;
    lunch: Meal;
    snack: Meal;
    dinner: Meal;
    totalProtein: number;
    totalCalories: number;
};

export type MealPlan = {
    id: string;
    title: string;
    description: string;
    targetProtein: string;
    costPerDay: string;
    days: DayPlan[];
};

export const mealPlans: MealPlan[] = [
    {
        id: "vegetarian-standard",
        title: "Vegetarian Daily Planner",
        description: "A balanced lacto-vegetarian plan focusing on paneer, lentils, and dairy.",
        targetProtein: "65g - 75g",
        costPerDay: "₹120 - ₹150",
        days: [
            {
                day: 1,
                totalProtein: 68,
                totalCalories: 1800,
                breakfast: { name: "Besan Chilla", items: ["2 Besan Chillas", "Mint Chutney", "1 Glass Milk"], protein: 18 },
                lunch: { name: "Rajma Chawal", items: ["1 Bowl Rajma", "1 Cup Rice", "Cucumber Salad", "1/2 Cup Curd"], protein: 16 },
                snack: { name: "Evening Snack", items: ["Handful of Roasted Chana", "Tea without Sugar"], protein: 8 },
                dinner: { name: "Paneer Bhurji", items: ["100g Paneer Bhurji", "2 Multigrain Rotis"], protein: 26 }
            },
            {
                day: 2,
                totalProtein: 72,
                totalCalories: 1850,
                breakfast: { name: "Paneer Paratha", items: ["1 Paneer Paratha (less oil)", "1/2 cup Curd"], protein: 20 },
                lunch: { name: "Dal Tadka", items: ["1 Bowl Toor Dal", "Mixed Veg Sabzi", "2 Rotis"], protein: 18 },
                snack: { name: "Evening Snack", items: ["1 Glass Buttermilk", "Handful of Peanuts"], protein: 10 },
                dinner: { name: "Soya Chunks Curry", items: ["50g Soya Chunks Curry", "1 Cup Brown Rice"], protein: 24 }
            },
            {
                day: 3,
                totalProtein: 70,
                totalCalories: 1800,
                breakfast: { name: "Moong Dal Chilla", items: ["2 Moong Dal Chillas (stuffed with 50g paneer)"], protein: 22 },
                lunch: { name: "Chole", items: ["1 Bowl Kabuli Chana", "1 Cup Quinoa or Rice", "Salad"], protein: 16 },
                snack: { name: "Evening Snack", items: ["Sprouts Salad (Moong & Matki)"], protein: 12 },
                dinner: { name: "Light Dal", items: ["1 Bowl Masoor Dal", "2 Rotis", "Bhindi Sabzi"], protein: 20 }
            },
            // Repeating patterns for Day 4-7 for brevity
            { day: 4, totalProtein: 68, totalCalories: 1800, breakfast: { name: "Besan Chilla", items: ["2 Besan Chillas", "Mint Chutney", "1 Glass Milk"], protein: 18 }, lunch: { name: "Rajma Chawal", items: ["1 Bowl Rajma", "1 Cup Rice", "Cucumber Salad", "1/2 Cup Curd"], protein: 16 }, snack: { name: "Evening Snack", items: ["Handful of Roasted Chana", "Tea without Sugar"], protein: 8 }, dinner: { name: "Paneer Bhurji", items: ["100g Paneer Bhurji", "2 Multigrain Rotis"], protein: 26 } },
            { day: 5, totalProtein: 72, totalCalories: 1850, breakfast: { name: "Paneer Paratha", items: ["1 Paneer Paratha (less oil)", "1/2 cup Curd"], protein: 20 }, lunch: { name: "Dal Tadka", items: ["1 Bowl Toor Dal", "Mixed Veg Sabzi", "2 Rotis"], protein: 18 }, snack: { name: "Evening Snack", items: ["1 Glass Buttermilk", "Handful of Peanuts"], protein: 10 }, dinner: { name: "Soya Chunks Curry", items: ["50g Soya Chunks Curry", "1 Cup Brown Rice"], protein: 24 } },
            { day: 6, totalProtein: 70, totalCalories: 1800, breakfast: { name: "Moong Dal Chilla", items: ["2 Moong Dal Chillas (stuffed with 50g paneer)"], protein: 22 }, lunch: { name: "Chole", items: ["1 Bowl Kabuli Chana", "1 Cup Quinoa or Rice", "Salad"], protein: 16 }, snack: { name: "Evening Snack", items: ["Sprouts Salad (Moong & Matki)"], protein: 12 }, dinner: { name: "Light Dal", items: ["1 Bowl Masoor Dal", "2 Rotis", "Bhindi Sabzi"], protein: 20 } },
            { day: 7, totalProtein: 80, totalCalories: 1900, breakfast: { name: "Oats with Whey", items: ["50g Oats", "1 Scoop Whey Protein", "Almonds"], protein: 32 }, lunch: { name: "Rajma Chawal", items: ["1 Bowl Rajma", "1 Cup Rice", "Cucumber Salad", "1/2 Cup Curd"], protein: 16 }, snack: { name: "Evening Snack", items: ["Roasted Makhana", "Milk"], protein: 10 }, dinner: { name: "Tofu Stir Fry", items: ["100g Tofu", "Veggies", "1 Roti"], protein: 22 } },
        ]
    },
    {
        id: "budget-friendly",
        title: "Ultra Budget Friendly",
        description: "Designed for students and those on strict budgets using cheapest protein sources.",
        targetProtein: "60g - 70g",
        costPerDay: "Under ₹60",
        days: [
            {
                day: 1, totalProtein: 62, totalCalories: 1900,
                breakfast: { name: "Sattu Drink", items: ["2 Glasses Sattu Sharbat (100g sattu)"], protein: 20 },
                lunch: { name: "Dal & Rice", items: ["1.5 Bowl Thick Yellow Dal", "Rice"], protein: 15 },
                snack: { name: "Peanuts", items: ["50g Roasted Peanuts"], protein: 13 },
                dinner: { name: "Soya Pulao", items: ["Soya Chunks (30g) Pulao"], protein: 14 }
            },
            {
                day: 2, totalProtein: 65, totalCalories: 1850,
                breakfast: { name: "Egg Bhurji", items: ["3 Whole Eggs Bhurji", "2 Pav/Roti"], protein: 18 },
                lunch: { name: "Chana Masala", items: ["1 Bowl Kala Chana", "2 Rotis"], protein: 16 },
                snack: { name: "Sattu Drink", items: ["1 Glass Sattu (50g)"], protein: 10 },
                dinner: { name: "Khichdi", items: ["Moong Dal Khichdi (high dal ratio)", "Papad"], protein: 21 }
            },
            // Repeating Pattern
            {
                day: 3, totalProtein: 62, totalCalories: 1900,
                breakfast: { name: "Sattu Drink", items: ["2 Glasses Sattu Sharbat (100g sattu)"], protein: 20 },
                lunch: { name: "Dal & Rice", items: ["1.5 Bowl Thick Yellow Dal", "Rice"], protein: 15 },
                snack: { name: "Peanuts", items: ["50g Roasted Peanuts"], protein: 13 },
                dinner: { name: "Soya Pulao", items: ["Soya Chunks (30g) Pulao"], protein: 14 }
            },
            {
                day: 4, totalProtein: 65, totalCalories: 1850,
                breakfast: { name: "Egg Bhurji", items: ["3 Whole Eggs Bhurji", "2 Pav/Roti"], protein: 18 },
                lunch: { name: "Chana Masala", items: ["1 Bowl Kala Chana", "2 Rotis"], protein: 16 },
                snack: { name: "Sattu Drink", items: ["1 Glass Sattu (50g)"], protein: 10 },
                dinner: { name: "Khichdi", items: ["Moong Dal Khichdi (high dal ratio)", "Papad"], protein: 21 }
            },
            {
                day: 5, totalProtein: 62, totalCalories: 1900,
                breakfast: { name: "Sattu Drink", items: ["2 Glasses Sattu Sharbat (100g sattu)"], protein: 20 },
                lunch: { name: "Dal & Rice", items: ["1.5 Bowl Thick Yellow Dal", "Rice"], protein: 15 },
                snack: { name: "Peanuts", items: ["50g Roasted Peanuts"], protein: 13 },
                dinner: { name: "Soya Pulao", items: ["Soya Chunks (30g) Pulao"], protein: 14 }
            },
            {
                day: 6, totalProtein: 65, totalCalories: 1850,
                breakfast: { name: "Egg Bhurji", items: ["3 Whole Eggs Bhurji", "2 Pav/Roti"], protein: 18 },
                lunch: { name: "Chana Masala", items: ["1 Bowl Kala Chana", "2 Rotis"], protein: 16 },
                snack: { name: "Sattu Drink", items: ["1 Glass Sattu (50g)"], protein: 10 },
                dinner: { name: "Khichdi", items: ["Moong Dal Khichdi (high dal ratio)", "Papad"], protein: 21 }
            },
            {
                day: 7, totalProtein: 62, totalCalories: 1900,
                breakfast: { name: "Sattu Drink", items: ["2 Glasses Sattu Sharbat (100g sattu)"], protein: 20 },
                lunch: { name: "Dal & Rice", items: ["1.5 Bowl Thick Yellow Dal", "Rice"], protein: 15 },
                snack: { name: "Peanuts", items: ["50g Roasted Peanuts"], protein: 13 },
                dinner: { name: "Soya Pulao", items: ["Soya Chunks (30g) Pulao"], protein: 14 }
            },
        ]
    },
    {
        id: "non-veg-muscle",
        title: "Non-Veg Muscle Building",
        description: "High protein meal plan designed for athletes and gym-goers using lean meats.",
        targetProtein: "120g - 140g",
        costPerDay: "₹200 - ₹300",
        days: [
            {
                day: 1, totalProtein: 135, totalCalories: 2400,
                breakfast: { name: "Oats & Eggs", items: ["4 Egg Whites, 1 Whole Egg", "Bowl of Oats"], protein: 25 },
                lunch: { name: "Chicken Curry", items: ["150g Chicken Breast Curry", "2 Rotis", "Salad"], protein: 45 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "1 Banana"], protein: 25 },
                dinner: { name: "Fish Fry", items: ["150g Grilled Fish (Rohu/Surmai)", "1 Cup Rice"], protein: 40 }
            },
            {
                day: 2, totalProtein: 130, totalCalories: 2350,
                breakfast: { name: "Paneer Sandwich", items: ["100g Paneer in sandwich", "Glass of Milk"], protein: 28 },
                lunch: { name: "Egg Curry", items: ["3 Boiled Eggs in Curry", "2 Rotis"], protein: 21 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "Handful of almonds"], protein: 30 },
                dinner: { name: "Chicken Tikka", items: ["200g Chicken Tikka", "Mint Chutney", "Salad"], protein: 51 }
            },
            // Repeating Pattern
            {
                day: 3, totalProtein: 135, totalCalories: 2400,
                breakfast: { name: "Oats & Eggs", items: ["4 Egg Whites, 1 Whole Egg", "Bowl of Oats"], protein: 25 },
                lunch: { name: "Chicken Curry", items: ["150g Chicken Breast Curry", "2 Rotis", "Salad"], protein: 45 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "1 Banana"], protein: 25 },
                dinner: { name: "Fish Fry", items: ["150g Grilled Fish (Rohu/Surmai)", "1 Cup Rice"], protein: 40 }
            },
            {
                day: 4, totalProtein: 130, totalCalories: 2350,
                breakfast: { name: "Paneer Sandwich", items: ["100g Paneer in sandwich", "Glass of Milk"], protein: 28 },
                lunch: { name: "Egg Curry", items: ["3 Boiled Eggs in Curry", "2 Rotis"], protein: 21 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "Handful of almonds"], protein: 30 },
                dinner: { name: "Chicken Tikka", items: ["200g Chicken Tikka", "Mint Chutney", "Salad"], protein: 51 }
            },
            {
                day: 5, totalProtein: 135, totalCalories: 2400,
                breakfast: { name: "Oats & Eggs", items: ["4 Egg Whites, 1 Whole Egg", "Bowl of Oats"], protein: 25 },
                lunch: { name: "Chicken Curry", items: ["150g Chicken Breast Curry", "2 Rotis", "Salad"], protein: 45 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "1 Banana"], protein: 25 },
                dinner: { name: "Fish Fry", items: ["150g Grilled Fish (Rohu/Surmai)", "1 Cup Rice"], protein: 40 }
            },
            {
                day: 6, totalProtein: 130, totalCalories: 2350,
                breakfast: { name: "Paneer Sandwich", items: ["100g Paneer in sandwich", "Glass of Milk"], protein: 28 },
                lunch: { name: "Egg Curry", items: ["3 Boiled Eggs in Curry", "2 Rotis"], protein: 21 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "Handful of almonds"], protein: 30 },
                dinner: { name: "Chicken Tikka", items: ["200g Chicken Tikka", "Mint Chutney", "Salad"], protein: 51 }
            },
            {
                day: 7, totalProtein: 135, totalCalories: 2400,
                breakfast: { name: "Oats & Eggs", items: ["4 Egg Whites, 1 Whole Egg", "Bowl of Oats"], protein: 25 },
                lunch: { name: "Chicken Curry", items: ["150g Chicken Breast Curry", "2 Rotis", "Salad"], protein: 45 },
                snack: { name: "Post-Workout", items: ["1 Scoop Whey", "1 Banana"], protein: 25 },
                dinner: { name: "Fish Fry", items: ["150g Grilled Fish (Rohu/Surmai)", "1 Cup Rice"], protein: 40 }
            },
        ]
    }
];
