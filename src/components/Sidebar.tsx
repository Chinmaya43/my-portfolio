import { useNavigate } from "react-router-dom";

const Sidebar = () => {
    const navigate = useNavigate();

    const goToProjects = () => {
        navigate("/");

        // delay to ensure page loads before scrolling
        setTimeout(() => {
            const section = document.getElementById("projects");
            section?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    };

    return (
        <div className="w-64 h-screen fixed left-0 top-0 
      bg-gradient-to-b from-slate-900 to-slate-800
      border-r border-slate-700 
      text-gray-300 p-6">

            {/* LOGO */}
            <h2 className="text-xl font-semibold mb-10 text-white">
                AI<span className="text-green-400">Portfolio</span>
            </h2>

            {/* MENU */}
            <div className="flex flex-col gap-4 text-sm">

                <div
                    onClick={() => navigate("/")}
                    className="cursor-pointer px-4 py-2 rounded-lg hover:bg-white/10 hover:text-white transition"
                >
                    Dashboard
                </div>

                <div
                    onClick={() => navigate("/resume")}
                    className="cursor-pointer px-4 py-2 rounded-lg hover:bg-white/10 hover:text-white transition"
                >
                    Resume Analyzer
                </div>

                {/* ✅ UPDATED HERE */}
                <div
                    onClick={goToProjects}
                    className="cursor-pointer px-4 py-2 rounded-lg hover:bg-white/10 hover:text-white transition"
                >
                    Case Study
                </div>

            </div>
        </div>
    );
};

export default Sidebar;