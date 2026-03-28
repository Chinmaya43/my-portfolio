
const Hero = () => {
    const scrollToSection = (id: string) => {
        const section = document.getElementById(id);
        section?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div
            id="hero"
            className="flex items-center justify-between gap-12 min-h-[80vh]"
        >
            {/* LEFT CONTENT */}
            <div className="flex-1 max-w-2xl">

                {/* HEADING */}
                <h1 className="text-5xl font-bold leading-tight text-slate-900">
                    Building Scalable{" "}
                    <span className="text-green-500">Frontend</span> &{" "}
                    <span className="text-blue-500">Full Stack</span> Applications
                </h1>

                {/* DESCRIPTION */}
                <p className="mt-5 text-gray-600 text-lg leading-relaxed">
                    React.js Developer with 3+ years of experience building high-performance,
                    scalable web applications using modern frontend technologies and backend systems.
                </p>

                {/* BUTTONS */}
                <div className="mt-8 flex gap-4">
                    <button
                        onClick={() => scrollToSection("projects")}
                        className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition shadow-md"
                    >
                        View Projects
                    </button>

                    <button
                        onClick={() => scrollToSection("contact")}
                        className="px-6 py-3 rounded-xl bg-slate-100 text-slate-800 
                            hover:bg-slate-200 transition shadow-sm"
                    >
                        Contact Me
                    </button>
                </div>

                {/* EXTRA INFO */}
                <div className="mt-8 flex gap-8 text-sm text-gray-500">
                    <span>⚡ 3+ Years Experience</span>
                    <span>🚀 Full Stack Developer</span>
                    <span>📍 India</span>
                </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex-shrink-0">

                <img
                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop"
                    alt="AI"
                    className="w-[350px] h-[400px] object-cover rounded-3xl shadow-xl"
                />

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-green-400/20 to-blue-400/20 blur-xl -z-10"></div>

            </div>
        </div>
    );
};

export default Hero;