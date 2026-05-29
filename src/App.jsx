import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Dashboard from "./Component/Dashboard";
import Expenses from "./Component/Expenses";
import Profile from "./Component/Profile";
import Incomes from "./Component/Incomes";
import Budgets from "./Component/Budgets";
import AiBudgeting from "./Component/AiBudgeting";
import Upgrade from "./Component/Upgrade";
import Login from "./Component/Login";
import ProtectedRoute from "./Component/ProtectedRoute";
import Layout from "./Layout";

function App() {
  const [isAuth, setIsAuth] = useState(false);

  return (
    <div className="bg-gray-300 min-h-screen">
      <Routes>
        {/* Login Route */}
        <Route
          path="/login"
          element={<Login setIsAuth={setIsAuth} />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute isauth={isAuth} />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/incomes" element={<Incomes />} />
            <Route path="/budgets" element={<Budgets />} />
            <Route path="/aibudgeting" element={<AiBudgeting />} />
            <Route path="/upgrade" element={<Upgrade />} />
          </Route>
        </Route>

        {/* Redirect any unknown route */}
        <Route
          path="*"
          element={
            isAuth ? (
              <Navigate to="/" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;