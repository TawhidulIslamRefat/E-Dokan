"use client";
import { AuthContext } from "@/Context/AuthContext";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { use } from "react";
import Swal from "sweetalert2";
export default function Navbar() {
  const { user, logOut } = use(AuthContext);
  const pathname = usePathname();
  const links = (
    <>
      <li className="group">
        <Link
          href="/"
          className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname === "/"
            ? "bg-amber-50 text-amber-700"
            : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
            }`}
        >
          Home
        </Link>
      </li>
      <li className="group">
        <Link
          href="/products"
          className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname.startsWith("/products")
            ? "bg-amber-50 text-amber-700"
            : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
            }`}
        >
          All Products
        </Link>
      </li>
      <li className="group">
        <Link
          href="/about"
          className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname === "/about"
            ? "bg-amber-50 text-amber-700"
            : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
            }`}
        >
          About Us
        </Link>
      </li>
      <li className="group">
        <Link
          href="/blog"
          className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname === "/blog"
            ? "bg-amber-50 text-amber-700"
            : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
            }`}
        >
          Blog
        </Link>
      </li>
      <li className="group">
        <Link
          href="/contact"
          className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname === "/contact"
            ? "bg-amber-50 text-amber-700"
            : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
            }`}
        >
          Contact
        </Link>
      </li>
      {user && (
        <>
          <li className="group">
            <Link
              href="/addProductPage"
              className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname === "/addProductPage"
                ? "bg-amber-50 text-amber-700"
                : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
                }`}
            >
              Add Products
            </Link>
          </li>
          <li className="group">
            <Link
              href="/manageProducts"
              className={`text-base font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${pathname === "/manageProducts"
                ? "bg-amber-50 text-amber-700"
                : "text-gray-600 hover:text-amber-600 hover:bg-amber-50/50"
                }`}
            >
              Manage Products
            </Link>
          </li>
        </>
      )}
    </>
  );

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Logout Successful",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong! ",
          error,
        });
      });
  };
  return (
    <div className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="navbar px-2 md:px-0 w-full lg:w-10/12 mx-auto py-2">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="p-2 lg:hidden hover:bg-gray-100 rounded-full transition-colors mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white/95 backdrop-blur-lg rounded-2xl mt-4 w-60 p-3  shadow-xl border border-gray-100 animate-in fade-in zoom-in duration-200">
              {links}
            </ul>
          </div>

          <Link href="/" className="transition-transform hover:scale-105 active:scale-95 duration-200">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 md:w-10 md:h-10">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect x="15" y="15" width="70" height="70" rx="12" fill="#B87333" />
                  <path d="M30 35h40M30 50h40M30 65h30" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                  <circle cx="72" cy="65" r="4" fill="white"/>
                </svg>
              </div>
              <span className="text-lg md:text-xl font-black text-gray-900 tracking-tight">
                Elite<span className="text-amber-700">Decor</span>
              </span>
            </div>
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            {links}
          </ul>
        </div>
        <div className="navbar-end gap-3">
          {user && user.photoURL ? (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="avatar hover:ring-2 ring-amber-500/30 rounded-full transition-all duration-300">
                <div className="w-10 md:w-11 rounded-full border-2 border-white shadow-sm overflow-hidden">
                  <Image
                    src={user.photoURL}
                    width={45}
                    height={45}
                    alt="user avatar"
                  />
                </div>
              </div>
              <div tabIndex="-1" className="dropdown-content mt-4 z-[1] p-0 shadow-2xl bg-white rounded-2xl w-72 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
                <div className="p-5 bg-linear-to-br from-amber-50 to-orange-50/30">
                  <div className="flex flex-col items-center">
                    <Image
                      className="h-16 w-16 rounded-full border-4 border-white shadow-md mb-3"
                      src={user.photoURL}
                      width={64}
                      height={64}
                      alt="user profile"
                    />
                    <h1 className="text-lg font-bold text-gray-800">
                      {user.displayName}
                    </h1>
                    <p className="text-sm text-gray-500 truncate w-full text-center px-2">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <button
                    className="btn w-full bg-amber-600 hover:bg-amber-700 border-none text-white font-semibold rounded-xl transition-all duration-300 shadow-md shadow-amber-200"
                    onClick={handleLogOut}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/loginPage"
                className="btn btn-ghost text-amber-800 font-semibold hover:bg-amber-50 px-5 rounded-xl border-none"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="btn bg-amber-700 hover:bg-amber-800 text-white font-semibold px-6 rounded-xl border-none shadow-md shadow-amber-200 transition-all duration-300"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
