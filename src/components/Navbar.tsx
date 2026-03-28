import React from "react";

const Navbar = () => {
    const scrollToSection = (id: string) => {
        const section = document.getElementById(id);

        if (section) {
            const yOffset = -80;
            const y =
                section.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <div className="w-full h-16 bg-white flex items-center justify-between px-10 shadow-sm border-b sticky top-0 z-50">

            {/* Logo */}
            <h1 className="text-xl font-bold">
                <span className="text-green-500">Chinmaya Jena</span>
            </h1>

            {/* Menu */}
            <div className="flex gap-8 text-sm font-medium">
                <button onClick={() => scrollToSection("hero")} className="hover:text-green-500">
                    Home
                </button>

                <button onClick={() => scrollToSection("about")} className="hover:text-green-500">
                    About
                </button>

                <button onClick={() => scrollToSection("projects")} className="hover:text-green-500">
                    Projects
                </button>

                {/* NEW CONTACT */}
                <button onClick={() => scrollToSection("contact")} className="hover:text-green-500">
                    Contact
                </button>
            </div>

            {/* CTA */}
            <button
                onClick={() => scrollToSection("contact")}
                className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600"
            >
                Contact Me
            </button>
        </div>
    );
};

export default Navbar;