import { useParams } from "react-router-dom";

const ProjectDetail = () => {
    const { id } = useParams();

    const data: any = {
        ehr: {
            title: "EHR Dashboard",
            description:
                "A scalable healthcare analytics platform designed to manage patient records, monitor clinical workflows, and deliver real-time insights for better decision-making.",

            features: [
                "Patient data management system",
                "Real-time analytics dashboard",
                "Responsive UI for doctors & staff",
                "REST API integration",
            ],

            tech: ["React", "TypeScript", "Spring Boot", "MySQL"],

            impact:
                "Improved efficiency in patient data handling and enabled faster clinical decisions through data visualization.",
        },

        telemedicine: {
            title: "Telemedicine Platform",
            description:
                "A full-stack telehealth application that enables seamless appointment booking, secure video consultations, and real-time communication between patients and doctors.",

            features: [
                "Appointment scheduling system",
                "Video consultation module",
                "Authentication & user roles",
                "Secure data handling",
            ],

            tech: ["React", "Node.js", "Spring Boot", "MongoDB"],

            impact:
                "Enhanced accessibility to healthcare services and streamlined communication between patients and healthcare providers.",
        },
    };

    const project = data[id as string];

    if (!project) return <div>Project Not Found</div>;

    return (
        <div className="ml-64 px-12 py-16 min-h-screen bg-gray-50">

            <div className="max-w-4xl">

                {/* TITLE */}
                <h1 className="text-4xl font-bold text-slate-900">
                    {project.title}
                </h1>

                {/* DESCRIPTION */}
                <p className="mt-4 text-gray-600 leading-relaxed">
                    {project.description}
                </p>

                {/* TECH STACK */}
                <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t: string) => (
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm">
                            {t}
                        </span>
                    ))}
                </div>

                {/* FEATURES */}
                <div className="mt-10">
                    <h3 className="text-xl font-semibold">Key Features</h3>
                    <ul className="mt-4 space-y-2 text-gray-600">
                        {project.features.map((f: string) => (
                            <li>✔ {f}</li>
                        ))}
                    </ul>
                </div>

                {/* IMPACT */}
                <div className="mt-10 p-6 bg-white rounded-2xl shadow border">
                    <h3 className="font-semibold text-lg">Impact</h3>
                    <p className="mt-2 text-gray-600">{project.impact}</p>
                </div>

            </div>
        </div>
    );
};

export default ProjectDetail;