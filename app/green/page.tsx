"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function GreenPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6609.JPG" alt="Green campus" fill className="object-cover" />
                    <div className="absolute inset-0 bg-green-900/60" />
                </div>
                <div className="relative z-10 text-center max-w-3xl mx-auto px-4 pt-24 pb-20">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold font-sans font-bold tracking-widest uppercase mb-4">
                        Environmental Leadership
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                        St. Elizabeth Goes Green
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/90 font-sans text-lg leading-relaxed">
                        50,000+ trees planted. 12+ women's groups. A school compound transformed into West Pokot's most ambitious environmental project.
                    </motion.p>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-50 border-b border-green-100">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { stat: '50,000+', label: 'Trees & Seedlings' },
                        { stat: '12+', label: "Women's Groups" },
                        { stat: '3', label: 'Tree Nurseries' },
                        { stat: '487+', label: 'Students Involved' },
                    ].map((item, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                            <p className="font-display font-bold text-4xl text-green-700 mb-2">{item.stat}</p>
                            <p className="font-sans text-sm uppercase tracking-wide text-gray-600">{item.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Photo grid */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
                        {[
                            '/img/DSC_6613.JPG', '/img/DSC_6618.JPG', '/img/DSC_6622.JPG',
                            '/img/DSC_6626.JPG', '/img/DSC_6631.JPG', '/img/DSC_6635.JPG',
                        ].map((src, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.08 }}
                                className={`relative rounded-2xl overflow-hidden ${i === 0 ? 'md:col-span-2 h-72' : 'h-52'}`}
                            >
                                <Image src={src} alt="Green campus" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>

                    {/* Story */}
                    <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}>
                            <h2 className="font-display font-bold text-4xl text-ink mb-6">How It Started</h2>
                            <p className="font-sans text-gray-700 leading-relaxed mb-4">
                                In March 2024, Principal Caroline Menach led a community-wide initiative that brought together local women's groups to establish tree nurseries across the school compound. What began as an environmental education project quickly became a movement.
                            </p>
                            <p className="font-sans text-gray-700 leading-relaxed mb-4">
                                Cone kitchen gardens were established. Students participate in planting and nurturing sessions as part of their Environmental Science curriculum. The national government took notice — the Going Green initiative was covered by Standard Media as a model for community-led environmental education.
                            </p>
                            <p className="font-serif text-lg italic text-green-700 border-l-4 border-green-400 pl-4">
                                "Environmental transformation is possible even in resource-constrained communities — when leadership, community, and vision align."
                            </p>
                            <p className="font-sans text-xs text-gray-500 mt-2">— Standard Media, 2024</p>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}>
                            <div className="relative h-80 rounded-2xl overflow-hidden">
                                <Image src="/img/DSC_6640.JPG" alt="Tree planting" fill className="object-cover" />
                            </div>
                        </motion.div>
                    </div>

                    {/* More photos */}
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-3 h-44 mb-16">
                        {['/img/DSC_6644.JPG', '/img/DSC_6648.JPG', '/img/DSC_6652.JPG', '/img/DSC_6656.JPG', '/img/DSC_6660.JPG'].map((src, i) => (
                            <div key={i} className="relative rounded-xl overflow-hidden">
                                <Image src={src} alt="Green initiative" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="bg-green-700 text-white rounded-3xl p-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 z-0">
                            <Image src="/img/DSC_6664.JPG" alt="Green" fill className="object-cover opacity-20" />
                        </div>
                        <div className="relative z-10">
                            <h2 className="font-display font-bold text-3xl mb-4">Support Our Green Initiative</h2>
                            <p className="font-sans text-white/90 mb-8 max-w-xl mx-auto">Help us plant more trees, expand our nurseries, and make St. Elizabeth the greenest school in West Pokot.</p>
                            <Link href="/donate" className="inline-block bg-gold text-white font-bold py-4 px-10 rounded-full hover:bg-gold/90 transition-colors shadow-xl">
                                🌿 Donate to Going Green
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
