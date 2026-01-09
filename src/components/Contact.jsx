import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

const Contact = () => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);

        // Now reading from the .env file safely
        const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                setIsSending(false);
                setStatusMessage("Message sent successfully! I'll get back to you soon.");
                form.current.reset(); // Clears the form fields
            })
            .catch((error) => {
                setIsSending(false);
                setStatusMessage("Failed to send. Please check your connection or IDs.");
                console.error("EmailJS Error:", error.text);
            });
    };

    return (
        <section id="contact" className="py-20 px-4 bg-slate-50 dark:bg-slate-900/50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-slate-900 dark:text-white">Get In Touch</h2>
                    <p className="text-slate-600 dark:text-slate-400">Have a project in mind? Let's talk.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white">Email</h3>
                                <p className="text-slate-600 dark:text-slate-400">{PERSONAL_DETAILS.email}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white">Phone</h3>
                                <p className="text-slate-600 dark:text-slate-400">{PERSONAL_DETAILS.phone}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white">Location</h3>
                                <p className="text-slate-600 dark:text-slate-400">{PERSONAL_DETAILS.location}</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form ref={form} onSubmit={sendEmail} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition dark:text-white"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition dark:text-white"
                                    placeholder="email@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    required
                                    className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none transition dark:text-white"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSending}
                                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
                            >
                                {isSending ? "Sending..." : (
                                    <>
                                        Send Message <Send size={18} />
                                    </>
                                )}
                            </button>

                            {statusMessage && (
                                <p className={`text-center text-sm font-medium mt-4 ${statusMessage.includes("success") ? "text-green-500" : "text-red-500"}`}>
                                    {statusMessage}
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;