import NavBar from "./Component/NavBar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="min-h-screen">
      <NavBar />

      <div className="md:ml-64">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;