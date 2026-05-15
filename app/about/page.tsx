'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

function AnimatedCounter({ end, duration = 2 }: { end: number; duration?: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const increment = end / (duration * 60);
        const interval = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(interval);
            } else {
                setCount(Math.floor(start));
            }
        }, 1000 / 60);

        return () => clearInterval(interval);
    }, [end, duration]);

    return <span>{count}</span>;
}

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="min-h-[65vh] bg-gradient-to-br from-emerald-primary via-emerald-primary to-emerald-light flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6601.JPG" alt="St. Elizabeth students" fill className="object-cover opacity-30 mix-blend-overlay" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
                >
                    <motion.p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
                        Est. in the Heart of West Pokot
                    </motion.p>
                    <h1 className="font-display font-black text-white text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6">
                        The Story Behind the School
                    </h1>
                    <p className="font-sans text-white/90 text-lg leading-relaxed max-w-2xl mx-auto">
                        A C3 public girls' boarding school that began as a county institution and grew into something far greater — a rescue centre, a sanctuary, and West Pokot's most determined academic family.
                    </p>
                </motion.div>

                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <div className="text-white/60 text-3xl">↓</div>
                </motion.div>
            </section>

            {/* School at a Glance */}
            <section className="bg-white border-t-4 border-gold py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                        {[
                            { number: '487', label: 'Students Enrolled' },
                            { number: '20', label: 'Years of Service' },
                            { number: '500', label: 'At-Risk Girls Rescued & Graduated' },
                            { number: '8', label: 'Best KCSE Mean Score' },
                            { number: '50000', label: 'Trees Planted (Going Green)' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center py-4 border-r border-gray-200 last:border-r-0"
                            >
                                <div className="font-display text-4xl font-bold text-emerald-primary mb-2">
                                    <AnimatedCounter end={parseInt(stat.number)} />
                                    {stat.number === '8' && '.2'}
                                    {(stat.number === '500' || stat.number === '50000') && '+'}
                                </div>
                                <p className="font-sans text-sm uppercase tracking-wide text-gray-600">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Photo Strip */}
            <div className="grid grid-cols-4 h-48 overflow-hidden">
                {['/img/DSC_6603.JPG', '/img/DSC_6607.JPG', '/img/DSC_6612.JPG', '/img/DSC_6618.JPG'].map((src, i) => (
                    <div key={i} className="relative overflow-hidden">
                        <Image src={src} alt="School life" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            {/* Origin Story */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-off-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        {/* Left: Narrative */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <div className="relative h-72 rounded-2xl overflow-hidden mb-8">
                                <Image src="/img/DSC_6605.JPG" alt="School origin" fill className="object-cover" />
                            </div>
                            <h2 className="font-display font-bold text-4xl text-ink mb-8">
                                From County School to Community Cornerstone
                            </h2>

                            <div className="space-y-6 font-sans text-gray-700 leading-relaxed">
                                <p>
                                    St. Elizabeth Girls Senior School Morpus began as a modest county-level girls' secondary school in Kipkomo Sub-County, West Pokot County, in Kenya's vast Rift Valley region. The school was built to serve the daughters of the Pokot community — a community where geography, culture, and poverty had long conspired to keep girls out of classrooms.
                                </p>

                                <p>
                                    In 2002, everything changed. World Vision established a rescue centre within the school compound — a safe house for girls fleeing Female Genital Mutilation (FGM) and forced early marriage. Word spread quietly through the hills of West Pokot: if a girl needed refuge, she could run to Morpus. Girls came in torn clothes, barefoot at dawn, finding their way through the bush to a school that would keep them safe and give them a future.
                                </p>

                                <p>
                                    Under the leadership of Principal Caroline Menach — herself a Pokot woman who survived the same pressures her students face — the school transformed academically. Mean scores climbed steadily from 4.7 to a historic 8.2, outperforming several larger national institutions in the North Rift region.
                                </p>

                                <p>
                                    Today, St. Elizabeth has evolved once more. Now officially a C3 Public Senior School under Kenya's Competency-Based Curriculum (CBC), the school hosts Grade 10, 11, and 12 learners across three pathways: STEM, Social Sciences, and Arts & Sports. With 487 enrolled students and a Digital Learning Centre commissioned to serve the digital age, the school stands ready for its next chapter — more ambitious than ever.
                                </p>
                            </div>
                        </motion.div>

                        {/* Right: Timeline */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <div className="relative h-56 rounded-2xl overflow-hidden mb-6">
                                <Image src="/img/DSC_6617.JPG" alt="School campus" fill className="object-cover" />
                            </div>
                            {[
                                { year: '2002', title: 'World Vision Rescue Centre', desc: 'Established on campus' },
                                { year: '2010s', title: 'Leadership Transformation', desc: 'Caroline Menach appointed; turnaround begins' },
                                { year: '2013', title: 'HER Lab Launched', desc: 'Global Give Back Circle programme begins' },
                                { year: '2019', title: 'First HER Lab Cohort', desc: '37 graduates celebrate milestone' },
                                { year: '2022', title: 'Academic Peak', desc: 'Mean score reaches 5.9; Mastercard Foundation joins' },
                                { year: '2023', title: 'Digital Centre', desc: 'Learning centre commissioned' },
                                { year: '2024', title: 'Growth & Green', desc: 'Enrollment at 487; 50K trees planted' },
                                { year: '2025', title: 'Expansion', desc: 'HER Lab expands to 12 training containers' },
                                { year: '2026', title: 'New Era', desc: 'CBC Grade 10 cohort admitted; rebuild initiative' },
                            ].map((milestone, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex gap-4"
                                >
                                    <div className="relative flex flex-col items-center">
                                        <div className="w-4 h-4 rounded-full bg-gold border-4 border-white shadow-md" />
                                        {i < 8 && <div className="w-0.5 h-20 bg-emerald-primary mt-1" />}
                                    </div>
                                    <div className="pb-8">
                                        <p className="font-display font-bold text-emerald-primary text-sm">{milestone.year}</p>
                                        <p className="font-display font-bold text-ink">{milestone.title}</p>
                                        <p className="font-sans text-sm text-gray-600">{milestone.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Principal's Message */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-off-white relative">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <Image src="/img/DSC_6625.JPG" alt="School campus" fill className="object-cover opacity-5" />
                </div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        {/* Left: Message */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="lg:col-span-2"
                        >
                            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-6">A Word from Our Principal</p>

                            <blockquote className="font-serif text-3xl italic text-ink leading-relaxed mb-8">
                                "Girls can! Girls must! Girls will pursue their dreams — no matter where they come from, no matter what they have survived."
                            </blockquote>

                            <p className="font-display font-bold text-emerald-primary mb-8">Principal Caroline Cheyech Menach</p>

                            <div className="space-y-6 font-sans text-gray-700 leading-relaxed">
                                <p>
                                    Caroline Cheyech Menach is not just the head of St. Elizabeth Girls Senior School Morpus — she is its living embodiment. A Pokot woman who was herself saved from FGM by her own mother's courage, she understands what is at stake for every girl who passes through our gates.
                                </p>

                                <p>
                                    With over 20 years of teaching experience and 10 years running the HER Lab mentorship programme, Principal Menach has guided more than 500 at-risk girls through secondary school and into universities, colleges, and vocational careers. She is a Lion Member of Lions International, a Melvin Jones Fellow (MJF), founder of Perur Rays of Hope CBO, and recipient of the Presidential Head of State's Commendation (HSC) for her service to the girl-child.
                                </p>

                                <p>
                                    Her hobbies — mountain climbing, jogging, adventure travel, and Bible study — reflect the same spirit of relentless forward motion she instills in every student at Morpus.
                                </p>
                            </div>

                            {/* Photo row under principal text */}
                            <div className="grid grid-cols-3 gap-4 mt-10">
                                {['/img/DSC_6629.JPG', '/img/DSC_6635.JPG', '/img/DSC_6640.JPG'].map((src, i) => (
                                    <div key={i} className="relative h-40 rounded-xl overflow-hidden">
                                        <Image src={src} alt="School life" fill className="object-cover" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right: Profile Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-emerald-primary text-white p-8 rounded-2xl h-fit"
                        >
                            <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                                <Image src="/img/DSC_6643.JPG" alt="Principal" fill className="object-cover" />
                            </div>

                            <h3 className="font-display font-bold text-xl text-center mb-2">Caroline Cheyech Menach</h3>
                            <p className="text-center text-emerald-light text-sm mb-6">B.Ed (Hons) · Principal</p>

                            <div className="space-y-3 mb-8">
                                {['20+ Yrs Teaching', 'Melvin Jones Fellow', 'HSC Award', 'Lions International'].map((tag, i) => (
                                    <div key={i} className="bg-white/10 text-white text-xs font-semibold px-3 py-2 rounded-full text-center">
                                        {tag}
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/contact"
                                className="block w-full bg-gold text-emerald-primary font-semibold py-3 rounded-lg text-center hover:bg-gold/90 transition-colors"
                            >
                                📧 Write to the Principal
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-emerald-primary relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6651.JPG" alt="Students" fill className="object-cover opacity-10 mix-blend-overlay" />
                </div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <h2 className="font-display font-bold text-4xl text-white text-center mb-16">The Three Pillars of Morpus</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '🏆',
                                title: 'Academic Excellence',
                                desc: 'We hold our students to the highest academic standards. A mean score journey from 4.7 to 8.2 is not an accident — it is the product of discipline, dedicated teaching, and girls who refuse to be underestimated.',
                                img: '/img/DSC_6655.JPG',
                            },
                            {
                                icon: '🛡️',
                                title: 'Unbreakable Resilience',
                                desc: 'Many of our students have survived circumstances that would break the spirit of most. At Morpus, we do not merely acknowledge their strength — we build upon it, turning survival into leadership.',
                                img: '/img/DSC_6659.JPG',
                            },
                            {
                                icon: '🌍',
                                title: 'Service to Community',
                                desc: 'Every graduate leaves Morpus with a responsibility — to return to her community as a role model, an advocate, and a living proof that education transforms not just one girl, but every family she touches.',
                                img: '/img/DSC_6663.JPG',
                            },
                        ].map((pillar, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all hover:-translate-y-1"
                            >
                                <div className="relative h-40">
                                    <Image src={pillar.img} alt={pillar.title} fill className="object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-3 left-4 text-4xl">{pillar.icon}</div>
                                </div>
                                <div className="p-8">
                                    <h3 className="font-display font-bold text-xl text-gold mb-4">{pillar.title}</h3>
                                    <p className="font-sans text-white/90 leading-relaxed">{pillar.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
                                <Image src="/img/DSC_6633.JPG" alt="Partners and community" fill className="object-cover" />
                            </div>
                            <h2 className="font-display font-bold text-4xl text-ink mb-8">A Network Built on Trust</h2>
                            <p className="font-sans text-gray-700 leading-relaxed mb-6">
                                St. Elizabeth Morpus does not stand alone. Since 2002, a constellation of world-class partners has gathered around this school's mission — bringing funding, mentorship, technical training, and international recognition to a school tucked in the hills of West Pokot.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            {[
                                { name: 'World Vision Kenya', since: '2002', role: 'Rescue centre management & emergency support' },
                                { name: 'Global Give Back Circle', since: '2013', role: 'HER Lab programme delivery & mentorship' },
                                { name: 'Mastercard Foundation', since: '2022', role: 'HER Lab expansion funding (24K women & girls)' },
                                { name: 'West Pokot County Government', since: 'Ongoing', role: 'Infrastructure & policy advocacy' },
                            ].map((partner, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-off-white border-l-4 border-emerald-primary p-6 rounded-lg"
                                >
                                    <p className="font-display font-bold text-gold text-sm uppercase tracking-wide">{partner.name}</p>
                                    <p className="font-sans text-xs text-gray-600 mb-2">Since {partner.since}</p>
                                    <p className="font-sans text-gray-700">{partner.role}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* HER Lab Connection */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-ink text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
                                <Image src="/img/DSC_6641.JPG" alt="HER Lab" fill className="object-cover" />
                            </div>
                            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">Beyond the Classroom</p>
                            <h2 className="font-display font-bold text-4xl mb-8">The HER Lab — Where School Ends and Futures Begin</h2>

                            <div className="space-y-6 font-sans text-white/80 leading-relaxed">
                                <p>
                                    Adjacent to the school campus lies one of Kenya's most remarkable post-secondary programmes: the HER Lab Economic Empowerment Incubator. Founded by Global Give Back Circle and run locally by Principal Menach's own organization — Perur Rays of Hope — HER Lab is a 12-month residential programme for girls who have completed secondary school.
                                </p>

                                <p>
                                    Here, graduates gain hands-on skills in: Digital Literacy & Computer Operations, Coding & ICT, Electrical Installation, Plumbing, Sewing & Tailoring, Financial Literacy, and Entrepreneurship. With 12 additional training containers commissioned in 2025 under the Mastercard Foundation expansion, HER Lab now serves girls from five Kenyan counties.
                                </p>

                                <p>
                                    Since 2013, over 800 young women have graduated from HER Lab — returning to their communities as entrepreneurs, electricians, teachers, and community leaders. These are St. Elizabeth's daughters, twice over.
                                </p>
                            </div>
                        </motion.div>

                        <div className="space-y-6">
                            {[
                                { story: 'Stephanie', before: 'Did not know how to use a computer', after: 'Now accesses online opportunities, runs digital business', quote: '"I feel more confident and able to support myself."', img: '/img/DSC_6666.JPG' },
                                { story: 'Babra', before: 'Community expected her to marry early', after: 'Can wire electrical circuits, planning own business', quote: '"I am leaving with direction, purpose and confidence."', img: '/img/DSC_6669.JPG' },
                                { story: 'Christine', before: 'Passionate about electrical work', after: 'Dreams of becoming electrician & businesswoman', quote: '"My skills are my future."', img: '/img/DSC_6671.JPG' },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 backdrop-blur border border-white/10 rounded-lg overflow-hidden flex gap-4"
                                >
                                    <div className="relative w-24 flex-shrink-0">
                                        <Image src={item.img} alt={item.story} fill className="object-cover" />
                                    </div>
                                    <div className="p-4">
                                        <p className="font-serif text-lg italic text-gold mb-2">{item.quote}</p>
                                        <p className="font-display font-bold text-white mb-1">{item.story}'s Story</p>
                                        <p className="font-sans text-xs text-white/60 mb-1">Before: {item.before}</p>
                                        <p className="font-sans text-xs text-white/60">After: {item.after}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
