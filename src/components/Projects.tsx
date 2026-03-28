import { useNavigate } from "react-router-dom";

const Projects = () => {
    const navigate = useNavigate();

    const projects = [
        {
            id: "ehr",
            title: "EHR Dashboard",
            desc: "A scalable healthcare analytics platform for managing patient records, real-time insights, and clinical workflows with performance-focused UI.",
        },
        {
            id: "telemedicine",
            title: "Telemedicine Platform",
            desc: "A full-stack telehealth solution enabling appointment scheduling, secure video consultations, and seamless doctor-patient interaction.",
        },
    ];

    return (
        <div
            id="projects"
            className="px-12 py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white rounded-3xl"
        >

            {/* HEADER */}
            <div className="max-w-2xl">
                <h2 className="text-4xl font-bold">Projects</h2>
                <p className="mt-3 text-gray-400">
                    Projects built with real-world experience in the Healthcare domain, focusing on scalable, performance-driven applications.
                </p>
            </div>

            {/* GRID */}
            <div className="mt-10 grid grid-cols-2 gap-8">

                {projects.map((p) => (
                    <div
                        key={p.id}
                        onClick={() => navigate(`/project/${p.id}`)}
                        className="bg-white text-black p-6 rounded-2xl shadow-md hover:shadow-xl transition hover:-translate-y-1 cursor-pointer"
                    >
                        <h3 className="text-xl font-bold">{p.title}</h3>
                        <p className="text-gray-600 mt-2">{p.desc}</p>

                        <button className="mt-4 text-sm text-green-600 font-medium">
                            View Details →
                        </button>
                    </div>
                ))}

            </div>

        </div>
    );
};

export default Projects;