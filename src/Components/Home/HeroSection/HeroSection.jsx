import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <section className="w-full bg-gradient-to-br from-[#FFF8F0] via-[#FFF5EB] to-[#FFEFD5] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-200/15 rounded-full blur-3xl"></div>
      
      <div className="w-full md:w-10/12 mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-4 lg:px-0 py-16 md:py-24 gap-12 relative z-10">
        {/* Left Content */}
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-sm border border-amber-100">
            <Sparkles size={16} className="text-amber-600" />
            <span className="text-sm font-bold text-amber-800 uppercase tracking-wider">
              Summer Collection 2026
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] text-gray-900">
            Redefine Your
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
              Living Space
            </span>
          </h1>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-xl font-medium">
            Discover furniture that blends <span className="font-bold text-amber-700">timeless elegance</span> with 
            modern comfort. Transform your home into a sanctuary of style.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <Link 
              href='/products' 
              className="group flex items-center gap-3 bg-amber-700 hover:bg-amber-800 text-white px-8 py-4 rounded-full text-base font-bold shadow-lg shadow-amber-900/25 hover:shadow-xl transition-all duration-300"
            >
              Shop Collection
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href='/about' 
              className="flex items-center gap-2 text-gray-700 hover:text-amber-700 font-semibold px-6 py-4 rounded-full transition-colors"
            >
              Learn More
              <span className="text-xl">→</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-8 pt-6 border-t border-gray-200">
            <div>
              <div className="text-3xl font-black text-gray-900">12K+</div>
              <div className="text-sm text-gray-500 font-medium">Happy Customers</div>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div>
              <div className="text-3xl font-black text-gray-900">4.9★</div>
              <div className="text-sm text-gray-500 font-medium">Avg. Rating</div>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div className="flex items-center gap-2">
              <TrendingUp size={20} className="text-green-600" />
              <div className="text-sm font-bold text-green-600">98% Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative">
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-amber-900/20 border-8 border-white">
            <Image
              src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=900&h=900&fit=crop"
              alt="Elegant Living Room"
              width={900}
              height={900}
              className="w-full h-auto object-cover"
              priority
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">
                    Limited Offer
                  </div>
                  <div className="text-2xl font-black text-gray-900">
                    20% Off Sitewide
                  </div>
                </div>
                <div className="w-16 h-16 rounded-full bg-amber-600 flex items-center justify-center text-white font-black text-xs">
                  SALE
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-bold text-gray-500">Verified</div>
                <div className="text-sm font-black text-gray-900">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
