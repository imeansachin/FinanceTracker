import { useState } from "react";
import { PiggyBank, PlusCircle } from "lucide-react";

function Budgets() {
const [formData, setFormData] = useState({
name: "",
amount: "",
actualSpending: "",
remaing: "",
});

const [budzet, setBudzet] = useState([]);

const handleInput = (e) => {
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
  !formData.actualSpending ||
  !formData.remaing
) {
  alert("Please fill all fields first!");
  return;
}

setBudzet((prev) => [...prev, formData]);

setFormData({
  name: "",
  amount: "",
  actualSpending: "",
  remaing: "",
});


};

const inputStyle =
"w-full p-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-cyan-400 text-white placeholder-gray-400";

return (<div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden pt-17 md:pt-6 p-4 md:p-8">


  {/* Background Glow */}
  <div className="absolute top-10 right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>

  <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>

  <div className="relative z-10">

    {/* Header */}
    <div className="mb-8">
      <h1 className="text-3xl md:text-5xl font-bold flex items-center gap-3">
        <PiggyBank className="animate-bounce" />
        Budget Planner
      </h1>

      <p className="text-cyan-200 mt-2">
        Plan smarter. Save more. Spend wisely.
      </p>
    </div>

    {/* Form + Quote */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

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
        hover:shadow-cyan-500/20
        transition-all
        duration-300
        "
      >
        <h2 className="text-xl font-semibold mb-4">
          Add New Budget
        </h2>

        <div className="space-y-4">

          <input
            className={inputStyle}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInput}
            placeholder="Budget Category"
          />

          <input
            className={inputStyle}
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleInput}
            placeholder="Budget Amount"
          />

          <input
            className={inputStyle}
            type="number"
            name="actualSpending"
            value={formData.actualSpending}
            onChange={handleInput}
            placeholder="Actual Spending"
          />

          <input
            className={inputStyle}
            type="number"
            name="remaing"
            value={formData.remaing}
            onChange={handleInput}
            placeholder="Remaining Budget"
          />

          <button
            type="submit"
            className="
            w-full
            flex
            items-center
            justify-center
            gap-2
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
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
            Add Budget
          </button>

        </div>
      </form>

      {/* Quote Card */}
      <div
        className="
        bg-white/10
        backdrop-blur-xl
        rounded-3xl
        p-8
        border
        border-white/10
        shadow-xl
        flex
        items-center
        justify-center
        hover:scale-[1.02]
        transition-all
        duration-300
        "
      >
        <p className="text-xl md:text-2xl text-center leading-relaxed">
          💡 A budget is telling your money where to go instead of wondering where it went.
        </p>
      </div>

    </div>

    {/* Empty State */}
    {budzet.length === 0 && (
      <div className="text-center text-gray-300 animate-pulse mb-8">
        No budgets added yet 🚀
      </div>
    )}

    {/* Budget Cards */}
    <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

      {budzet.map((items, index) => (
        <li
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
          hover:shadow-cyan-500/20
          transition-all
          duration-300
          "
        >
          <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 font-semibold mb-5">
            {items.name}
          </div>

          <div className="space-y-3 text-gray-200">

            <p>💰 Budget Amount: ₹{items.amount}</p>

            <p>💸 Actual Spending: ₹{items.actualSpending}</p>

            <p>📈 Remaining Budget: ₹{items.remaing}</p>

          </div>
        </li>
      ))}

    </ul>

  </div>
</div>


);
}

export default Budgets;
