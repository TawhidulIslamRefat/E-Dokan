import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Living Room",
    count: "120+ Items",
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&h=600&fit=crop",
    bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
  },
  {
    title: "Bedroom",
    count: "85+ Items",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop",
    bgColor: "bg-gradient-to-br from-purple-50 to-purple-100",
  },
  {
    title: "Dining",
    count: "65+ Items",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop",
    bgColor: "bg-gradient-to-br from-amber-50 to-amber-100",
  },
  {
    title: "Office",
    count: "50+ Items",
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600&h=600&fit=crop",
    bgColor: "bg-gradient-to-br from-green-50 to-green-100",
  },
];

export default function CategoryShowcase() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="w-full md:w-10/12 mx-auto px-4 md:px-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <p className="text-sm tracking-[3px] text-amber-600 font-bold uppercase mb-3">
              Shop by Room
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900">
              Browse Categories
            </h2>
          </div>
          <Link
            href="/products"
            className="text-amber-700 hover:text-amber-800 font-bold flex items-center gap-2 group"
          >
            View All Products
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              href="/products"
              className="group relative overflow-hidden rounded-3xl h-72 shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="absolute inset-0">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              </div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="mb-2">
                  <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                    {category.count}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white mb-1">
                  {category.title}
                </h3>
                <div className="text-white/80 text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Explore Collection
                  <span className="text-lg">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
