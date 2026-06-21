import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="bg-gray-700 text-gray-300 font-medium">
      <footer className="footer w-full lg:w-10/12 mx-auto py-16 px-6 lg:px-0 flex flex-col lg:grid lg:grid-cols-4 gap-10 md:gap-25">
        <div className="space-y-6 col-span-1 lg:col-span-1.5">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <rect x="15" y="15" width="70" height="70" rx="12" fill="white" />
                <path d="M30 35h40M30 50h40M30 65h30" stroke="#B87333" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="72" cy="65" r="4" fill="#B87333"/>
              </svg>
            </div>
            <span className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">
              EliteDecor
            </span>
          </Link>
          <p className="text-sm leading-relaxed max-w-xs opacity-80">
            Elevating your living spaces with premium home decor and timeless designs. Experience the art of luxury living with EliteDecor.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-lg">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-lg">
              <FaTwitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-lg">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-lg">
              <FaLinkedinIn size={18} />
            </a>
          </div>
        </div>

        {/* Services Column */}
        <div className="space-y-5">
          <h6 className="text-white font-bold text-lg uppercase tracking-wider">Services</h6>
          <nav className="flex flex-col gap-3">
            <Link href="/addProductPage" className="hover:text-amber-500 transition-colors inline-block">Add Product</Link>
            <Link href="/products" className="hover:text-amber-500 transition-colors inline-block">Design Consultation</Link>
            <Link href="/manageProducts" className="hover:text-amber-500 transition-colors inline-block">Manage Products</Link>
          </nav>
        </div>

        {/* Company Column */}
        <div className="space-y-5">
          <h6 className="text-white font-bold text-lg uppercase tracking-wider">Company</h6>
          <nav className="flex flex-col gap-3">
            <Link href="/" className="hover:text-amber-500 transition-colors inline-block">About Us</Link>
            <Link href="/" className="hover:text-amber-500 transition-colors inline-block">Contact</Link>
            <Link href="/products" className="hover:text-amber-500 transition-colors inline-block">All Products</Link>
          </nav>
        </div>

        {/* Legal Column */}
        <div className="space-y-5">
          <h6 className="text-white font-bold text-lg uppercase tracking-wider">Legal</h6>
          <nav className="flex flex-col gap-3">
            <Link href="/" className="hover:text-amber-500 transition-colors inline-block">Terms of Use</Link>
            <Link href="/" className="hover:text-amber-500 transition-colors inline-block">Privacy Policy</Link>
            <Link href="/" className="hover:text-amber-500 transition-colors inline-block">Cookie Policy</Link>
          </nav>
        </div>
      </footer>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800">
        <aside className="text-sm font-medium py-6 text-gray-400 text-center bg-gray-900">
          <p>
            Copyright © {new Date().getFullYear()} - All rights reserved by{" "}
            <span className="text-amber-600 font-bold italic">EliteDecor</span>
          </p>
        </aside>
      </div>
    </div>
  );
}

