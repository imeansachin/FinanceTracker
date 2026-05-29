import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Wallet,
  TrendingUp,
  CreditCard,
  LogOut,
  BadgeCheck,
} from "lucide-react";

function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden pt-20 md:pt-6 p-4 md:p-8">

      {/* Background Glow */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold">
            👤 My Profile
          </h1>

          <p className="text-cyan-200 mt-2">
            Manage your personal finance profile
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-xl p-6 md:p-8 mb-8">

          <div className="flex flex-col md:flex-row items-center gap-6">

            {/* Avatar */}
            <div className="relative">
              <img
                src="https://tse4.mm.bing.net/th/id/OIP.ggBRADGHUw55UEqLPwkl-gHaHa?pid=Api&P=0&h=180"
                alt="Profile"
                className="w-36 h-36 rounded-full border-4 border-cyan-500 shadow-lg hover:scale-105 transition"
              />

              <div className="absolute bottom-2 right-2 bg-green-500 p-2 rounded-full">
                <BadgeCheck size={18} />
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">

              <h2 className="text-3xl font-bold">
                Sachin Kumar
              </h2>

              <p className="text-gray-300 mt-2 flex items-center justify-center md:justify-start gap-2">
                <Mail size={18} />
                guest@finantrack.com
              </p>

              <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-green-500/20 text-green-300">
                <BadgeCheck size={16} />
                Verified Guest User
              </div>

            </div>

          </div>

        </div>

        {/* Financial Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10 shadow-xl hover:-translate-y-2 hover:scale-105 transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-300">Total Income</p>
                <h2 className="text-2xl font-bold text-green-400">
                  ₹100K
                </h2>
              </div>

              <Wallet className="text-green-400" size={32} />

            </div>

          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10 shadow-xl hover:-translate-y-2 hover:scale-105 transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-300">Expenses</p>
                <h2 className="text-2xl font-bold text-red-400">
                  ₹40K
                </h2>
              </div>

              <CreditCard className="text-red-400" size={32} />

            </div>

          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10 shadow-xl hover:-translate-y-2 hover:scale-105 transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-300">Balance</p>
                <h2 className="text-2xl font-bold text-cyan-400">
                  ₹60K
                </h2>
              </div>

              <TrendingUp className="text-cyan-400" size={32} />

            </div>

          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10 shadow-xl hover:-translate-y-2 hover:scale-105 transition-all duration-300">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-gray-300">Account Type</p>
                <h2 className="text-xl font-bold text-yellow-400">
                  Guest
                </h2>
              </div>

              <User className="text-yellow-400" size={32} />

            </div>

          </div>

        </div>

        {/* Activity Section */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-xl mb-8">

          <h2 className="text-xl font-bold mb-4">
            📊 Profile Overview
          </h2>

          <p className="text-gray-300 leading-relaxed">
            You are currently using the demo version of FinanTrack.
            Track incomes, budgets, expenses and gain AI-powered
            financial insights through a modern and intuitive dashboard.
          </p>

        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="
          flex
          items-center
          gap-2
          bg-gradient-to-r
          from-red-500
          to-red-700
          px-6
          py-3
          rounded-2xl
          font-semibold
          hover:scale-105
          active:scale-95
          transition-all
          duration-300
          shadow-lg
          "
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;