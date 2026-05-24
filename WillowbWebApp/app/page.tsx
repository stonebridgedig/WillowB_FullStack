import Link from "next/link";

const featuredNews = [
  {
    title: "Spring Planting Season Begins",
    date: "May 1, 2026",
    excerpt:
      "We've started sowing this season's crops with heirloom varieties carefully selected for flavour and resilience.",
  },
  {
    title: "CSA Box Subscriptions Now Open",
    date: "April 20, 2026",
    excerpt:
      "Sign up for weekly deliveries of fresh seasonal produce packed straight from our fields.",
  },
  {
    title: "Farm to Table Dinner Event",
    date: "April 10, 2026",
    excerpt:
      "Join us for an unforgettable outdoor dining experience with a menu crafted entirely from ingredients grown right here.",
  },
];

const featuredProducts = [
  {
    name: "Seasonal Veg Box",
    price: "$28",
    description: "A curated mix of 8–10 seasonal vegetables, freshly harvested each week.",
    emoji: "🥦",
  },
  {
    name: "Fresh Herb Bundle",
    price: "$8",
    description: "Hand-picked basil, rosemary, thyme, and chives.",
    emoji: "🌿",
  },
  {
    name: "Farm Eggs (dozen)",
    price: "$6",
    description: "Free-range eggs from our happy hens, collected daily.",
    emoji: "🥚",
  },
];

const featuredRecipes = [
  { title: "Spring Pea & Mint Soup", time: "20 mins", difficulty: "Easy", emoji: "🍵" },
  { title: "Roasted Root Vegetable Tray", time: "45 mins", difficulty: "Easy", emoji: "🥕" },
  { title: "Herb Butter Roast Chicken", time: "90 mins", difficulty: "Medium", emoji: "🍗" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white py-28 px-4 text-center overflow-hidden">
        <div className="relative mx-auto max-w-3xl">
          <span className="inline-block text-5xl mb-4">🌿</span>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4">
            Willow B Farm
          </h1>
          <p className="text-lg sm:text-xl text-green-100 max-w-xl mx-auto mb-8 leading-relaxed">
            Grown with care. Harvested with love. Fresh produce, seasonal
            recipes, and farm news — straight from our fields to your table.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/products"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-full transition-colors shadow-lg"
            >
              Shop Products
            </Link>
            <Link
              href="/news"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/30 transition-colors"
            >
              Farm News
            </Link>
          </div>
        </div>
      </section>

      {/* About strip */}
      <section className="bg-amber-50 border-y border-amber-100 py-10 px-4 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="text-amber-900 text-lg leading-relaxed">
            Nestled in the countryside,{" "}
            <strong>Willow B Farm</strong> has been nurturing the land for over
            20 years. We believe in sustainable farming, seasonal eating, and
            sharing the joy of real food with our community.
          </p>
        </div>
      </section>

      {/* News section */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-green-700 font-semibold uppercase tracking-widest text-xs mb-1">
                Latest
              </p>
              <h2 className="text-3xl font-bold text-gray-900">Farm News</h2>
            </div>
            <Link
              href="/news"
              className="text-green-700 hover:text-green-900 font-medium text-sm transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredNews.map((item) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-gray-100 bg-stone-50 p-6 hover:shadow-md transition-shadow"
              >
                <time className="text-xs text-gray-400 font-medium">
                  {item.date}
                </time>
                <h3 className="mt-2 text-lg font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {item.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products section */}
      <section className="py-16 px-4 bg-stone-50">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-green-700 font-semibold uppercase tracking-widest text-xs mb-1">
                Direct from the farm
              </p>
              <h2 className="text-3xl font-bold text-gray-900">Our Products</h2>
            </div>
            <Link
              href="/products"
              className="text-green-700 hover:text-green-900 font-medium text-sm transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <div
                key={product.name}
                className="rounded-2xl bg-white border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-2xl mb-4">
                  {product.emoji}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{product.description}</p>
                <p className="mt-3 text-xl font-bold text-green-700">
                  {product.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipes section */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-green-700 font-semibold uppercase tracking-widest text-xs mb-1">
                From our kitchen
              </p>
              <h2 className="text-3xl font-bold text-gray-900">Recipes</h2>
            </div>
            <Link
              href="/recipes"
              className="text-green-700 hover:text-green-900 font-medium text-sm transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRecipes.map((recipe) => (
              <div
                key={recipe.title}
                className="group rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{recipe.emoji}</div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700 transition-colors">
                  {recipe.title}
                </h3>
                <div className="mt-3 flex gap-3 text-xs text-gray-500 font-medium">
                  <span>⏱ {recipe.time}</span>
                  <span>· {recipe.difficulty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

