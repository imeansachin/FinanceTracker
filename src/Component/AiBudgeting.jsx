import { useState } from "react";
import { Bot, Sparkles, Wallet, TrendingUp } from "lucide-react";

function AiBudgeting() {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState(null);

  const generateBudgetPlan = () => {
    if (!income || !expenses || !goal) {
      alert("Please fill all fields");
      return;
    }

    const totalIncome = Number(income);
    const totalExpenses = Number(expenses);

    const savings = totalIncome - totalExpenses;
    const expenseRatio = (totalExpenses / totalIncome) * 100;

    let score = 0;
    let advice = "";

    if (expenseRatio <= 50) {
      score = 9;
      advice =
        "Excellent financial health. You have strong saving potential and can invest aggressively.";
    } else if (expenseRatio <= 70) {
      score = 7;
      advice =
        "Good budgeting habits. Try increasing your savings and investment allocation.";
    } else if (expenseRatio <= 90) {
      score = 5;
      advice =
        "Your expenses are high. Focus on reducing unnecessary spending.";
    } else {
      score = 3;
      advice =
        "Warning: Your expenses are consuming most of your income. Consider restructuring your budget.";
    }

    const recommendedSavings = Math.round(totalIncome * 0.2);
    const emergencyFund = Math.round(totalIncome * 0.1);
    const investment = Math.round(totalIncome * 0.15);

    setResult({
      score,
      savings,
      recommendedSavings,
      emergencyFund,
      investment,
      advice,
    });
  };

  const inputStyle =
    "w-full p-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-cyan-400 text-white placeholder-gray-400";

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden pt-20 md:pt-6 p-4 md:p-8">

      {/* Background Effects */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10">

        {/* Header */}
        <div className="mb-8">

          <h1 className="text-3xl md:text-5xl font-bold flex items-center gap-3">
            <Bot className="text-cyan-400 animate-bounce" />
            AI Budget Advisor
          </h1>

          <p className="text-cyan-200 mt-2">
            Smart budgeting recommendations powered by intelligent financial logic
          </p>

        </div>

        {/* Input Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-xl p-6 mb-8">

          <h2 className="text-xl font-semibold mb-5">
            Enter Financial Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <input
              type="number"
              placeholder="Monthly Income"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className={inputStyle}
            />

            <input
              type="number"
              placeholder="Monthly Expenses"
              value={expenses}
              onChange={(e) => setExpenses(e.target.value)}
              className={inputStyle}
            />

            <input
              type="text"
              placeholder="Financial Goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className={inputStyle}
            />

          </div>

          <button
            onClick={generateBudgetPlan}
            className="
              mt-5
              flex
              items-center
              gap-2
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:scale-105
              active:scale-95
              transition-all
              duration-300
            "
          >
            <Sparkles size={18} />
            Generate AI Budget Plan
          </button>

        </div>

        {/* Results */}
        {result && (
          <>
            {/* Budget Score */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-xl p-6 mb-6">

              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="text-green-400" />
                <h2 className="text-2xl font-bold">
                  Budget Health Score
                </h2>
              </div>

              <h1 className="text-5xl font-bold text-green-400">
                {result.score}/10
              </h1>

            </div>

            {/* Recommendations */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10">
                <h3 className="text-cyan-300 font-semibold">
                  Recommended Savings
                </h3>

                <p className="text-3xl font-bold mt-2">
                  ₹{result.recommendedSavings}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10">
                <h3 className="text-green-300 font-semibold">
                  Emergency Fund
                </h3>

                <p className="text-3xl font-bold mt-2">
                  ₹{result.emergencyFund}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10">
                <h3 className="text-purple-300 font-semibold">
                  Investment
                </h3>

                <p className="text-3xl font-bold mt-2">
                  ₹{result.investment}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/10">
                <h3 className="text-yellow-300 font-semibold">
                  Current Savings
                </h3>

                <p className="text-3xl font-bold mt-2">
                  ₹{result.savings}
                </p>
              </div>

            </div>

            {/* Advice */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 shadow-xl p-6 mt-6">

              <div className="flex items-center gap-3 mb-4">
                <Wallet className="text-cyan-400" />
                <h2 className="text-2xl font-bold">
                  AI Recommendation
                </h2>
              </div>

              <p className="text-gray-200 leading-relaxed">
                {result.advice}
              </p>

              <div className="mt-4 text-cyan-300">
                🎯 Financial Goal: {goal}
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default AiBudgeting;