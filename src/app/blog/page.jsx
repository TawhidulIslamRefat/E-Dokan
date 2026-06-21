import Image from "next/image";
import Link from "next/link";

const posts = [
  {
    id: 1,
    category: "Interior Trends",
    title: "The Rise of Japandi: Where Japanese Minimalism Meets Nordic Calm",
    excerpt:
      "Japandi is more than a trend — it is a philosophy. Discover how to blend wabi-sabi imperfection with Scandinavian functionality for a serene, timeless home.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=500&fit=crop",
    author: "Sophia Laurent",
    authorImg:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop",
    date: "June 10, 2026",
    readTime: "5 min read",
    featured: true,
  },
  {
    id: 2,
    category: "Styling Tips",
    title: "How to Layer Textures for a Luxurious Living Room",
    excerpt:
      "Velvet cushions, linen throws, raw wood — learn the art of layering textures to create depth and warmth in any room without overspending.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=500&fit=crop",
    author: "Marcus Chen",
    authorImg:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    date: "May 28, 2026",
    readTime: "4 min read",
    featured: false,
  },
  {
    id: 3,
    category: "Sustainable Living",
    title: "Eco-Friendly Furniture: Style Without Compromise",
    excerpt:
      "Sustainable furniture has come a long way. We spotlight the best eco-conscious materials and brands redefining what it means to design responsibly.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=500&fit=crop",
    author: "Aisha Nwosu",
    authorImg:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    date: "May 14, 2026",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: 4,
    category: "Color Palettes",
    title: "2026's Most Coveted Interior Color Palettes",
    excerpt:
      "From warm terracottas to deep forest greens, explore the color stories dominating interior design this year and how to apply them in your own home.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&h=500&fit=crop",
    author: "Sophia Laurent",
    authorImg:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop",
    date: "April 30, 2026",
    readTime: "3 min read",
    featured: false,
  },
  {
    id: 5,
    category: "Small Spaces",
    title: "7 Smart Furniture Hacks to Make a Small Room Feel Huge",
    excerpt:
      "Limited square footage? No problem. These expert-approved furniture placement tricks and multi-functional picks will open up any tight space.",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=500&fit=crop",
    author: "Marcus Chen",
    authorImg:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop",
    date: "April 18, 2026",
    readTime: "5 min read",
    featured: false,
  },
];

const categories = [
  "All",
  "Interior Trends",
  "Styling Tips",
  "Sustainable Living",
  "Color Palettes",
  "Small Spaces",
];

const featured = posts.find((p) => p.featured);
const rest = posts.filter((p) => !p.featured);

export default function BlogPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="w-full bg-[#F7F2EE]">
        <div className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-16 text-center">
          <p className="uppercase tracking-[3px] text-[#A57B4E] text-sm font-medium mb-4">
            EliteDecor Journal
          </p>
          <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-5">
            Design Inspiration & Guides
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Expert insights, styling tips, and the latest interior trends — all
            curated by our in-house design team.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                cat === "All"
                  ? "bg-amber-700 text-white border-amber-700"
                  : "border-gray-200 text-gray-600 hover:border-amber-400 hover:text-amber-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <div className="w-full md:w-10/12 mx-auto px-4 md:px-0 pb-20">
        {/* Featured Post */}
        {featured && (
          <div className="mb-14 group cursor-pointer">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-amber-50 rounded-3xl overflow-hidden border border-amber-100 hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-72 lg:h-full min-h-[360px] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-5 left-5 bg-amber-700 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Featured
                </span>
              </div>
              <div className="p-8 lg:p-12 space-y-5">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
                  {featured.category}
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-snug">
                  {featured.title}
                </h2>
                <p className="text-gray-500 text-base leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-amber-200">
                    <Image
                      src={featured.authorImg}
                      alt={featured.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {featured.author}
                    </p>
                    <p className="text-xs text-gray-400">
                      {featured.date} · {featured.readTime}
                    </p>
                  </div>
                </div>
                <Link
                  href="#"
                  className="inline-block border border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white px-6 py-2.5 rounded-sm text-sm tracking-wider font-medium transition-all duration-300"
                >
                  READ ARTICLE →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Post Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {rest.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-amber-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1 space-y-3">
                <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-amber-700 transition-colors duration-200">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-amber-100">
                    <Image
                      src={post.authorImg}
                      alt={post.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">
                      {post.author}
                    </p>
                    <p className="text-[10px] text-gray-400">
                      {post.date} · {post.readTime}
                    </p>
                  </div>
                </div>
                <Link
                  href="#"
                  className="text-amber-700 text-sm font-semibold hover:underline pt-1"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
