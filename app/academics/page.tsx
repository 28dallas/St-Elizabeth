'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

export default function AcademicsPage() {
    const [expandedPathway, setExpandedPathway] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="min-h-[60vh] bg-off-white flex items-center justify-center relative overflow-hidden px-4">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6594.JPG" alt="Academics" fill className="object-cover opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/90 to-white/40" />
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="max-w-4xl relative z-10"
                >
                    <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">Academic Excellence</p>
                    <h1 className="font-display font-black text-ink text-5xl sm:text-6xl leading-tight mb-6">
                        A School on the Rise — Year After Year
                    </h1>
                    <p className="font-sans text-gray-700 text-lg leading-relaxed max-w-2xl">
                        From a mean score of 4.7 to a landmark 8.2 — the academic trajectory of St. Elizabeth Morpus is West Pokot's greatest education success story.
                    </p>
                    <div className="flex gap-4 mt-8">
                        <div className="bg-emerald-primary text-white px-6 py-3 rounded-lg font-semibold">
                            8.2 Best Mean Score
                        </div>
                        <div className="bg-gold text-ink px-6 py-3 rounded-lg font-semibold">
                            Outperforms National Schools
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* CBC Pathways Overview */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mb-16"
                    >
                        <div className="grid grid-cols-3 gap-4 mb-10 h-52">
                            {['/img/DSC_6596.JPG', '/img/DSC_6602.JPG', '/img/DSC_6608.JPG'].map((src, i) => (
                                <div key={i} className="relative rounded-2xl overflow-hidden">
                                    <Image src={src} alt="Pathway" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                        <h2 className="font-display font-bold text-4xl text-ink mb-4">Senior School Pathways — CBC Grade 10, 11 & 12</h2>
                        <p className="font-sans text-gray-700 text-lg leading-relaxed max-w-3xl">
                            In January 2026, St. Elizabeth Girls Senior School Morpus proudly admitted its first cohort of Grade 10 learners under Kenya's Competency-Based Curriculum (CBC). Students at Senior School specialize in one of three career pathways, taking a total of seven subjects per week across 40 40-minute lessons.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '🔬',
                                title: 'STEM Pathway',
                                tracks: [
                                    'Pure Sciences Track',
                                    'Applied Sciences Track',
                                    'Technical Studies Track'
                                ],
                                desc: 'Science, Technology, Engineering & Mathematics',
                                careers: 'Medicine · Engineering · Computer Science · Architecture'
                            },
                            {
                                icon: '🌐',
                                title: 'Social Sciences Pathway',
                                tracks: [
                                    'Humanities & History',
                                    'Geography & Economics',
                                    'Business Studies'
                                ],
                                desc: 'Humanities & Business Studies',
                                careers: 'Law · Journalism · Business · Public Policy'
                            },
                            {
                                icon: '🎨',
                                title: 'Arts & Sports Pathway',
                                tracks: [
                                    'Visual Arts',
                                    'Performing Arts',
                                    'Sports Science'
                                ],
                                desc: 'Creative & Physical Excellence',
                                careers: 'Design · Media · Sports Management · Tourism'
                            }
                        ].map((pathway, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-gradient-to-br from-emerald-primary/5 to-gold/5 border border-emerald-primary/20 rounded-2xl p-8 hover:shadow-xl transition-all"
                            >
                                <div className="text-5xl mb-4">{pathway.icon}</div>
                                <h3 className="font-display font-bold text-2xl text-ink mb-2">{pathway.title}</h3>
                                <p className="text-gold font-semibold text-sm mb-4">{pathway.desc}</p>

                                <div className="space-y-2 mb-6">
                                    {pathway.tracks.map((track, j) => (
                                        <p key={j} className="font-sans text-sm text-gray-700 flex items-center gap-2">
                                            <span className="text-emerald-primary">✓</span> {track}
                                        </p>
                                    ))}
                                </div>

                                <p className="font-sans text-xs text-gray-600 pt-4 border-t border-emerald-primary/20">
                                    <strong>Careers:</strong> {pathway.careers}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Academic Performance */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-off-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <h2 className="font-display font-bold text-4xl text-ink mb-8">📊 KCSE Mean Score Progression</h2>

                            <div className="space-y-4 mb-8">
                                {[
                                    { year: 'Year 1', score: 4.7 },
                                    { year: 'Year 2', score: 5.2 },
                                    { year: 'Year 3', score: 5.9 },
                                    { year: 'Year 4', score: 6.5 },
                                    { year: 'Latest', score: 8.2, isLatest: true }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-4"
                                    >
                                        <span className="font-sans text-sm font-semibold text-gray-600 w-20">{item.year}</span>
                                        <div className="flex-1 bg-off-white rounded-full h-12 relative overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${(item.score / 12) * 100}%` }}
                                                transition={{ delay: i * 0.1, duration: 0.8 }}
                                                className={`h-full rounded-full flex items-center justify-end pr-4 ${
                                                    item.isLatest ? 'bg-gold' : 'bg-emerald-primary'
                                                }`}
                                            >
                                                <span className="font-bold text-white text-sm">{item.score}</span>
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="bg-emerald-primary/5 border border-emerald-primary/20 rounded-lg p-6">
                                <p className="font-sans text-sm text-gray-700">
                                    <strong>Context:</strong> KCSE grading scale: A=12, E=1. County school average in West Pokot: ~4.8. St. Elizabeth's 7.0 places it above several extra-county and national schools in the North Rift region.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            {[
                                { icon: '📈', title: 'Consistent Annual Improvement', desc: 'No decline in mean scores across any recorded academic year under current leadership' },
                                { icon: '🏫', title: 'Outperforming National Institutions', desc: 'A mean of 8.2 positions St. Elizabeth above multiple larger national schools' },
                                { icon: '📋', title: 'CBC-Ready Teaching Staff', desc: 'Teachers trained in CBC pedagogy ahead of the January 2026 Grade 10 intake' },
                                { icon: '🎓', title: 'University Placement Pipeline', desc: 'Growing number of graduates securing admission to Kenyan public universities' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white p-6 rounded-lg border border-emerald-primary/20"
                                >
                                    <div className="flex gap-4">
                                        <span className="text-3xl">{item.icon}</span>
                                        <div>
                                            <h4 className="font-display font-bold text-ink mb-2">{item.title}</h4>
                                            <p className="font-sans text-sm text-gray-600">{item.desc}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Subject Guide */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mb-16"
                    >
                        <h2 className="font-display font-bold text-4xl text-ink mb-4">Subject Combinations Guide</h2>
                        <p className="font-sans text-gray-700">Select a pathway to explore subjects and career outcomes</p>
                    </motion.div>

                    {/* Tabs */}
                    <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
                        {['STEM', 'Social Sciences', 'Arts & Sports'].map((tab, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveTab(i)}
                                className={`px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-all ${
                                    activeTab === i
                                        ? 'bg-emerald-primary text-white'
                                        : 'bg-off-white text-ink hover:bg-emerald-primary/10'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                    >
                        {activeTab === 0 && (
                            <div className="space-y-4">
                                {[
                                    { title: 'Pure Sciences', subjects: 'Biology, Chemistry, Physics, Advanced Mathematics', career: 'Doctor, Pharmacist, Researcher, Environmental Scientist' },
                                    { title: 'Applied Sciences', subjects: 'Agriculture, Computer Studies, Chemistry, Biology, Geography', career: 'Agronomist, ICT Specialist, Environmental Manager' },
                                    { title: 'Technical Studies', subjects: 'Computer Studies, Electricity, Building Construction, Metal Work', career: 'Electrician, Civil Engineer, ICT Technician' }
                                ].map((track, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-off-white border border-emerald-primary/20 rounded-lg p-6"
                                    >
                                        <h4 className="font-display font-bold text-lg text-emerald-primary mb-3">{track.title}</h4>
                                        <p className="font-sans text-sm text-gray-700 mb-2"><strong>Subjects:</strong> {track.subjects}</p>
                                        <p className="font-sans text-sm text-gray-700"><strong>Career Pathways:</strong> {track.career}</p>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {activeTab === 1 && (
                            <div className="space-y-4">
                                {[
                                    { title: 'Humanities Track', subjects: 'History, Geography, CRE, Fasihi ya Kiswahili, Foreign Language', career: 'Historian, Journalist, Teacher, Cultural Officer' },
                                    { title: 'Economics & Business', subjects: 'Business Studies, Economics, Computer Studies, Mathematics', career: 'Entrepreneur, Accountant, Financial Analyst, Economist' },
                                    { title: 'Law & Social Sciences', subjects: 'History, Geography, Business Studies, CRE', career: 'Lawyer, Government Officer, NGO Manager, Diplomat' }
                                ].map((track, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-off-white border border-emerald-primary/20 rounded-lg p-6"
                                    >
                                        <h4 className="font-display font-bold text-lg text-emerald-primary mb-3">{track.title}</h4>
                                        <p className="font-sans text-sm text-gray-700 mb-2"><strong>Subjects:</strong> {track.subjects}</p>
                                        <p className="font-sans text-sm text-gray-700"><strong>Career Pathways:</strong> {track.career}</p>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {activeTab === 2 && (
                            <div className="space-y-4">
                                {[
                                    { title: 'Visual & Fine Arts', subjects: 'Visual Arts, Fine Art, Applied Art, Computer Studies', career: 'Graphic Designer, Animator, Architect, Art Teacher' },
                                    { title: 'Performing Arts', subjects: 'Performing Arts, Drama, Music, Dance, Computer Studies', career: 'Actor, Musician, Choreographer, Event Manager' },
                                    { title: 'Sports Science', subjects: 'Advanced PE, Ball Games, Athletics, Gymnastics', career: 'Sports Manager, Coach, Physical Therapist, Sports Journalist' }
                                ].map((track, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-off-white border border-emerald-primary/20 rounded-lg p-6"
                                    >
                                        <h4 className="font-display font-bold text-lg text-emerald-primary mb-3">{track.title}</h4>
                                        <p className="font-sans text-sm text-gray-700 mb-2"><strong>Subjects:</strong> {track.subjects}</p>
                                        <p className="font-sans text-sm text-gray-700"><strong>Career Pathways:</strong> {track.career}</p>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="mt-12 bg-emerald-primary text-white p-8 rounded-lg"
                    >
                        <p className="font-sans mb-4">
                            Subject selection is guided by the learner's anticipated career, aptitude, interest and personality with guidance from school leadership — per Ministry of Education Circular, August 2025.
                        </p>
                        <Link href="/contact" className="inline-block bg-gold text-emerald-primary font-semibold px-6 py-3 rounded-lg hover:bg-gold/90 transition-colors">
                            📄 Download CBC Subject Guide (PDF)
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Photo Break */}
            <div className="grid grid-cols-2 md:grid-cols-4 h-56 overflow-hidden">
                {['/img/DSC_6614.JPG', '/img/DSC_6619.JPG', '/img/DSC_6624.JPG', '/img/DSC_6630.JPG'].map((src, i) => (
                    <div key={i} className="relative overflow-hidden">
                        <Image src={src} alt="School life" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            {/* Academic Life */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-emerald-pale">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display font-bold text-4xl text-ink text-center mb-16">Life in the Classroom at Morpus</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { icon: '📅', title: 'School Calendar', desc: 'Term 1: Jan–Apr · Term 2: May–Aug · Term 3: Sep–Nov' },
                            { icon: '⏱️', title: 'Timetable Structure', desc: '40 lessons per week, 40 minutes each, with dedicated prep/study hours' },
                            { icon: '👩‍🏫', title: 'Teaching Staff', desc: 'Qualified TSC staff, pathway specialists, counsellor & house mistresses' },
                            { icon: '📐', title: 'Class Sizes', desc: '1 teacher to 35 students ratio — small enough for individual attention' },
                            { icon: '📚', title: 'Study Resources', desc: 'Library, Digital Learning Centre, past papers, peer-tutoring programme' },
                            { icon: '🏆', title: 'Academic Competitions', desc: 'County competitions, debates, Olympiads, essay writing & journalism' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all"
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="font-display font-bold text-lg text-ink mb-3">{item.title}</h3>
                                <p className="font-sans text-gray-600 text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Admissions CTA */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gold">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="flex flex-col lg:flex-row items-center justify-between gap-8"
                    >
                        <div>
                            <h3 className="font-display font-bold text-3xl text-ink mb-2">Ready to Join West Pokot's Most Ambitious Girls?</h3>
                            <p className="font-sans text-ink/80">Grade 10 admissions processed through Kenya's national selection system</p>
                        </div>
                        <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                            <Link href="https://selection.education.go.ke" target="_blank" className="bg-emerald-primary text-white font-semibold px-8 py-4 rounded-lg hover:bg-emerald-light transition-all whitespace-nowrap">
                                🎓 Apply via National Portal
                            </Link>
                            <Link href="/admissions" className="bg-white text-ink font-semibold px-8 py-4 rounded-lg hover:bg-off-white transition-all whitespace-nowrap">
                                📞 Contact Admissions
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
