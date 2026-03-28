const Skills = () => {
    const tech = {
        frontend: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind", "Redux Toolkit", "Next.js", "Bootstrap", "Material UI", "Thunks"],
        backend: [
            "Java",
            "Spring Boot",
            "Spring MVC",
            "Spring Security",
            "Microservices",
            "REST APIs",
            "Hibernate",
            "JPA",
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "Docker",
            "Redis",
            "Kafka",
            "Maven",
            "Git"
        ],
        database: ["MySQL", "PostgreSQL", "MongoDB"],
        tools: ["Git", "GitHub", "Postman", "Docker", "VS Code"],
    };

    return (
        <div id="skills" className="px-12 py-16">

            {/* HEADER */}
            <div className="max-w-2xl">
                <h2 className="text-4xl font-bold">Tech Stack</h2>
                <p className="mt-3 text-gray-500">
                    Technologies and tools I use to build scalable and high-performance applications.
                </p>
            </div>

            {/* GRID */}
            <div className="mt-10 grid grid-cols-2 gap-8">

                {/* FRONTEND */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h3 className="font-bold mb-4">Frontend</h3>
                    <div className="flex flex-wrap gap-2">
                        {tech.frontend.map((item) => (
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* BACKEND */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h3 className="font-bold mb-4">Backend</h3>
                    <div className="flex flex-wrap gap-2">
                        {tech.backend.map((item) => (
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* DATABASE */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h3 className="font-bold mb-4">Database</h3>
                    <div className="flex flex-wrap gap-2">
                        {tech.database.map((item) => (
                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* TOOLS */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
                    <h3 className="font-bold mb-4">Tools & Other</h3>
                    <div className="flex flex-wrap gap-2">
                        {tech.tools.map((item) => (
                            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg text-sm">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Skills;