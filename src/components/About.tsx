const About = () => {
    return (
        <div
            id="about"
            className="px-12 py-16 flex gap-16 bg-gradient-to-r from-gray-50 to-gray-100 rounded-3xl"
        >

            {/* LEFT CONTENT */}
            <div className="flex-1 max-w-2xl">
                <h2 className="text-4xl font-bold text-gray-900">About Me</h2>

                <p className="mt-4 text-gray-600 text-lg leading-relaxed">
                    I am a React.js Developer with 3+ years of experience building scalable and high-performance web applications using modern frontend technologies. I specialize in React, TypeScript, and component-driven architecture with a strong focus on performance and user experience.
                </p>

                <p className="mt-3 text-gray-500 leading-relaxed">
                    I also bring backend expertise in Java, Spring Boot, Microservices, and Node.js, enabling me to design and deliver complete end-to-end solutions.
                </p>

                {/* STATS */}
                <div className="mt-8 flex gap-10">

                    <div>
                        <h3 className="text-green-500 font-bold text-xl">3+</h3>
                        <p className="text-sm text-gray-500">Years Experience</p>
                    </div>

                    <div>
                        <h3 className="text-blue-500 font-bold text-xl">10+</h3>
                        <p className="text-sm text-gray-500">Projects</p>
                    </div>

                    <div>
                        <h3 className="text-purple-500 font-bold text-xl">Full Stack</h3>
                        <p className="text-sm text-gray-500">Capability</p>
                    </div>

                </div>
            </div>

            {/* RIGHT SIDE CARDS */}
            <div className="flex-1 grid grid-cols-2 gap-6">

                {/* CARD */}
                <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
                    <h3 className="text-blue-500 font-bold text-lg">Frontend</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        React, TypeScript, JavaScript, HTML, CSS, Tailwind
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
                    <h3 className="text-purple-500 font-bold text-lg">Backend</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        Java, Spring Boot, Microservices, Node.js
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
                    <h3 className="text-green-500 font-bold text-lg">Focus</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        Scalable architecture & performance optimization
                    </p>
                </div>

                <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition">
                    <h3 className="text-orange-500 font-bold text-lg">Strength</h3>
                    <p className="text-sm text-gray-600 mt-2">
                        Clean UI, reusable components, system design
                    </p>
                </div>

            </div>
        </div>
    );
};

export default About;