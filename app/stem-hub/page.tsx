'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function StemHubPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="min-h-[65vh] bg-gradient-to-br from-ink via-emerald-primary to-emerald-light flex items-center justify-center relative overflow-hidden px-4">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6611.JPG" alt="STEM Hub" fill className="object-cover opacity-30 mix-blend-overlay" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl relative z-10"
                >
                    <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">School of the Future · West Pokot</p>
                    <h1 className="font-display font-black text-white text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6">
                        Digital Learning & STEM — Right Here in Kipkomo
                    </h1>
                    <p className="font-sans text-white/90 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                        St. Elizabeth Morpus has a commissioned Digital Learning Centre, CBC STEM pathways across three tracks, and a neighbouring HER Lab where girls train in coding, electrical work, and entrepreneurship. The future of West Pokot is being built here.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            '💻 Digital Learning Centre — Active',
                            '🔬 3 STEM Tracks Offered',
                            '👩‍💻 ICT for All Learners'
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="border-2 border-gold text-gold px-6 py-3 rounded-full font-semibold text-sm"
                            >
                                {stat}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Digital Learning Centre */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        {/* Left: Feature Grid */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
                                <Image src="/img/DSC_6636.JPG" alt="Digital Learning Centre" fill className="object-cover" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                            {[
                                { icon: '🖥️', title: 'Computer Workstations', desc: 'Student-to-computer ratio optimised' },
                                { icon: '🌐', title: 'Internet Connectivity', desc: 'Connected, even in rural West Pokot' },
                                { icon: '📱', title: 'CBC ICT Curriculum', desc: 'Ministry-aligned digital lessons' },
                                { icon: '👩‍💻', title: 'Coding Introduction', desc: 'Pathway into software and development' },
                                { icon: '🔒', title: 'Safe Digital Environment', desc: 'Supervised, filtered, safe for girls' },
                                { icon: '📊', title: 'Digital Assessment Tools', desc: 'Progress tracking in real time' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-off-white border border-emerald-primary/20 rounded-lg p-4"
                                >
                                    <div className="text-3xl mb-2">{item.icon}</div>
                                    <h4 className="font-display font-bold text-sm text-ink mb-1">{item.title}</h4>
                                    <p className="font-sans text-xs text-gray-600">{item.desc}</p>
                                </motion.div>
                            ))}
                            </div>
                        </motion.div>

                        {/* Right: Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">Commissioned Facility</p>
                            <h2 className="font-display font-bold text-4xl text-ink mb-8">The Digital Learning Centre</h2>

                            <div className="space-y-6 font-sans text-gray-700 leading-relaxed">
                                <p>
                                    In a sub-county where most students had never touched a computer before joining secondary school, St. Elizabeth's Digital Learning Centre is not just a room — it is a revolution.
                                </p>

                                <p>
                                    Commissioned and officially inaugurated by county leadership, the centre provides every student at Morpus with structured access to computers, internet connectivity, and digital learning tools. Under Kenya's CBC framework, ICT is a mandatory cross-cutting subject for all Grade 10–12 learners — and St. Elizabeth was ready.
                                </p>

                                <div className="bg-emerald-primary/5 border border-emerald-primary/20 rounded-lg p-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <span className="text-emerald-primary font-bold">✓</span>
                                            <span>Desktop computer workstations for student use</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-emerald-primary font-bold">✓</span>
                                            <span>Internet-enabled learning environment</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-emerald-primary font-bold">✓</span>
                                            <span>CBC ICT curriculum delivery (mandatory for all learners)</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-emerald-primary font-bold">✓</span>
                                            <span>Computer Studies pathway for STEM elective students</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-emerald-primary font-bold">✓</span>
                                            <span>Digital literacy classes for boarding students after hours</span>
                                        </li>
                                    </ul>
                                </div>

                                <Link href="/gallery" className="inline-block bg-emerald-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-light transition-colors">
                                    📸 See the Centre →
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Photo strip between sections */}
            <div className="grid grid-cols-3 h-52 overflow-hidden">
                {['/img/DSC_6638.JPG', '/img/DSC_6642.JPG', '/img/DSC_6646.JPG'].map((src, i) => (
                    <div key={i} className="relative overflow-hidden">
                        <Image src={src} alt="STEM" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            {/* STEM Pathways Deep-Dive */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-emerald-pale">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mb-16"
                    >
                        <h2 className="font-display font-bold text-4xl text-ink mb-4">Three STEM Tracks. One Destination: Excellence.</h2>
                        <p className="font-sans text-gray-700 text-lg">
                            St. Elizabeth offers all three STEM tracks available under Kenya's CBC Senior School framework. Students select the track that aligns with their career aspirations, guided by the school's academic team.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '🔬',
                                title: 'Pure Sciences',
                                subtitle: 'The Future Doctor, Pharmacist, or Research Scientist',
                                subjects: 'Biology, Chemistry, Physics, Advanced Mathematics',
                                careers: ['Medicine & Healthcare', 'Pharmacy & Biochemistry', 'Research & Laboratory Science', 'Environmental Science'],
                                labs: 'Biology Lab · Chemistry Lab · Physics Lab'
                            },
                            {
                                icon: '🌱',
                                title: 'Applied Sciences',
                                subtitle: 'The Future Agronomist, ICT Specialist, or Environmental Scientist',
                                subjects: 'Agriculture, Computer Studies, Chemistry, Biology, Geography',
                                careers: ['Agricultural Science & Agribusiness', 'ICT & Computer Science', 'Environmental Management', 'Geography & Urban Planning'],
                                labs: 'Practical Laboratories'
                            },
                            {
                                icon: '⚡',
                                title: 'Technical Studies',
                                subtitle: 'The Future Engineer, Electrician, or Builder',
                                subjects: 'Computer Studies, Electricity, Building Construction, Metal Work',
                                careers: ['Electrical Engineering', 'Civil & Structural Engineering', 'Mechanical Engineering', 'Computer Hardware & Networking'],
                                labs: 'Technical Workshop & Practice Spaces',
                                special: true
                            }
                        ].map((track, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                            >
                                <div className="bg-gradient-to-br from-emerald-primary to-emerald-light p-8 text-white">
                                    <div className="text-5xl mb-4">{track.icon}</div>
                                    <h3 className="font-display font-bold text-2xl mb-2">{track.title}</h3>
                                    <p className="text-sm text-white/90">{track.subtitle}</p>
                                </div>

                                <div className="p-8">
                                    <div className="mb-6">
                                        <p className="font-sans text-xs font-semibold text-emerald-primary uppercase tracking-wide mb-2">Subjects</p>
                                        <p className="font-sans text-sm text-gray-700">{track.subjects}</p>
                                    </div>

                                    <div className="mb-6">
                                        <p className="font-sans text-xs font-semibold text-emerald-primary uppercase tracking-wide mb-3">Career Pathways</p>
                                        <ul className="space-y-2">
                                            {track.careers.map((career, j) => (
                                                <li key={j} className="font-sans text-sm text-gray-700 flex items-center gap-2">
                                                    <span className="text-gold">✦</span> {career}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {track.special && (
                                        <div className="mb-6 bg-gold/10 border border-gold/30 rounded-lg p-4">
                                            <p className="font-sans text-xs text-gray-700">
                                                <strong>Special:</strong> Direct connection to the HER Lab vocational programmes for hands-on practical experience.
                                            </p>
                                        </div>
                                    )}

                                    <p className="font-sans text-xs text-gray-600 border-t border-gray-200 pt-4">
                                        <strong>Available:</strong> {track.labs}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HER Lab as STEM Extension */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-emerald-primary text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <h2 className="font-display font-bold text-4xl mb-8">The Most Unique STEM Advantage in West Pokot</h2>

                            <div className="space-y-6 font-sans text-white/90 leading-relaxed">
                                <p>
                                    Most schools teach STEM in theory. At St. Elizabeth Morpus, STEM graduates walk straight into the HER Lab Economic Empowerment Incubator — right here on the same campus in Kipkomo.
                                </p>

                                <p>
                                    The HER Lab, run by Global Give Back Circle and Perur Rays of Hope, offers 12 months of intensive practical training including:
                                </p>

                                <ul className="space-y-2 text-white/80">
                                    {[
                                        'Computer operations and digital literacy',
                                        'Coding and ICT',
                                        'Electrical installation',
                                        'Plumbing',
                                        'Sewing and tailoring',
                                        'Financial literacy and entrepreneurship',
                                        'Leadership development'
                                    ].map((skill, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <span className="text-gold">✓</span> {skill}
                                        </li>
                                    ))}
                                </ul>

                                <p>
                                    With 12 new training containers commissioned in 2025 and Mastercard Foundation funding covering the next three years, HER Lab is targeting 24,000 women and girls across five Kenyan counties — with Morpus remaining the beating heart of the programme.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-4"
                        >
                            {[
                                { skill: 'Digital Literacy', outcome: 'ICT roles, online business' },
                                { skill: 'Coding & ICT', outcome: 'Software, data entry, tech support' },
                                { skill: 'Electrical Work', outcome: 'Electrician, own business' },
                                { skill: 'Plumbing', outcome: 'Construction trades' },
                                { skill: 'Sewing & Tailoring', outcome: 'Fashion, small enterprise' },
                                { skill: 'Financial Literacy', outcome: 'Banking, entrepreneurship' },
                                { skill: 'Agriculture', outcome: 'Agribusiness, food security' },
                                { skill: 'Beadwork', outcome: 'Cultural crafts, export market' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4"
                                >
                                    <p className="font-display font-bold text-gold text-sm">{item.skill}</p>
                                    <p className="font-sans text-sm text-white/80 mt-1">→ {item.outcome}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ICT for All Learners */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display font-bold text-4xl text-ink text-center mb-4">ICT Is Not Optional Here — It Is a Foundation</h2>
                    <p className="font-sans text-gray-700 text-center max-w-2xl mx-auto mb-16">
                        Under Kenya's CBC framework, ICT is mandatory for every Grade 10–12 learner. At St. Elizabeth, we embraced this requirement before the curriculum required it.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            {
                                icon: '📱',
                                title: 'Digital Literacy Baseline',
                                desc: 'Every student entering Grade 10 at Morpus receives a foundational ICT orientation, ensuring no student is left behind.'
                            },
                            {
                                icon: '🖥️',
                                title: 'Computer Studies Elective',
                                desc: 'Students in the STEM pathway can choose Computer Studies as a full examinable elective — covering programming and software.'
                            },
                            {
                                icon: '🌐',
                                title: 'Internet & Research Skills',
                                desc: 'Students are trained in responsible internet use, digital research methods, email communication, and online safety.'
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-off-white border border-emerald-primary/20 rounded-lg p-8"
                            >
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="font-display font-bold text-lg text-ink mb-4">{item.title}</h3>
                                <p className="font-sans text-gray-700">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="bg-emerald-primary/5 border border-emerald-primary/20 rounded-lg p-8 max-w-3xl mx-auto"
                    >
                        <p className="font-serif text-xl italic text-ink mb-4">
                            "Before HER Lab, I didn't know how to use a computer. Now I can access information and explore online opportunities. I feel more confident and able to support myself."
                        </p>
                        <p className="font-display font-bold text-emerald-primary text-sm">
                            — Stephanie Cheyech, HER Lab Graduate, West Pokot
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Future Vision */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-ink text-white">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                    >
                        <h2 className="font-display font-black text-4xl sm:text-5xl leading-tight mb-8">
                            The Girl Who Codes. The Girl Who Builds. The Girl Who Leads.<br />
                            <span className="text-gold">She Comes From West Pokot. She Comes From Morpus.</span>
                        </h2>

                        <p className="font-sans text-white/80 text-lg leading-relaxed max-w-3xl mx-auto mb-16">
                            West Pokot is changing. And St. Elizabeth Girls Senior School Morpus is at the forefront of that change. We are not waiting for the world to bring opportunity to our students — we are building it, right here, in Kipkomo Sub-County.
                        </p>

                        <div className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-8 mb-16 max-w-3xl mx-auto">
                            <h3 className="font-display font-bold text-gold text-2xl mb-6">Our Vision for the Next Five Years</h3>
                            <ul className="space-y-4 font-sans text-white/90 text-left">
                                {[
                                    'Full CBC STEM pathway implementation across all three tracks',
                                    'Computer lab expansion to serve all 487+ students simultaneously',
                                    'STEM mentorship pipeline linking students to HER Lab graduates',
                                    'Participation in national STEM competitions and science fairs',
                                    'University scholarship pipeline for top STEM performers'
                                ].map((item, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="text-gold font-bold mt-1">→</span>
                                        <span>{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/academics" className="bg-gold text-ink font-semibold px-8 py-4 rounded-lg hover:bg-gold/90 transition-colors">
                                🔬 Explore STEM Pathway
                            </Link>
                            <Link href="/contact" className="border-2 border-gold text-gold font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors">
                                🤝 Partner with Our STEM Programme
                            </Link>
                            <Link href="/gallery" className="border-2 border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors">
                                💻 See Our Digital Centre
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
