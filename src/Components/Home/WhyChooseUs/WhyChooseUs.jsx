import { Truck, Shield, HeadphonesIcon, Award, Leaf, CreditCard } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary delivery on all orders over $500 nationwide.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "Industry-standard encryption for safe & secure transactions.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Handpicked materials and craftsmanship you can trust.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Dedicated customer service team ready to assist anytime.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Sustainable sourcing with minimal environmental impact.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    description: "Multiple payment options including buy now, pay later.",
    color: "bg-pink-50 text-pink-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="w-full md:w-10/12 mx-auto px-4 md:px-0">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[3px] text-amber-600 font-bold uppercase mb-3">
            Why Choose EliteDecor
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
            Experience Excellence
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We go beyond furniture — we deliver exceptional service, quality, and sustainability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-amber-200 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={26} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
