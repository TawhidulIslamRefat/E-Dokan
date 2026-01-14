import Image from "next/image";
import Link from "next/link";

const featuredItems = [
  {
    id: 1,
    title: "Minimalist Seating",
    tag: "Modern",
    image: "https://qx-plank.myshopify.com/cdn/shop/files/c3.gif?v=1739091263&width=360",
  },
  {
    id: 2,
    title: "Artistic Comfort",
    tag: "Premium",
    image: "https://qx-plank.myshopify.com/cdn/shop/files/c2.gif?v=1739091263&width=360",
  },
  {
    id: 3,
    title: "Elegant Lounge",
    tag: "Luxury",
    image: "https://qx-plank.myshopify.com/cdn/shop/files/c4.gif?v=1739091263&width=360",
  },
  {
    id: 4,
    title: "Classic Accents",
    tag: "Timeless",
    image: "https://qx-plank.myshopify.com/cdn/shop/files/c5.gif?v=1739091263&width=360",
  }
];

const Featured = () => {
  return (
    <div className="py-10 md:py-16 w-full lg:w-10/12 mx-auto px-6 lg:px-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="max-w-xl mx-auto">
          <div className="text-center text-sm tracking-[4px] text-yellow-600 font-medium">
            Curated For You
          </div>
          <h2 className="text-gray-900 font-bold text-3xl md:text-4xl  leading-tight">
            <span className="text-gray-900 font-bold">Featured Collections</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {featuredItems.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] bg-gray-100 shadow-xl shadow-amber-900/5 transition-all duration-500 group-hover:shadow-amber-900/15 group-hover:-translate-y-3">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-6 left-6">
                <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm text-amber-800 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                  {item.tag}
                </span>
              </div>
            </div>
            <div className="mt-8 space-y-3 px-2">
              <h4 className="text-2xl font-bold text-gray-800 group-hover:text-amber-700 transition-colors duration-300">
                {item.title}
              </h4>
              <div className="flex items-center gap-2 text-[11px] font-black text-amber-600 uppercase tracking-[2px] opacity-70 group-hover:opacity-100 transition-all duration-300">
                Explore Collection
                <div className="h-[1px] w-8 bg-amber-600 group-hover:w-12 transition-all duration-300" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;
