import { useState } from "react";
import {
  Receipt,
  PlusCircle,
  CreditCard,
  TrendingDown,
} from "lucide-react";

function Expenses() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    date: "",
  });

  const [expenses, setExpenses] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.amount ||
      !formData.date
    ) {
      alert("Please fill all fields");
      return;
    }

    setExpenses((prev) => [...prev, formData]);

    setFormData({
      name: "",
      amount: "",
      date: "",
    });
  };

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const inputStyle =
    "w-full p-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-red-400 text-white placeholder-gray-400";

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden pt-20 md:pt-6 p-4 md:p-8">

      {/* Background Glow */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-10 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative z-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold flex items-center gap-3">
            <Receipt className="text-red-400 animate-bounce" />
            Expense Tracker
          </h1>

          <p className="text-red-200 mt-2">
            Monitor and control your spending habits
          </p>
        </div>

        {/* Summary Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 shadow-xl mb-8 hover:scale-[1.02] transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-gray-300 text-lg">
                Total Expenses
              </h2>

              <h1 className="text-4xl md:text-5xl font-bold text-red-400 mt-2">
                ₹{totalExpenses}
              </h1>
            </div>

            <TrendingDown className="h-12 w-12 text-red-400" />

          </div>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="
          bg-white/10
          backdrop-blur-xl
          border
          border-white/10
          rounded-3xl
          p-6
          shadow-xl
          mb-8
          "
        >
          <h2 className="text-xl font-semibold mb-5">
            Add New Expense
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <input
              className={inputStyle}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Expense Name"
            />

            <input
              className={inputStyle}
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Amount"
            />

            <input
              className={inputStyle}
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />

          </div>

          <button
            type="submit"
            className="
            mt-5
            flex
            items-center
            gap-2
            bg-gradient-to-r
            from-red-500
            to-pink-600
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
            <PlusCircle size={18} />
            Add Expense
          </button>

        </form>

        {/* Empty State */}
        {expenses.length === 0 && (
          <div className="text-center py-12 text-gray-400 animate-pulse">
            No expenses added yet 💳
          </div>
        )}

        {/* Expense Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {expenses.map((item, index) => (
            <div
              key={index}
              className="
              bg-white/10
              backdrop-blur-xl
              border
              border-white/10
              rounded-3xl
              p-6
              shadow-xl
              hover:-translate-y-2
              hover:scale-105
              hover:shadow-red-500/20
              transition-all
              duration-300
              "
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 text-red-300 font-semibold mb-4">
                💳 {item.name}
              </div>

              <h2 className="text-3xl font-bold text-red-400 mb-3">
                ₹{item.amount}
              </h2>

              <p className="text-gray-300">
                📅 {item.date}
              </p>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Expenses;