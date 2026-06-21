"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  ShoppingCart,
  Star,
  ArrowLeft,
  Tag,
  Info,
  ShieldCheck,
  Truck,
  Heart,
  Share2,
  Check,
  Clock,
} from "lucide-react";
import Loading from "../../../Components/Loading/Loading";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const id = params?.id;
    if (!id) return;

    fetch(`https://elitedecor-server.vercel.app/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(true);
      });
  }, [params?.id]);

  if (error)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500">
          <Info size={40} />
        </div>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Product Not Found
          </h2>
          <p className="text-gray-500 max-w-xs mx-auto">
            This product is currently unavailable or the link is broken.
          </p>
        </div>
        <button
          onClick={() => router.push("/products")}
          className="btn bg-amber-700 hover:bg-amber-800 text-white px-8 rounded-full border-none shadow-lg"
        >
          Back to Shop
        </button>
      </div>
    );

  if (!product) return <Loading />;

  const features = [
    { icon: Truck, text: "Free Shipping on Orders Over $500" },
    { icon: ShieldCheck, text: "2-Year Warranty Included" },
    { icon: Clock, text: "Fast 3-5 Day Delivery" },
    { icon: Check, text: "Easy 30-Day Returns" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-amber-50/20">
      {/* Breadcrumb & Back */}
      <div className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-8">
        <button
          onClick={() => router.back()}
          className="group flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-amber-700 transition-all duration-300"
        >
          <ArrowLeft
            size={18}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to Products
        </button>
      </div>

      {/* Main Content */}
      <div className="w-full md:w-10/12 mx-auto px-4 md:px-0 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Left - Image Gallery */}
          <div className="space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-white border-4 border-white shadow-2xl group">
              <Image
                src={product.imageUrl || "/elite_decor_logo.png"}
                alt={product.title || "EliteDecor Product"}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <div className="bg-green-500 text-white px-4 py-2 rounded-full text-xs font-black uppercase shadow-lg">
                  In Stock
                </div>
                <div className="bg-amber-600 text-white px-4 py-2 rounded-full text-xs font-black uppercase shadow-lg">
                  {product.priority} Priority
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all">
                  <Heart size={20} className="text-gray-700" />
                </button>
                <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all">
                  <Share2 size={20} className="text-gray-700" />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <feature.icon size={18} className="text-amber-700" />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 leading-tight">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="flex flex-col">
            {/* Title & Price */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-600">
                  4.9 (256 reviews)
                </span>
              </div>

              <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-5xl font-black text-amber-700">
                  ${product.price}
                </span>
                <span className="text-xl text-gray-400 line-through font-semibold">
                  ${(product.price * 1.25).toFixed(2)}
                </span>
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-black">
                  20% OFF
                </span>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 bg-gray-50 hover:bg-gray-100 font-bold text-gray-700 transition-colors"
                  >
                    −
                  </button>
                  <span className="w-16 h-12 flex items-center justify-center font-black text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 bg-gray-50 hover:bg-gray-100 font-bold text-gray-700 transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-500 font-medium">
                  Total: <span className="font-black text-gray-900">${(product.price * quantity).toFixed(2)}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-amber-900/25 hover:shadow-xl flex items-center justify-center gap-2">
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 font-bold py-4 px-8 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300">
                Buy Now
              </button>
            </div>

            {/* Description */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                <Tag size={20} className="text-amber-600" />
                Product Details
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {product.fullDescription ||
                  "A masterpiece of contemporary craftsmanship, designed to bring both luxury and functionality to your elevated living space. Each piece is carefully constructed with premium materials and attention to detail."}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Listed Date
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {new Date(product.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
                    Priority
                  </p>
                  <p className="text-sm font-bold text-amber-700">
                    {product.priority}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
