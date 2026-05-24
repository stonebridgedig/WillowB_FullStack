import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Willow B Farm",
  description: "Shop fresh produce and farm products from Willow B Farm.",
};

const products = [
  {
    name: "Seasonal Veg Box",
    price: "$28",
    description:
      "A curated mix of 8–10 seasonal vegetables, freshly harvested each week.",
    emoji: "🥦",
    category: "Boxes",
  },
  {
    name: "Fresh Herb Bundle",
    price: "$8",
    description: "Hand-picked herbs: basil, rosemary, thyme, and chives.",
    emoji: "🌿",
    category: "Herbs",
  },
  {
    name: "Farm Eggs (dozen)",
    price: "$6",
    description: "Free-range eggs from our happy hens, collected daily.",
    emoji: "🥚",
    category: "Dairy & Eggs",
  },
  {
    name: "Heritage Tomatoes (1 kg)",
    price: "$5",
    description: "Heirloom tomato varieties grown for maximum flavour.",
    emoji: "🍅",
    category: "Vegetables",
  },
  {
    name: "Salad Leaf Mix",
    price: "$4",
    description: "A blend of crispy lettuce, rocket, and spinach.",
    emoji: "🥗",
    category: "Vegetables",
  },
  {
    name: "Root Vegetable Box",
    price: "$20",
    description: "Carrots, parsnips, beetroot, and celeriac.",
    emoji: "🥕",
    category: "Boxes",
  },
  {
    name: "Fresh Garlic Bulbs (3)",
    price: "$4",
    description: "Cured hardneck garlic with rich, complex flavour.",
    emoji: "🧄",
    category: "Vegetables",
  },
  {
    name: "Seasonal Fruit Bag",
    price: "$12",
    description: "A seasonal mix of whatever fruits are at their peak.",
    emoji: "🍓",
    category: "Fruit",
  },
  {
    name: "Wildflower Honey (jar)",
    price: "$10",
    description: "Raw honey from our on-site beehives.",
    emoji: "🍯",
    category: "Pantry",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-green-900 text-white py-16 px-4 text-center">
        <p className="text-green-300 text-sm font-semibold uppercase tracking-widest mb-2">
          Direct from the farm
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">Our Products</h1>
        <p className="mt-4 text-green-200 max-w-xl mx-auto">
          Fresh, seasonal, and lovingly grown. Available for collection or local
          delivery.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.name}
              className="group rounded-2xl bg-white border border-gray-100 p-6 hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-3xl mb-4">
                {product.emoji}
              </div>
              <span className="text-xs font-medium text-green-700 uppercase tracking-wide">
                {product.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-gray-900">
                {product.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500 leading-relaxed flex-1">
                {product.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-2xl font-bold text-green-700">
                  {product.price}
                </span>
                <button className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold rounded-full transition-colors">
                  Add to order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
