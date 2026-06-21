"use client";

import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, Sparkles } from "lucide-react";
import { use, useState } from "react";
import Head from "next/head";
import { AuthContext } from "@/Context/AuthContext";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
 

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { signIn, setUser, signInGoogle } = use(AuthContext);
  const router = useRouter();

  const handleLogin = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    signIn(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
         Swal.fire({
              position: "center",
              icon: "success",
              title: "Login Successful",
              showConfirmButton: false,
              timer: 1500,
            });
        router.push("/");
      })
      .catch((error) => {
         Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong!",error,
              confirmButtonColor:"#A76111"
            });
      });
  };

  const handleGoogleLogin = () => {
    signInGoogle()
      .then((result) => {
        const user = result.user;
        setUser(user);
         Swal.fire({
          position: "center",
          icon: "success",
          title: "Login Successful",
          showConfirmButton: false,
          timer: 1500,
        });
        router.push("/")
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
          confirmButtonColor:"#FF5A3C",
          error,
        });
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center py-12 px-4">
      <Head>
        <title>Login - EliteDecor</title>
      </Head>
      
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
        {/* Left Side - Form */}
        <div className="p-8 md:p-12 order-2 lg:order-1">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-500">Sign in to continue to EliteDecor</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex items-center justify-end">
              <Link
                href="/forget-pass"
                className="text-sm text-amber-700 hover:text-amber-800 font-semibold hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-amber-900/20 hover:shadow-xl"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-400 font-medium">or continue with</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Google Button */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-4 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-300"
          >
            <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
                <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
                <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
                <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
              </g>
            </svg>
            Sign in with Google
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-600 mt-8">
            Don't have an account?{" "}
            <Link href="/register" className="text-amber-700 hover:text-amber-800 font-bold hover:underline">
              Create Account
            </Link>
          </p>
        </div>

        {/* Right Side - Branding */}
        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-amber-700 to-orange-800 p-12 relative overflow-hidden order-1 lg:order-2">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <rect x="15" y="15" width="70" height="70" rx="12" fill="white" />
                  <path d="M30 35h40M30 50h40M30 65h30" stroke="#B87333" strokeWidth="4" strokeLinecap="round"/>
                  <circle cx="72" cy="65" r="4" fill="#B87333"/>
                </svg>
              </div>
              <span className="text-2xl font-black text-white">EliteDecor</span>
            </div>
            
            <h2 className="text-4xl font-black text-white mb-4 leading-tight">
              Your Home, Elevated
            </h2>
            <p className="text-amber-100 text-lg leading-relaxed mb-8">
              Access exclusive collections, personalized recommendations, and member-only benefits.
            </p>
            
            <div className="space-y-4">
              {[
                "Track your orders in real-time",
                "Save your favorite items",
                "Get priority customer support",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Sparkles size={14} className="text-white" />
                  </div>
                  <span className="text-white font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
