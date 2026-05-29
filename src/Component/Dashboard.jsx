import { Wallet, PiggyBank, BanknoteArrowDown } from "lucide-react";

function Dashboard() {
return ( <div className="relative w-full min-h-screen pt-22 md:pt-0 overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white">

  {/* Background Effects */}
  <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

  <main className="relative z-10 p-4 md:p-8">

    {/* Welcome Card */}
    <div className="relative overflow-hidden bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-xl hover:scale-[1.02] transition-all duration-500 mb-6">

      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent"></div>

      <h1 className="text-2xl md:text-4xl font-bold relative z-10">
        👋 Welcome Back
      </h1>

      <p className="text-cyan-200 mt-2 relative z-10">
        Good to see you again, Sachin
      </p>

    </div>

    {/* Quick Stats */}
    <div className="flex flex-wrap gap-3 mb-6">

      <div className="bg-green-500/20 px-4 py-2 rounded-full text-sm hover:scale-105 transition">
        📈 +12% Savings
      </div>

      <div className="bg-blue-500/20 px-4 py-2 rounded-full text-sm hover:scale-105 transition">
        💰 ₹60K Balance
      </div>

      <div className="bg-purple-500/20 px-4 py-2 rounded-full text-sm hover:scale-105 transition">
        🎯 5 Active Budgets
      </div>

    </div>

    {/* AI Insight */}
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20 shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 mb-6">

      <h3 className="text-cyan-400 font-bold text-lg mb-2">
        🤖 Smart AI Insight
      </h3>

      <p className="text-gray-300">
        Great progress! Save 15% more this month to improve your financial health.
      </p>

    </div>

    {/* Cards */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-lg hover:-translate-y-2 hover:scale-105 hover:shadow-cyan-500/30 transition-all duration-300">

        <div className="flex justify-between items-center">

          <div>
            <p className="text-xs text-gray-300">Budget</p>
            <h2 className="text-xl font-bold">₹11.4K</h2>
          </div>

          <div className="p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <PiggyBank className="h-6 w-6 text-white" />
          </div>

        </div>
      </div>

      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-lg hover:-translate-y-2 hover:scale-105 hover:shadow-red-500/30 transition-all duration-300">

        <div className="flex justify-between items-center">

          <div>
            <p className="text-xs text-gray-300">Expenses</p>
            <h2 className="text-xl font-bold">₹220</h2>
          </div>

          <div className="p-3 rounded-full bg-gradient-to-r from-red-500 to-pink-500 shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <BanknoteArrowDown className="h-6 w-6 text-white" />
          </div>

        </div>
      </div>

      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-lg hover:-translate-y-2 hover:scale-105 hover:shadow-purple-500/30 transition-all duration-300">

        <div className="flex justify-between items-center">

          <div>
            <p className="text-xs text-gray-300">Budgets</p>
            <h2 className="text-xl font-bold">5</h2>
          </div>

          <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <Wallet className="h-6 w-6 text-white" />
          </div>

        </div>
      </div>

      <div className="group bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-lg hover:-translate-y-2 hover:scale-105 hover:shadow-green-500/30 transition-all duration-300">

        <div className="flex justify-between items-center">

          <div>
            <p className="text-xs text-gray-300">Income</p>
            <h2 className="text-xl font-bold">₹10K</h2>
          </div>

          <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <Wallet className="h-6 w-6 text-white" />
          </div>

        </div>
      </div>

    </div>

    {/* Analytics */}
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-xl">

      <h3 className="font-bold text-lg mb-6">
        📊 Financial Analytics
      </h3>

      <div className="flex items-end justify-center gap-3 h-40">

        <div className="w-8 bg-cyan-400 rounded-t-lg h-20 animate-pulse"></div>
        <div className="w-8 bg-cyan-400 rounded-t-lg h-28 animate-bounce"></div>
        <div className="w-8 bg-cyan-400 rounded-t-lg h-16 animate-pulse"></div>
        <div className="w-8 bg-cyan-400 rounded-t-lg h-32 animate-bounce"></div>
        <div className="w-8 bg-cyan-400 rounded-t-lg h-24 animate-pulse"></div>

      </div>

    </div>

  </main>
</div>

);
}

export default Dashboard;
