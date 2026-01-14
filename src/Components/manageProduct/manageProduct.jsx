"use client";

import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/Context/AuthContext";
import Swal from "sweetalert2";
import Loading from "../Loading/Loading";
import {
  Eye,
  Trash2,
  Package,
  Calendar,
  AlertCircle,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";

export default function ManageProducts() {
  const router = useRouter();
  const { user, loading } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/loginPage");
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://elitedecor-server.vercel.app/products"
        );
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Confirm Deletion",
      text: "This product will be permanently removed.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#b45309",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it",
      background: "#ffffff",
      borderRadius: "1rem",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(
          `https://elitedecor-server.vercel.app/products/${id}`,
          { method: "DELETE" }
        );

        if (res.ok) {
          setProducts(products.filter((p) => p._id !== id));
          Swal.fire({
            title: "Deleted",
            text: "The product has been removed successfully.",
            icon: "success",
            confirmButtonColor: "#b45309",
          });
        } else {
          Swal.fire("Error", "Failed to delete product.", "error");
        }
      } catch (err) {
        console.error(err);
        Swal.fire("Error", "Something went wrong.", "error");
      }
    }
  };

  if (loading || isLoading) {
    return <Loading />;
  }

  const PriorityBadge = ({ priority }) => {
    const colors = {
      High: "bg-red-50 text-red-600 border-red-100",
      Medium: "bg-amber-50 text-amber-600 border-amber-100",
      Low: "bg-emerald-50 text-emerald-600 border-emerald-100",
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold border ${
          colors[priority] || colors.Medium
        }`}
      >
        {priority}
      </span>
    );
  };

  return (
    <div className="py-8 md:py-24 min-h-screen bg-gray-50/50 px-2 lg:px-0">
      <div className="w-full px-0 md:w-10/12 md:px-0 mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-2">
              Manage <span className="text-amber-700 italic">Inventory</span>
            </h1>
            <p className="text-gray-500 font-medium">
              Overview of your curated collections
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <LayoutDashboard size={24} />
            </div>
            <div className="pr-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Total Items
              </p>
              <p className="text-xl font-black text-gray-900">
                {products.length}
              </p>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-20 text-center shadow-xl shadow-gray-200/50 border border-gray-100">
            <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-gray-300">
              <Package size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              No Products Found
            </h3>
            <p className="text-gray-500">Your inventory is currently empty.</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                      #
                    </th>
                    <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                      Product Info
                    </th>
                    <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                      Price
                    </th>
                    <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                      Listed Date
                    </th>
                    <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                      Priority
                    </th>
                    <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {products.map((product, idx) => (
                    <tr
                      key={product._id}
                      className="group hover:bg-amber-50/10 transition-colors duration-300"
                    >
                      <td className="px-8 py-6 text-sm font-bold text-gray-400">
                        {String(idx + 1).padStart(2, "0")}
                      </td>
                      <td className="px-8 py-6">
                        <div className="font-bold text-gray-900 group-hover:text-amber-800 transition-colors">
                          {product.title}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="font-black text-gray-900">
                          ${product.price}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="text-sm font-medium text-gray-500">
                          {new Date(product.date).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <PriorityBadge priority={product.priority} />
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-end gap-3">
                          <button
                            onClick={() =>
                              router.push(`/products/${product._id}`)
                            }
                            className="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm"
                            title="View Product"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 shadow-sm"
                            title="Delete Product"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-3xl p-6 shadow-lg shadow-gray-200/50 border border-gray-100 group hover:border-amber-200 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="space-y-1">
                      <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-800 transition-colors">
                        {product.title}
                      </h2>
                      <div className="text-2xl font-black text-amber-700">
                        ${product.price}
                      </div>
                    </div>
                    <PriorityBadge priority={product.priority} />
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-gray-50 p-3 rounded-2xl">
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Calendar size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          Added On
                        </span>
                      </div>
                      <p className="text-sm font-bold text-gray-700">
                        {new Date(product.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-2xl">
                      <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <AlertCircle size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          Internal ID
                        </span>
                      </div>
                      <p className="text-sm font-bold text-gray-700 truncate">
                        #{product._id.slice(-6)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      className="flex-1 btn bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white border-none rounded-xl h-12 font-bold transition-all duration-300 flex items-center justify-center gap-2"
                      onClick={() => router.push(`/products/${product._id}`)}
                    >
                      <Eye size={18} />
                      View
                    </button>
                    <button
                      className="flex-1 btn bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border-none rounded-xl h-12 font-bold transition-all duration-300 flex items-center justify-center gap-2"
                      onClick={() => handleDelete(product._id)}
                    >
                      <Trash2 size={18} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
