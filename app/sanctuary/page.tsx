"use client";

import { motion } from "framer-motion";
import { FiShield, FiHeart, FiStar } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

export default function SanctuaryPage() {
    return (
        <div className="bg-offwhite min-h-screen">
            {/* Hero with photo background */}
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6592.JPG" alt="Sanctuary" fill className="object-cover" />
                    <div className="absolute inset-0 bg-emerald-primary/70" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
                    <span className="text-gold font-sans font-bold tracking-widest uppercase mb-4 block">
                        Our Core Identity
                    </span>
                    <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
                        A Sanctuary for the Dreamer
                    </h1>
                    <p className="text-xl text-white/90 font-sans leading-relaxed">
                        St. Elizabeth Morpus is more than a school. It is a fortified sanctuary where girls from marginalized backgrounds escape early marriage and Female Genital Mutilation to rewrite their destinies.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
                <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <FiShield className="w-10 h-10 text-emerald-primary mx-auto mb-4" />
                        <h3 className="text-4xl font-display font-bold text-ink mb-2">450+</h3>
                        <p className="font-sans text-gray-500 font-medium">Girls Rescued from FGM</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <FiHeart className="w-10 h-10 text-phoenix-orange mx-auto mb-4" />
                        <h3 className="text-4xl font-display font-bold text-ink mb-2">300+</h3>
                        <p className="font-sans text-gray-500 font-medium">Child Marriages Prevented</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <FiStar className="w-10 h-10 text-gold mx-auto mb-4" />
                        <h3 className="text-4xl font-display font-bold text-ink mb-2">120+</h3>
                        <p className="font-sans text-gray-500 font-medium">Full Scholarships Awarded</p>
                    </div>
                </div>

                {/* Photo grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-20 h-56">
                    {['/img/DSC_6595.JPG', '/img/DSC_6600.JPG', '/img/DSC_6606.JPG', '/img/DSC_6610.JPG'].map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="relative rounded-2xl overflow-hidden"
                        >
                            <Image src={src} alt="Student life" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                        </motion.div>
                    ))}
                </div>

                {/* Story section */}
                <div className="grid md:grid-cols-2 gap-12 mb-20">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}>
                        <div className="relative h-72 rounded-2xl overflow-hidden mb-6">
                            <Image src="/img/DSC_6615.JPG" alt="Girls at school" fill className="object-cover" />
                        </div>
                        <h2 className="font-display font-bold text-3xl text-ink mb-4">Why We Exist</h2>
                        <p className="font-sans text-gray-700 leading-relaxed">
                            In Kipkomo Sub-County, West Pokot, girls face extraordinary pressure to undergo FGM and enter early marriages before completing their education. St. Elizabeth Morpus was built to be the answer — a place where every girl who arrives, regardless of how she arrives, is welcomed, protected, and given the tools to build her own future.
                        </p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}>
                        <div className="relative h-72 rounded-2xl overflow-hidden mb-6">
                            <Image src="/img/DSC_6621.JPG" alt="Rescue centre" fill className="object-cover" />
                        </div>
                        <h2 className="font-display font-bold text-3xl text-ink mb-4">The Rescue Centre</h2>
                        <p className="font-sans text-gray-700 leading-relaxed">
                            Since 2002, World Vision has operated a rescue centre within the school compound. Girls who flee FGM or forced marriage can arrive at any hour and be immediately sheltered, counselled, and enrolled. Over 450 girls have passed through this centre and gone on to complete their education.
                        </p>
                    </motion.div>
                </div>

                {/* Bottom CTA */}
                <div className="bg-emerald-primary text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden mb-20">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/img/DSC_6648.JPG"
                            alt="Sanctuary students"
                            fill
                            className="object-cover opacity-20 mix-blend-luminosity"
                        />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Refer a Girl in Need</h2>
                        <p className="font-sans text-emerald-100 mb-8 max-w-2xl mx-auto">
                            If you know a girl facing immediate cultural or socio-economic risk, our doors stay open 24/7.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block bg-gold hover:bg-gold-light text-white font-sans font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl"
                        >
                            Contact Admissions Desk
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
