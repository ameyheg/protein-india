export type Myth = {
    id: number;
    statement: string;
    verdict: "Myth" | "Fact" | "Partial Truth";
    explanation: string;
};

export const myths: Myth[] = [
    {
        id: 1,
        statement: "Vegetarians can't build muscle or get enough protein.",
        verdict: "Myth",
        explanation: "Vegetarians can easily meet their protein needs through paneer, tofu, soya chunks, lentils, and dairy. Combining different plant proteins (like rice and beans) ensures a complete amino acid profile."
    },
    {
        id: 2,
        statement: "A regular Dal-Chawal (Lentils & Rice) meal provides all the protein you need.",
        verdict: "Partial Truth",
        explanation: "While combining dal and rice creates a 'complete protein' (complementary amino acids), the total QUANTITY of protein in a typical Indian serving (mostly rice, watery dal) is far too low. You need a thicker dal and larger portion to hit meaningful numbers."
    },
    {
        id: 3,
        statement: "Eating too much protein damages your kidneys.",
        verdict: "Myth",
        explanation: "For individuals with healthy kidneys, high protein diets are perfectly safe. Kidneys are designed to filter waste. Only those with pre-existing chronic kidney disease (CKD) need to restrict protein."
    },
    {
        id: 4,
        statement: "Whey Protein powder is basically steroids and is unnatural.",
        verdict: "Myth",
        explanation: "Whey protein is derived from cow's milk. It's the liquid byproduct of the cheese-making process (like paneer water), just concentrated and dried. It is simply food, not a drug or steroid."
    },
    {
        id: 5,
        statement: "Only bodybuilders and gym-goers need to worry about protein.",
        verdict: "Myth",
        explanation: "Everyone needs adequate protein! It's essential for immune function, hair/skin/nail health, hormone production, and preventing muscle loss (sarcopenia) as you age."
    },
    {
        id: 6,
        statement: "Eating soya chunks (Nutrela) will increase estrogen and cause 'man boobs'.",
        verdict: "Myth",
        explanation: "Soya contains phytoestrogens (plant estrogens), which act differently than human estrogen. Extensive research shows that 1-2 servings of soy a day have no feminizing effects on men."
    },
    {
        id: 7,
        statement: "Indians are naturally adapted to low-protein diets through genetics.",
        verdict: "Myth",
        explanation: "Genetics do not negate basic human biology. The high rates of sarcopenia (muscle wasting), stunted growth, and fatigue in India are direct results of this generational protein deficiency."
    },
    {
        id: 8,
        statement: "Eating protein automatically makes you look 'bulky' (especially women).",
        verdict: "Myth",
        explanation: "Getting 'bulky' requires a massive caloric surplus and intense, heavy weightlifting over years, along with high testosterone levels. For most people, protein actually aids in leaning out and toning."
    },
    {
        id: 9,
        statement: "Milk is the best and only protein source you need.",
        verdict: "Partial Truth",
        explanation: "Milk is a great source of high-quality protein, but it is also high in fats and carbs. Relying solely on milk for 60g+ of protein would mean drinking around 2 liters daily, loading up on calories."
    },
    {
        id: 10,
        statement: "Paneer is a 'lean' source of protein.",
        verdict: "Myth",
        explanation: "Standard paneer is actually higher in fat than protein. While it's a good protein source for vegetarians, it should be accounted for as a high-fat food. Low-fat paneer is a better lean option."
    },
    {
        id: 11,
        statement: "Plant proteins are completely 'useless' because they are incomplete.",
        verdict: "Myth",
        explanation: "Your body pools amino acids throughout the day. So long as you eat a varied diet (e.g., lentils, grains, nuts), your body will combine them to form complete proteins."
    },
    {
        id: 12,
        statement: "Older people don't need much protein since they are less active.",
        verdict: "Myth",
        explanation: "Elderly people actually need MORE protein to fight age-related muscle loss (sarcopenia) and prevent frailty, falls, and bone fractures."
    },
    {
        id: 13,
        statement: "Boiling chicken removes its protein.",
        verdict: "Myth",
        explanation: "Cooking (boiling, grilling, roasting) denatures the protein structure, making it EASIER for your body to digest. The total protein content remains intact."
    },
    {
        id: 14,
        statement: "You must consume your protein shake exactly 30 minutes after working out window.",
        verdict: "Myth",
        explanation: "The 'anabolic window' is actually much wider than 30 minutes. What matters most is your total daily protein intake, not minute-by-minute timing."
    },
    {
        id: 15,
        statement: "Eggs increase bad cholesterol and cause heart attacks.",
        verdict: "Myth",
        explanation: "Dietary cholesterol (from eggs) has a minimal impact on blood cholesterol for most people. Saturated and trans fats are the real culprits for heart disease."
    },
    {
        id: 16,
        statement: "Protein powders cause severe acne and hair loss.",
        verdict: "Partial Truth",
        explanation: "Whey concentrate contains dairy, which can trigger acne in lactose-sensitive individuals. However, it does not cause hair loss; in fact, protein deficiency is a leading cause of hair fall."
    },
    {
        id: 17,
        statement: "Plant-based supplements like Pea Protein are poorly absorbed.",
        verdict: "Myth",
        explanation: "Modern pea and brown rice protein blends have an excellent amino acid profile and high digestibility, making them nearly on par with whey for muscle building."
    },
    {
        id: 18,
        statement: "Sprouting moong dal dramatically increases its protein content.",
        verdict: "Myth",
        explanation: "Sprouting increases the bioavailability (absorption) and vitamin content of dal, but the total protein macro remains largely the same. It is healthier, but not a magical protein multiplier."
    },
    {
        id: 19,
        statement: "Ghee is a good source of protein.",
        verdict: "Myth",
        explanation: "Ghee is 100% clarified butter fat. It contains precisely 0 grams of protein. It is a healthy fat source, but it will not contribute to your protein goals."
    },
    {
        id: 20,
        statement: "Your body can only digest 30g of protein in one sitting.",
        verdict: "Myth",
        explanation: "Your body will digest and absorb almost all the protein you eat; it just slows down the digestion process. However, for optimal muscle synthesis, spreading intake across 3-4 meals is slightly better."
    }
];
