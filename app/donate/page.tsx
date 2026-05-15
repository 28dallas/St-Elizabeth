"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function DonatePage() {
    const [amount, setAmount] = useState("1000");
    const [custom, setCustom] = useState("");

    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6668.JPG" alt="Donate" fill className="object-cover" />
                    <div className="absolute inset-0 bg-ink/70" />
                </div>
                <div className="relative z-10 text-center max-w-3xl mx-auto px-4 pt-24 pb-20">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold font-sans font-bold tracking-widest uppercase mb-4">
                        Make a Difference
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                        Give a Girl Her Future
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/80 font-sans text-lg leading-relaxed">
                        Every contribution directly supports the girls of St. Elizabeth Morpus — keeping them safe, educated, and empowered.
                    </motion.p>
                </div>
            </section>

            {/* Photo strip */}
            <div className="grid grid-cols-4 h-40 overflow-hidden">
                {['/img/DSC_6669.JPG', '/img/DSC_6670.JPG', '/img/DSC_6671.JPG', '/img/DSC_6672.JPG'].map((src, i) => (
                    <div key={i} className="relative overflow-hidden">
                        <Image src={src} alt="Students" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            {/* Donation options */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Causes */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="font-display font-bold text-3xl text-ink mb-8">Where Your Money Goes</h2>
                        {[
                            { title: '🔨 Phoenix Rebuild', desc: 'Rebuild the dormitory destroyed in the February 2026 fire. 132 girls need permanent shelter.', href: '/rebuild', urgent: true, img: '/img/DSC_6639.JPG' },
                            { title: '📚 Scholarship Fund', desc: 'Sponsor a vulnerable girl\'s full school fees, uniform, and supplies for one academic year.', href: '/contact', urgent: false, img: '/img/DSC_6615.JPG' },
                            { title: '💻 Digital Centre', desc: 'Expand computer access and internet connectivity for all 487+ students.', href: '/stem-hub', urgent: false, img: '/img/DSC_6636.JPG' },
                            { title: '🌿 Going Green', desc: 'Fund tree nurseries, seedlings, and environmental education programmes.', href: '/green', urgent: false, img: '/img/DSC_6609.JPG' },
                        ].map((cause, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`flex gap-4 p-6 rounded-2xl border ${cause.urgent ? 'border-crisis-red bg-red-50' : 'border-gray-100 bg-gray-50'}`}
                            >
                                <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                                    <Image src={cause.img} alt={cause.title} fill className="object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-display font-bold text-lg text-ink mb-1">{cause.title}</h3>
                                    <p className="font-sans text-sm text-gray-600 mb-3">{cause.desc}</p>
                                    <Link href={cause.href} className="font-sans text-sm font-semibold text-emerald-primary hover:underline">
                                        Learn more →
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Quick donate */}
                    <div className="bg-white border border-gray-100 rounded-3xl shadow-xl p-8 h-fit sticky top-24">
                        <h3 className="font-display font-bold text-2xl text-ink mb-2">Quick Donate</h3>
                        <p className="font-sans text-gray-500 text-sm mb-6">Via M-Pesa Paybill</p>
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            {['500', '1000', '5000'].map(p => (
                                <button key={p} onClick={() => { setAmount(p); setCustom(''); }}
                                    className={`py-2 rounded-lg font-sans font-semibold text-sm transition-all ${amount === p && !custom ? 'bg-emerald-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-emerald-primary/10'}`}>
                                    {p}
                                </button>
                            ))}
                        </div>
                        <input type="number" placeholder="Custom amount" value={custom}
                            onChange={e => { setCustom(e.target.value); setAmount(e.target.value); }}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-sans mb-6 focus:outline-none focus:ring-2 focus:ring-emerald-primary" />
                        <div className="bg-gray-50 rounded-xl p-4 text-center mb-6">
                            <p className="text-xs text-gray-500 font-sans uppercase tracking-wider mb-1">M-Pesa Paybill</p>
                            <p className="font-display font-bold text-2xl text-emerald-primary">522533</p>
                            <p className="text-sm text-gray-500 font-sans">Account: MORPUS</p>
                        </div>
                        <Link href="/rebuild" className="block w-full bg-crisis-red text-white font-bold py-4 rounded-xl text-center hover:bg-red-800 transition-colors">
                            🔨 Donate to Rebuild
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
