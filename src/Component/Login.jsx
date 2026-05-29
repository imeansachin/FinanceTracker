import { useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";

function Login({ setIsAuth }) {
  const navigate = useNavigate();

  const handleGuestLogin = () => {
    setIsAuth(true);
    navigate("/");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 px-4">

      {/* Background Blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 md:w-72 md:h-72 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="absolute bottom-10 right-10 w-48 h-48 md:w-80 md:h-80 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="absolute top-1/2 left-1/2 w-56 h-56 md:w-96 md:h-96 bg-cyan-500 rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-6 md:p-8 hover:scale-[1.02] transition-all duration-500">

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">

            <div className="bg-white/20 p-4 md:p-5 rounded-full mb-4 shadow-lg hover:scale-110 transition duration-300">
              <Wallet className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide text-center">
              FinanTrack
            </h1>

            <p className="text-blue-100 text-sm md:text-base mt-2 text-center">
              Smart Personal Finance Dashboard
            </p>

          </div>

          {/* Welcome Text */}
          <div className="text-center mb-8">

            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
              Welcome 👋
            </h2>

            <p className="text-gray-300 text-sm md:text-base">
              Manage your finances with a beautiful dashboard
            </p>

          </div>

          {/* Login Button */}
          <button
            onClick={handleGuestLogin}
            className="w-full py-3 md:py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-base md:text-lg shadow-lg hover:scale-105 hover:shadow-cyan-500/50 transition-all duration-300"
          >
            Login as Guest
          </button>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-2 md:gap-3 text-center">

            <div className="bg-white/10 rounded-xl p-2 md:p-3">
              <p className="text-white text-xs md:text-sm font-semibold">
                Budget
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-2 md:p-3">
              <p className="text-white text-xs md:text-sm font-semibold">
                Track
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-2 md:p-3">
              <p className="text-white text-xs md:text-sm font-semibold">
                Analyze
              </p>
            </div>

          </div>

          {/* Demo Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3">

            <div className="bg-white/10 rounded-xl p-3 text-center">
              <h3 className="text-lg md:text-xl font-bold text-white">
                ₹50K+
              </h3>
              <p className="text-xs text-gray-300">
                Budget Managed
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-3 text-center">
              <h3 className="text-lg md:text-xl font-bold text-white">
                100+
              </h3>
              <p className="text-xs text-gray-300">
                Transactions
              </p>
            </div>

          </div>

          {/* Footer */}
          <p className="text-center text-gray-400 text-xs mt-8">
           Smart Finance. Better Decisions.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;