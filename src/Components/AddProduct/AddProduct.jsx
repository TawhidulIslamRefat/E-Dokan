"use client";

import { use } from "react";
import Head from "next/head";
import { AuthContext } from "@/Context/AuthContext";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { Package, DollarSign, Calendar, AlertCircle, Image as ImageIcon, FileText, User } from "lucide-react";

export default function AddItem() {
  const { user } = use(AuthContext);
  const router = useRouter();

  const handleAddProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      title: e.target.title.value,
      shortDescription: e.target.shortDescription.value,
      priority: e.target.priority.value,
      price: parseFloat(e.target.price.value),
      fullDescription: e.target.fullDescription.value,
      date: e.target.date.value,
      imageUrl: e.target.image.value,
      postedBy: {
        name: user?.displayName,
        email: user?.email,
        photo: user?.photoURL,
      },
    };
    fetch("https://elitedecor-server.vercel.app/products", {
      method: "POST",
      headers:
{
        "content-type": "application/json",
      },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire({
          title: "Product Added !",
          text: "Your product listing has been successfully posted",
          icon: "success",
          confirmButtonColor: "#A76111",
        });
        router.push("/products");
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-amber-50/30 py-12 px-4">
      <Head>
        <title>Add Product - EliteDecor</title>
      </Head>

      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-bold mb-4">
            <Package size={16} />
            <span>New Listing</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-3">
            Add New Product
          </h1>
          <p className="text-gray-500 text-lg">
            Fill in the details to list a new product in your inventory
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 p-8 md:p-12">
          <form onSubmit={handleAddProduct} className="space-y-6">
            {/* Product Title */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                <FileText size={16} className="text-amber-600" />
                Product Title
              </label>
              <input
                type="text"
                name="title"
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                placeholder="e.g., Modern Velvet Sofa"
                required
              />
            </div>

            {/* Short Description */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                <FileText size={16} className="text-amber-600" />
                Short Description
              </label>
              <input
                type="text"
                name="shortDescription"
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                placeholder="Brief product summary (1-2 lines)"
                required
              />
            </div>

            {/* Full Description */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                <FileText size={16} className="text-amber-600" />
                Full Description
              </label>
              <textarea
                name="fullDescription"
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                rows="5"
                placeholder="Detailed product description with features and specifications"
                required
              ></textarea>
            </div>

            {/* Grid for Price, Date, Priority */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Price */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                  <DollarSign size={16} className="text-green-600" />
                  Price (USD)
                </label>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  placeholder="0.00"
                  required
                />
              </div>

              {/* Date */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                  <Calendar size={16} className="text-blue-600" />
                  Listing Date
                </label>
                <input
                  type="date"
                  name="date"
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Priority */}
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                  <AlertCircle size={16} className="text-red-600" />
                  Priority
                </label>
                <select 
                  name="priority" 
                  className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white"
                  required
                >
                  <option value="">Select</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
                <ImageIcon size={16} className="text-purple-600" />
                Product Image URL <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                name="image"
                className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            {/* Posted By (Read-only) */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-4">
                <User size={16} className="text-amber-600" />
                Posted By
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={user?.displayName || ""}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium"
                  readOnly
                />
                <input
                  type="email"
                  value={user?.email || ""}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-600 font-medium"
                  readOnly
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-amber-900/25 hover:shadow-xl flex items-center justify-center gap-2 text-lg"
            >
              <Package size={20} />
              Add Product to Inventory
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
