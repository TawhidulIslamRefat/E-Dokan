export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 relative overflow-hidden">
      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-300/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "0.5s" }}></div>
      </div>

      {/* Main Loading Container */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Furniture Icon Animation */}
        <div className="relative mb-12">
          {/* Outer Rotating Ring */}
          <div className="absolute inset-0 -m-8">
            <div className="w-32 h-32 border-4 border-transparent border-t-amber-500 border-r-amber-400 rounded-full animate-spin"></div>
          </div>
          
          {/* Middle Rotating Ring (Opposite Direction) */}
          <div className="absolute inset-0 -m-6">
            <div className="w-28 h-28 border-4 border-transparent border-b-orange-500 border-l-orange-400 rounded-full animate-spin-reverse"></div>
          </div>

          {/* Logo Container with Bounce */}
          <div className="relative w-16 h-16 animate-bounce-slow">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-2xl flex items-center justify-center">
              {/* Furniture Icon */}
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                <path d="M30 35h40M30 50h40M30 65h30" stroke="white" strokeWidth="6" strokeLinecap="round" className="animate-pulse"/>
                <circle cx="72" cy="65" r="5" fill="white" className="animate-ping"/>
              </svg>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl blur-xl opacity-60 animate-pulse"></div>
          </div>
        </div>

        {/* Brand Text */}
        <div className="text-center space-y-3 mb-8">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-700 animate-fade-in">
            EliteDecor
          </h2>
          <p className="text-lg font-semibold text-gray-600 animate-fade-in-delay">
            Crafting Your Perfect Space
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 rounded-full animate-loading-bar"></div>
        </div>

        {/* Loading Text */}
        <div className="mt-6 flex items-center gap-2">
          <span className="text-sm font-bold text-gray-700">Loading</span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
            <div className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
            <div className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-3 h-3 bg-amber-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-40 right-16 animate-float" style={{ animationDelay: "1s" }}>
          <div className="w-2 h-2 bg-orange-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: "0.5s" }}>
          <div className="w-2.5 h-2.5 bg-amber-500 rounded-full opacity-60"></div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes loading-bar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in-delay {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          50% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-10px) translateX(-10px);
          }
          75% {
            transform: translateY(-25px) translateX(5px);
          }
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 1.5s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-in-delay {
          animation: fade-in-delay 1.2s ease-out forwards;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
