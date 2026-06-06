import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import AppSidebar from "../pages/Dashboard/components/Sidebar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex flex-1">
        <AppSidebar />

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>

    </div>
  );
}