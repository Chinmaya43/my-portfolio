import { useState } from "react";
import { askAI } from "../services/ai";

const ResumeAnalyzer = () => {
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);

    const analyze = async () => {
        setLoading(true);
        setResult(""); // ✅ clear old result before new request

        try {
            const res = await askAI(
                "Analyze this frontend developer resume and provide strengths, improvements, and summary"
            );

            setResult(res || "No response from AI");
        } catch (error) {
            console.error(error);
            setResult("Something went wrong. Please try again.");
        }

        setLoading(false);
    };

    return (
        <div
            id="resume"
            className="px-12 py-16 min-h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] text-white"
        >

            {/* HEADER */}
            <div className="max-w-2xl">
                <h2 className="text-4xl font-bold">Resume Analyzer</h2>
                <p className="mt-3 text-gray-400">
                    View your resume and get AI-powered feedback to improve your profile.
                </p>
            </div>

            {/* MAIN GRID */}
            <div className="mt-10 grid grid-cols-2 gap-8">

                {/* LEFT → PDF VIEW */}
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl overflow-hidden shadow-lg">
                    <iframe
                        src="/resume.pdf"
                        title="Resume"
                        className="w-full h-[600px]"
                    ></iframe>
                </div>

                {/* RIGHT → AI RESULT */}
                <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 shadow-lg flex flex-col">

                    <h3 className="text-xl font-semibold mb-4">AI Analysis</h3>

                    {/* BUTTON */}
                    <button
                        onClick={analyze}
                        disabled={loading}
                        className="bg-green-500 px-5 py-2 rounded-lg hover:bg-green-600 transition disabled:opacity-50"
                    >
                        {loading ? "Analyzing..." : "Analyze Resume"}
                    </button>

                    {/* RESULT */}
                    <div className="mt-6 flex-1 overflow-auto text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                        {loading
                            ? "Analyzing your resume..."
                            : result
                                ? result
                                : "Click 'Analyze Resume' to see insights."}
                    </div>

                    {/* DOWNLOAD */}
                    <a
                        href="/resume.pdf"
                        download
                        className="mt-6 inline-block text-center border border-white/20 px-4 py-2 rounded-lg hover:bg-white/10"
                    >
                        Download Resume
                    </a>

                </div>

            </div>

        </div>
    );
};

export default ResumeAnalyzer;