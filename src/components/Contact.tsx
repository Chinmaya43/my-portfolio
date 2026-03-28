import { useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    // HANDLE INPUT CHANGE
    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // SEND EMAIL
    const sendEmail = (e: any) => {
        e.preventDefault();

        emailjs
            .send(
                "YOUR_SERVICE_ID",   // replace
                "YOUR_TEMPLATE_ID",  // replace
                {
                    from_name: form.name,
                    from_email: form.email,
                    message: form.message,
                },
                "YOUR_PUBLIC_KEY"    // replace
            )
            .then(() => {
                alert("Message sent successfully!");
                setForm({ name: "", email: "", message: "" });
            })
            .catch(() => {
                alert("Failed to send message.");
            });
    };

    return (
        <div id="contact" className="py-16">

            <div className="grid grid-cols-2 gap-12 items-center">

                {/* LEFT SIDE */}
                <div>

                    <h2 className="text-4xl font-bold text-slate-900">
                        Let’s Connect
                    </h2>

                    <p className="mt-4 text-gray-600 max-w-md">
                        Experienced React Developer with a strong foundation in full stack technologies.
                        Skilled in building modern, scalable, and user-centric applications.
                        Actively seeking opportunities to contribute to high-impact products.
                        Feel free to reach out to discuss potential roles or collaborations.
                    </p>

                    {/* CONTACT DETAILS */}
                    <div className="mt-8 space-y-4 text-sm text-gray-700">

                        {/* EMAIL */}
                        <div className="flex items-center gap-3">
                            <span className="text-green-500 text-lg">📧</span>
                            <span className="font-medium">Email:</span>
                            <a
                                href="mailto:cjena5797@gmail.com"
                                className="text-blue-500 hover:underline"
                            >
                                cjena5797@gmail.com
                            </a>
                        </div>

                        {/* PHONE */}
                        <div className="flex items-center gap-3">
                            <span className="text-green-500 text-lg">📞</span>
                            <span className="font-medium">Phone:</span>
                            <a
                                href="tel:+919980844252"
                                className="text-blue-500 hover:underline"
                            >
                                +91 9980844252
                            </a>
                        </div>

                        {/* LINKEDIN */}
                        {/* <div className="flex items-center gap-3">
                            <span className="text-green-500 text-lg">🔗</span>
                            <span className="font-medium">LinkedIn:</span>
                            <a
                                href="https://linkedin.com/in/your-profile"
                                target="_blank"
                                className="text-blue-500 hover:underline"
                            >
                                View Profile
                            </a>
                        </div> */}

                    </div>

                    {/* AVAILABILITY */}
                    <p className="mt-6 text-green-600 text-sm font-medium">
                        ● Available for Work
                    </p>

                </div>

                {/* RIGHT SIDE FORM */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border">

                    <h3 className="text-lg font-semibold mb-4">Send Message</h3>

                    <form onSubmit={sendEmail} className="space-y-4">

                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        />

                        <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Your Email"
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        />

                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Your Message"
                            rows={4}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                        />

                        <button className="w-full bg-green-500 text-white py-3 rounded-xl hover:bg-green-600 transition shadow">
                            Send Message
                        </button>

                    </form>

                </div>

            </div>
        </div>
    );
};

export default Contact;