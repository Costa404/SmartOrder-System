import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-neutral-900 font-sans selection:bg-neutral-200">
      {/* O nosso novo componente Navbar */}
      <Navbar />

      {/* Área Principal onde as páginas vão ser injetadas */}
      <main className="max-w-6xl mx-auto py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
