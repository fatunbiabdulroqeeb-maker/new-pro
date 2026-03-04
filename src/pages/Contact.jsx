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
        <div className="animate-fadeIn">
            <section className="py-12">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-bold mb-4 text-gradient">Get In Touch</h1>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">Have questions or want to collaborate? We'd love to hear from you. Reach out to us and let's create something amazing together.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="p-6 bg-card-bg border border-border rounded-xl text-center hover-lift hover:border-primary">
                        <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
                            <span className="text-xl">✉️</span>
                        </div>
                        <h4 className="font-bold mb-2 text-lg">Email</h4>
                        <p className="text-text-muted">{appData.contactInfo.email}</p>
                        <p className="text-text-muted text-sm">Response within 24 hours</p>
                    </div>
                    <div className="p-6 bg-card-bg border border-border rounded-xl text-center hover-lift hover:border-primary">
                        <div className="w-12 h-12 bg-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                            <span className="text-xl">📞</span>
                        </div>
                        <h4 className="font-bold mb-2 text-lg">Phone</h4>
                        <p className="text-text-muted">{appData.contactInfo.phone}</p>
                        <p className="text-text-muted text-sm">Mon-Fri, 9AM-6PM </p>
                    </div>
                    <div className="p-6 bg-card-bg border border-border rounded-xl text-center hover-lift hover:border-primary">
                        <div className="w-12 h-12 bg-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                            <span className="text-xl">📍</span>
                        </div>
                        <h4 className="font-bold mb-2 text-lg">Location</h4>
                        <p className="text-text-muted">{appData.contactInfo.location}</p>
                        <p className="text-text-muted text-sm">Available for any kind of collaboration</p>
                    </div>
                </div>

                <div className="max-w-2xl mx-auto">
                    <div className="mb-8 p-8 bg-card-bg border border-primary/20 rounded-xl">
                        <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                />
                            </div>
                            <input
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="input-field"
                            />
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                rows="6"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="input-field resize-none"
                            ></textarea>
                            <button 
                                type="submit" 
                                className="w-full py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-all hover:shadow-glow shadow-lg hover:-translate-y-1 cursor-pointer"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    <div className="p-6 bg-card-bg border border-border rounded-xl">
                        <h3 className="font-bold mb-4 text-lg">FAQ</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="font-semibold text-text mb-2">What's your typical response time?</p>
                                <p className="text-text-muted text-sm">We aim to respond to all inquiries within 24 business hours.</p>
                            </div>
                            <div>
                                <p className="font-semibold text-text mb-2">Do you offer free consultations?</p>
                                <p className="text-text-muted text-sm">Yes! We offer a free 30-minute consultation to discuss your project needs.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
