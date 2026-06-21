import Image from "next/image";
import Link from "next/link";
import { Award, Users, Leaf, Heart } from "lucide-react";

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "4,800+", label: "Happy Clients" },
  { value: "320+", label: "Premium Products" },
  { value: "28", label: "Design Awards" },
];

const values = [
  {
    icon: Award,
    title: "Unmatched Quality",
    desc: "Every piece in our collection is handpicked and crafted to the highest standards, ensuring lasting beauty in your home.",
  },
  {
    icon: Leaf,
    title: "Sustainable Design",
    desc: "We partner with eco-conscious makers who use responsibly sourced materials and sustainable production methods.",
  },
  {
    icon: Users,
    title: "Customer First",
    desc: "From browsing to delivery, our team is dedicated to making your experience seamless and deeply personal.",
  },
  {
    icon: Heart,
    title: "Passion for Interiors",
    desc: "We believe great design changes lives. Our curators bring genuine love for aesthetics to every selection.",
  },
];

const team = [
  {
    name: "Sophia Laurent",
    role: "Founder & Head Designer",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
  },
  {
    name: "Marcus Chen",
    role: "Lead Interior Consultant",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    name: "Aisha Nwosu",
    role: "Product Curation Specialist",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="w-full bg-[#F7F2EE]">
        <div className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-20 flex flex-col lg:flex-row items-center gap-14">
          <div className="flex-1 space-y-6">
            <p className="uppercase tracking-[3px] text-[#A57B4E] text-sm font-medium">
              Our Story
            </p>
            <h1 className="text-4xl lg:text-6xl font-semibold leading-tight text-gray-900">
              Crafting Spaces <br /> With Purpose
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
              EliteDecor was born from a simple belief — that your home should
              tell your story. Since 2012, we have been sourcing and designing
              premium furniture and décor that transforms ordinary rooms into
              extraordinary living experiences.
            </p>
            <Link
              href="/products"
              className="inline-block border hover:bg-[#A76111] hover:text-white px-6 py-3 rounded-sm text-sm tracking-wider duration-300 font-medium"
            >
              EXPLORE COLLECTION →
            </Link>
          </div>
          <div className="flex-1">
            <Image
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&h=700&fit=crop"
              alt="Elegant interior design"
              width={900}
              height={700}
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-8 rounded-2xl bg-amber-50 border border-amber-100"
            >
              <p className="text-4xl font-bold text-amber-700 mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600 font-medium text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="w-full bg-gray-50 py-20">
        <div className="w-full md:w-10/12 mx-auto px-4 md:px-0">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[3px] text-[#A57B4E] text-sm font-medium mb-3">
              What We Stand For
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-5">
                  <Icon size={24} className="text-amber-700" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-20">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[3px] text-[#A57B4E] text-sm font-medium mb-3">
            The People Behind EliteDecor
          </p>
          <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900">
            Meet Our Team
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {team.map((member) => (
            <div key={member.name} className="text-center group">
              <div className="relative w-40 h-40 mx-auto mb-5 rounded-full overflow-hidden border-4 border-amber-100 shadow-lg group-hover:border-amber-400 transition-all duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
              <p className="text-amber-700 text-sm font-medium mt-1">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-[#A76111] py-16">
        <div className="text-center text-white px-4">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-amber-100 mb-8 max-w-xl mx-auto text-lg">
            Browse our curated collection and find pieces that speak to your
            style and soul.
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-[#A76111] font-bold px-8 py-3 rounded-sm text-sm tracking-widest hover:bg-amber-50 transition-colors duration-300"
          >
            SHOP THE COLLECTION
          </Link>
        </div>
      </section>
    </div>
  );
}
