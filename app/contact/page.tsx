"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin, FiSend } from "react-icons/fi";

export default function ContactPage() {
    const [sent, setSent] = useState(false);

    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative h-64 overflow-hidden">
                <Image src="/img/DSC_6627.JPG" alt="Contact" fill className="object-cover" />
                <div className="absolute inset-0 bg-emerald-primary/70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-16">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-display font-bold text-white">
                        Contact Us
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/80 font-sans mt-3">
                        We'd love to hear from you
                    </motion.p>
                </div>
            </section>

            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left: Info */}
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}>
                        <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
                            <Image src="/img/DSC_6632.JPG" alt="School" fill className="object-cover" />
                        </div>
                        <h2 className="font-display font-bold text-3xl text-ink mb-8">Get in Touch</h2>
                        <div className="space-y-6">
                            {[
                                { icon: <FiPhone />, label: 'Phone', value: '0724 578 225' },
                                { icon: <FiMail />, label: 'Email', value: 'stelizabethgirlsmorpus@gmail.com' },
                                { icon: <FiMapPin />, label: 'Address', value: 'Morpus, Kipkomo Sub-County, West Pokot County, Kenya' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                                    <div className="w-10 h-10 bg-emerald-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="font-sans text-xs text-gray-500 uppercase tracking-wide mb-1">{item.label}</p>
                                        <p className="font-sans font-semibold text-ink">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Photo strip */}
                        <div className="grid grid-cols-3 gap-3 mt-8 h-36">
                            {['/img/DSC_6653.JPG', '/img/DSC_6657.JPG', '/img/DSC_6661.JPG'].map((src, i) => (
                                <div key={i} className="relative rounded-xl overflow-hidden">
                                    <Image src={src} alt="School" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}>
                        <div className="bg-white border border-gray-100 rounded-3xl shadow-lg p-8">
                            <h3 className="font-display font-bold text-2xl text-ink mb-6">Send a Message</h3>
                            {sent ? (
                                <div className="text-center py-12">
                                    <div className="text-5xl mb-4">✅</div>
                                    <h4 className="font-display font-bold text-xl text-ink mb-2">Message Sent!</h4>
                                    <p className="font-sans text-gray-600">We'll get back to you as soon as possible.</p>
                                </div>
                            ) : (
                                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">First Name</label>
                                            <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary" />
                                        </div>
                                        <div>
                                            <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                                            <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">Email</label>
                                        <input type="email" required className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary" />
                                    </div>
                                    <div>
                                        <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">Subject</label>
                                        <select className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary">
                                            <option>General Enquiry</option>
                                            <option>Admissions</option>
                                            <option>Donations & Support</option>
                                            <option>Media & Press</option>
                                            <option>Partnership</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">Message</label>
                                        <textarea required rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary resize-none" />
                                    </div>
                                    <button type="submit" className="w-full bg-emerald-primary hover:bg-emerald-secondary text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                                        <FiSend /> Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
