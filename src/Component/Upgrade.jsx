import { Crown, CheckCircle, Sparkles } from "lucide-react";

function Upgrade() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden pt-20 md:pt-6 p-4 md:p-8">

      {/* Background Glow */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-10 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10">

        {/* Header */}
        <div className="text-center mb-12">

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            🚀 Upgrade Your Experience
          </h1>

          <p className="text-gray-300 text-lg">
            Unlock powerful financial tools and AI insights.
          </p>

        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">

          {/* Free Plan */}
          <div className="
            bg-white/10
            backdrop-blur-xl
            border border-white/10
            rounded-3xl
            p-8
            shadow-xl
          ">

            <h2 className="text-3xl font-bold mb-2">
              Free
            </h2>

            <p className="text-gray-300 mb-6">
              Perfect for beginners
            </p>

            <h3 className="text-5xl font-bold mb-8">
              ₹0
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-400" />
                Income Tracking
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-400" />
                Expense Tracking
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-400" />
                Budget Planning
              </div>

              <div className="flex items-center gap-3 text-gray-500">
                ❌ Advanced Analytics
              </div>

              <div className="flex items-center gap-3 text-gray-500">
                ❌ AI Premium Reports
              </div>

            </div>

            <button
              className="
              mt-8
              w-full
              py-3
              rounded-xl
              bg-white/10
              border border-white/10
              "
            >
              Current Plan
            </button>

          </div>

          {/* Pro Plan */}
          <div className="
            relative
            bg-gradient-to-br
            from-yellow-500/20
            to-orange-500/20
            backdrop-blur-xl
            border border-yellow-400/30
            rounded-3xl
            p-8
            shadow-2xl
            hover:scale-105
            transition-all
            duration-300
          ">

            {/* Popular Badge */}
            <div className="
              absolute
              -top-4
              left-1/2
              -translate-x-1/2
              px-4
              py-2
              rounded-full
              bg-yellow-400
              text-black
              font-bold
            ">
              Most Popular
            </div>

            <div className="flex items-center gap-3 mb-3">

              <Crown className="text-yellow-400" />

              <h2 className="text-3xl font-bold">
                Pro
              </h2>

            </div>

            <p className="text-gray-300 mb-6">
              For serious financial growth
            </p>

            <h3 className="text-5xl font-bold mb-8">
              ₹199
              <span className="text-lg text-gray-300">
                /month
              </span>
            </h3>

           <div className="space-y-4">


  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    AI Budget Advisor
  </div>

  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    Overspending Alerts & Warnings
  </div>

  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    Smart Savings Recommendations
  </div>

  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    Investment Suggestions
  </div>

  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    Monthly Financial Reports
  </div>

  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    Expense Category Analysis
  </div>

  <div className="flex items-center gap-3">
    <CheckCircle className="text-green-400" />
    Goal Tracking & Progress Monitoring
  </div>

 

</div>

            <button
              className="
              mt-8
              w-full
              py-3
              rounded-xl
              bg-gradient-to-r
              from-yellow-400
              to-orange-500
              text-black
              font-bold
              hover:scale-105
              transition-all
              duration-300
              flex
              justify-center
              items-center
              gap-2
              "
            >
              <Sparkles size={18} />
              Upgrade Now
            </button>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="
          mt-12
          text-center
          text-gray-400
        ">
          Trusted by thousands of users to manage finances smarter.
        </div>

      </div>
    </div>
  );
}

export default Upgrade;