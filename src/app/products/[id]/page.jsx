"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  ShoppingCart,
  Star,
  Calendar,
  ArrowLeft,
  Tag,
  Info,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Loading from "../../../Components/Loading/Loading";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);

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
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-white">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500">
          <Info size={40} />
        </div>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Item Not Found
          </h2>
          <p className="text-gray-500 max-w-xs mx-auto">
            This specific piece from our collection is currently unavailable or
            the link is broken.
          </p>
        </div>
        <button
          onClick={() => router.push("/products")}
          className="btn bg-gray-900 hover:bg-black text-white px-8 rounded-full border-none shadow-lg"
        >
          Back to Shop
        </button>
      </div>
    );

  if (!product) return <Loading />;

  return (
    <div className="min-h-screen bg-white py-12 md:py-24">
      <div className="w-full md:w-10/12 mx-auto px-2">
        <button
          onClick={() => router.back()}
          className="group flex items-center gap-3 text-sm font-black text-gray-400 hover:text-amber-800 uppercase tracking-[3px] transition-all duration-300 mb-16"
        >
          <ArrowLeft
            size={18}
            className="transition-transform group-hover:-translate-x-2"
          />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-[3rem] bg-gray-50 border border-gray-100 group">
              <Image
                src={product.imageUrl || "/elite_decor_logo.png"}
                alt={product.title || "EliteDecor Piece"}
                fill
                className="object-contain p-8 md:p-12 transition-transform duration-1000 group-hover:scale-105"
                priority
              />
              <div className="absolute top-8 left-8">
                <div className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full shadow-sm border border-gray-100">
                  <p className="text-[10px] font-black text-amber-700 uppercase tracking-[3px]">
                    Elite Collection
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col h-full">
            <div className="mb-10">
              <div className="flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-[4px] mb-4">
                Our Signature Series
              </div>
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-black text-gray-900 leading-[1.1] mb-6">
                {product.title}
              </h1>
              <div className="flex items-center gap-6">
                <span className="text-4xl font-black text-gray-900">
                  ${product.price}
                </span>
                <div className="h-6 w-[1px] bg-gray-200" />
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold text-gray-900 mt-0.5">
                    4.9
                  </span>
                  <span className="text-xs text-gray-400 font-medium mt-0.5 ml-1">
                    (128 Reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-8 flex-1">
              <p className="text-lg text-gray-500 leading-relaxed font-medium">
                {product.fullDescription ||
                  "A masterpiece of contemporary craftsmanship, designed to bring both luxury and functionality to your elevated living space."}
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <Truck size={20} className="text-gray-400" />
                    <span className="text-sm font-bold text-gray-700">
                      Premium Doorstep Delivery
                    </span>
                  </div>
                  <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">
                    Free
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={20} className="text-gray-400" />
                    <span className="text-sm font-bold text-gray-700">
                      Lifetime Craftsmanship Warranty
                    </span>
                  </div>
                  <span className="text-xs font-black text-blue-600 uppercase tracking-widest">
                    Included
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
