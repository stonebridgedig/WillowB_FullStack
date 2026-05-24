import { Metadata } from "next";

export const metadata: Metadata = {
  title: "News | Willow B Farm",
  description: "Latest news and updates from Willow B Farm.",
};

const newsItems = [
  {
    title: "Spring Planting Season Begins",
    date: "May 1, 2026",
    category: "Farm Update",
    excerpt:
      "We've started sowing this season's crops with heirloom varieties carefully selected for flavour and resilience. The soil is rich and ready after a wet winter and we're expecting a bumper harvest.",
  },
  {
    title: "CSA Box Subscriptions Now Open",
    date: "April 20, 2026",
    category: "Community",
    excerpt:
      "Our Community Supported Agriculture boxes are back for another season. Sign up for weekly deliveries packed with fresh seasonal produce and support local farming directly.",
  },
  {
    title: "Farm to Table Dinner Event",
    date: "April 10, 2026",
    category: "Events",
    excerpt:
      "Join us for an unforgettable outdoor dining experience under the stars. The menu is crafted entirely from ingredients grown right here at Willow B Farm.",
  },
  {
    title: "New Composting Programme Launched",
    date: "March 25, 2026",
    category: "Sustainability",
    excerpt:
      "We are proud to announce the launch of our expanded composting programme, turning kitchen and field waste into rich soil amendments for next season.",
  },
  {
    title: "Introducing Our Online Store",
    date: "March 10, 2026",
    category: "Announcements",
    excerpt:
      "You can now order fresh produce boxes, herb bundles, and eggs directly from our website with local delivery available to surrounding areas.",
  },
  {
    title: "Winter Harvest Wrap-up",
    date: "February 1, 2026",
    category: "Farm Update",
    excerpt:
      "Despite the cold, our winter crops performed beautifully. Root vegetables, kale, and Brussels sprouts were the highlights of the season.",
  },
];

const categoryColors: Record<string, string> = {
  "Farm Update": "bg-green-100 text-green-800",
  Community: "bg-blue-100 text-blue-800",
  Events: "bg-amber-100 text-amber-800",
  Sustainability: "bg-emerald-100 text-emerald-800",
  Announcements: "bg-purple-100 text-purple-800",
};

export default function NewsPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-green-900 text-white py-16 px-4 text-center">
        <p className="text-green-300 text-sm font-semibold uppercase tracking-widest mb-2">
          Stay informed
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold">Farm News</h1>
        <p className="mt-4 text-green-200 max-w-xl mx-auto">
          Updates, events, and stories from Willow B Farm.
        </p>
      </div>

      {/* News grid */}
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="group rounded-2xl bg-white border border-gray-100 p-6 hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    categoryColors[item.category] ?? "bg-gray-100 text-gray-700"
                  }`}
                >
                  {item.category}
                </span>
                <time className="text-xs text-gray-400">{item.date}</time>
              </div>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed flex-1">
                {item.excerpt}
              </p>
              <button className="mt-4 text-sm font-medium text-green-700 hover:text-green-900 transition-colors text-left">
                Read more →
              </button>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
