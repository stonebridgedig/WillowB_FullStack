import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipes | Willow B Farm",
  description:
    "Simple, seasonal recipes using fresh produce from Willow B Farm.",
};

const recipes = [
  {
    title: "Spring Pea & Mint Soup",
    time: "20 mins",
    difficulty: "Easy",
    serves: 4,
    emoji: "🍵",
    tags: ["Vegetarian", "Spring"],
    description:
      "A vibrant, silky soup that celebrates the sweetness of fresh peas with a hint of fresh mint.",
  },
  {
    title: "Roasted Root Vegetable Tray",
    time: "45 mins",
    difficulty: "Easy",
    serves: 4,
    emoji: "🥕",
    tags: ["Vegan", "Autumn"],
    description:
      "Caramelised carrots, parsnips, and beetroot tossed in honey and thyme — a crowd-pleasing side dish.",
  },
  {
    title: "Herb Butter Roast Chicken",
    time: "90 mins",
    difficulty: "Medium",
    serves: 6,
    emoji: "🍗",
    tags: ["Gluten-free"],
    description:
      "A classic roast elevated with compound herb butter made from fresh rosemary and tarragon from the farm.",
  },
  {
    title: "Heirloom Tomato Bruschetta",
    time: "15 mins",
    difficulty: "Easy",
    serves: 4,
    emoji: "🍅",
    tags: ["Vegetarian", "Summer"],
    description:
      "Sweet heritage tomatoes, basil, and a drizzle of olive oil on toasted sourdough.",
  },
  {
    title: "Willow B Farmhouse Frittata",
    time: "30 mins",
    difficulty: "Easy",
    serves: 4,
    emoji: "🍳",
    tags: ["Vegetarian", "Gluten-free"],
    description:
      "A hearty frittata packed with seasonal vegetables and fresh eggs from our free-range flock.",
  },
  {
    title: "Garlic & Herb Flatbread",
    time: "40 mins",
    difficulty: "Medium",
    serves: 4,
    emoji: "🫓",
    tags: ["Vegetarian"],
    description:
      "Soft, pillowy flatbreads topped with roasted garlic, rosemary oil, and flaky sea salt.",
  },
];

const difficultyColor: Record<string, string> = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-amber-100 text-amber-700",
  Hard: "bg-red-100 text-red-700",
};

export default function RecipesPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-green-900 text-white py-16 px-4 text-center">
        <p className="text-green-300 text-sm font-semibold uppercase tracking-widest mb-2">
          From our kitchen
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">Recipes</h1>
        <p className="mt-4 text-green-200 max-w-xl mx-auto">
          Simple, seasonal recipes that make the most of fresh farm produce.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <div
              key={recipe.title}
              className="group rounded-2xl bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 text-center text-5xl">
                {recipe.emoji}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap gap-1 mb-3">
                  {recipe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-stone-100 text-stone-600 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                  {recipe.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed flex-1">
                  {recipe.description}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-gray-500 font-medium border-t border-gray-100 pt-4">
                  <span>⏱ {recipe.time}</span>
                  <span>👥 Serves {recipe.serves}</span>
                  <span
                    className={`ml-auto px-2 py-0.5 rounded-full text-xs font-semibold ${
                      difficultyColor[recipe.difficulty]
                    }`}
                  >
                    {recipe.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
