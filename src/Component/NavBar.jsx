import {
Wallet,
LayoutDashboard,
CircleDollarSign,
PiggyBank,
BanknoteArrowDown,
ShieldCheck,
Bot,
Menu,
X,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

function NavBar() {
const navigate = useNavigate();
const location = useLocation();
const [open, setOpen] = useState(false);

const activeClass = (path) =>
location.pathname === path
? "bg-cyan-500/20 border border-cyan-500/30 text-white"
: "";

const baseBtn =
"group flex items-center gap-3 px-4 py-4 rounded-2xl text-gray-300 hover:text-white hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-transparent transition-all duration-300 hover:translate-x-2";

const NavItems = () => (
<>
<button
onClick={() => {
navigate("/");
setOpen(false);
}}
className={`${baseBtn} ${activeClass("/")}`}
> <LayoutDashboard className="group-hover:rotate-6 transition-transform duration-300" />
Dashboard </button>


  <button
    onClick={() => {
      navigate("/Incomes");
      setOpen(false);
    }}
    className={`${baseBtn} ${activeClass("/Incomes")}`}
  >
    <CircleDollarSign className="group-hover:rotate-6 transition-transform duration-300" />
    Incomes
  </button>

  <button
    onClick={() => {
      navigate("/Budgets");
      setOpen(false);
    }}
    className={`${baseBtn} ${activeClass("/Budgets")}`}
  >
    <PiggyBank className="group-hover:rotate-6 transition-transform duration-300" />
    Budgets
  </button>

  <button
    onClick={() => {
      navigate("/Expenses");
      setOpen(false);
    }}
    className={`${baseBtn} ${activeClass("/Expenses")}`}
  >
    <BanknoteArrowDown className="group-hover:rotate-6 transition-transform duration-300" />
    Expenses
  </button>

  <button
    onClick={() => {
      navigate("/AiBudgeting");
      setOpen(false);
    }}
    className={`${baseBtn} ${activeClass("/AiBudgeting")}`}
  >
    <Bot className="group-hover:rotate-6 transition-transform duration-300" />
    AI Budgeting
  </button>

  <button
    onClick={() => {
      navigate("/Upgrade");
      setOpen(false);
    }}
    className={`${baseBtn} ${activeClass("/Upgrade")}`}
  >
    <ShieldCheck className="group-hover:rotate-6 transition-transform duration-300" />
    Upgrade
  </button>
</>


);

return (
<>
{/* Mobile Top Bar */} <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-4 bg-slate-900/90 backdrop-blur-xl border-b border-white/10">


    <div className="flex items-center gap-3">
      <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600">
        <Wallet className="h-5 w-5 text-white" />
      </div>

      <h1 className="font-bold text-lg text-white">
        FinanTrack
      </h1>
    </div>

    <button
      onClick={() => setOpen(true)}
      className="text-white hover:scale-110 transition"
    >
      <Menu size={28} />
    </button>

  </div>

  {/* Mobile Drawer */}
  {open && (
    <div className="fixed inset-0 bg-black/60 z-50">

      <div className="w-72 bg-slate-900 h-full p-6 flex flex-col shadow-2xl">

        <div className="flex justify-between items-center mb-8">

          <div className="flex items-center gap-3">

            <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600">
              <Wallet className="h-5 w-5 text-white" />
            </div>

            <h1 className="font-bold text-xl text-white">
              FinanTrack
            </h1>

          </div>

          <button
            onClick={() => setOpen(false)}
            className="text-white"
          >
            <X />
          </button>

        </div>

        <div className="flex flex-col gap-2">
          <NavItems />
        </div>

        <div
          onClick={() => {
            navigate("/Profile");
            setOpen(false);
          }}
          className="mt-auto bg-white/5 rounded-2xl p-4 border border-white/10 cursor-pointer hover:bg-white/10 transition"
        >

          <div className="flex items-center gap-3">

            <img
              src="https://tse4.mm.bing.net/th/id/OIP.ggBRADGHUw55UEqLPwkl-gHaHa?pid=Api&P=0&h=180"
              alt="profile"
              className="w-12 h-12 rounded-full border-2 border-cyan-500"
            />

            <div>
              <h3 className="font-semibold text-white">
                Sachin Kumar
              </h3>

              <p className="text-xs text-gray-400">
                Guest User
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )}

  {/* Desktop Sidebar */}
  <div className="hidden md:flex fixed top-0 left-0 h-screen w-72 bg-slate-900/90 backdrop-blur-xl border-r border-white/10 p-6 flex-col">

    <div className="flex items-center gap-3 mb-10">

      <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg">
        <Wallet className="h-6 w-6 text-white" />
      </div>

      <div>
        <h1 className="font-bold text-xl text-white">
          FinanTrack
        </h1>

        <p className="text-xs text-gray-400">
          Personal Finance
        </p>
      </div>

    </div>

    <div className="flex flex-col gap-2">
      <NavItems />
    </div>

    <div
      onClick={() => navigate("/Profile")}
      className="mt-auto bg-white/5 rounded-2xl p-4 border border-white/10 cursor-pointer hover:bg-white/10 transition"
    >

      <div className="flex items-center gap-3">

        <img
          src="https://tse4.mm.bing.net/th/id/OIP.ggBRADGHUw55UEqLPwkl-gHaHa?pid=Api&P=0&h=180"
          alt="profile"
          className="w-12 h-12 rounded-full border-2 border-cyan-500"
        />

        <div>
          <h3 className="font-semibold text-white">
            Sachin Kumar
          </h3>

          <p className="text-xs text-gray-400">
            Guest User
          </p>
        </div>

      </div>

    </div>

  </div>
</>


);
}

export default NavBar;
