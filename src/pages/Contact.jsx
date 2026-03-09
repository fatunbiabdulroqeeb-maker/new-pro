import React, { useState } from 'react';
import { useAppData } from '../components/DataStore';

const Contact = () => {
    const { appData } = useAppData();
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you! Your message has been sent.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-bg py-8 md:py-16 animate-fadeIn">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                        Get In Touch
                    </h1>
                    <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
                        Have questions or want to collaborate? We'd love to hear from you. 
                        Reach out and let's create something amazing together.
                    </p>
                </div>

                {/* Contact Info Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 md:mb-16">
                    {/* Email Card */}
                    <div className="group p-8 bg-card-bg border border-border rounded-3xl text-center hover:border-primary/70 transition-all duration-300 hover:-translate-y-2">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                            ✉️
                        </div>
                        <h4 className="font-bold text-xl mb-2 text-text">Email</h4>
                        <p className="text-primary font-medium mb-1">{appData.contactInfo.email}</p>
                        <p className="text-text-muted text-sm">Response within 24 hours</p>
                    </div>

                    {/* Phone Card */}
                    <div className="group p-8 bg-card-bg border border-border rounded-3xl text-center hover:border-primary/70 transition-all duration-300 hover:-translate-y-2">
                        <div className="w-16 h-16 bg-secondary/10 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                            📞
                        </div>
                        <h4 className="font-bold text-xl mb-2 text-text">Phone</h4>
                        <p className="text-primary font-medium mb-1">{appData.contactInfo.phone}</p>
                        <p className="text-text-muted text-sm">Mon-Fri, 9AM–6PM</p>
                    </div>

                    {/* Location Card */}
                    <div className="group p-8 bg-card-bg border border-border rounded-3xl text-center hover:border-primary/70 transition-all duration-300 hover:-translate-y-2">
                        <div className="w-16 h-16 bg-accent/10 rounded-2xl mx-auto mb-6 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                            📍
                        </div>
                        <h4 className="font-bold text-xl mb-2 text-text">Location</h4>
                        <p className="text-primary font-medium mb-1">{appData.contactInfo.location}</p>
                        <p className="text-text-muted text-sm">Available for collaboration</p>
                    </div>
                </div>

                <div className="max-w-2xl mx-auto">
                    {/* Contact Form */}
                    <div className="bg-card-bg border border-border rounded-3xl p-8 md:p-10 mb-10">
                        <h2 className="text-2xl font-bold mb-8 text-text">Send us a Message</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name + Email */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-5 py-3.5 bg-bg border border-border rounded-2xl focus:border-primary focus:outline-none text-text placeholder:text-text-muted transition-all"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-5 py-3.5 bg-bg border border-border rounded-2xl focus:border-primary focus:outline-none text-text placeholder:text-text-muted transition-all"
                                    />
                                </div>
                            </div>

                            {/* Subject */}
                            <input
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 bg-bg border border-border rounded-2xl focus:border-primary focus:outline-none text-text placeholder:text-text-muted transition-all"
                            />

                            {/* Message */}
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                rows={6}
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 bg-bg border border-border rounded-3xl focus:border-primary focus:outline-none text-text placeholder:text-text-muted resize-y transition-all"
                            />

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full py-4 bg-primary hover:bg-primary/90 active:bg-primary/95 text-white font-semibold text-lg rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 shadow-lg"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* FAQ Section */}
                    <div className="bg-card-bg border border-border rounded-3xl p-8 md:p-10">
                        <h3 className="font-bold text-2xl mb-6 text-text">Frequently Asked Questions</h3>
                        <div className="space-y-8">
                            <div>
                                <p className="font-semibold text-text mb-2 text-lg">What's your typical response time?</p>
                                <p className="text-text-muted leading-relaxed">
                                    We aim to respond to all inquiries within 24 business hours.
                                </p>
                            </div>
                            <div>
                                <p className="font-semibold text-text mb-2 text-lg">Do you offer free consultations?</p>
                                <p className="text-text-muted leading-relaxed">
                                    Yes! We offer a free 30-minute consultation to discuss your project needs.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;