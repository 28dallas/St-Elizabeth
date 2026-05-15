'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function FacilitiesPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="min-h-[60vh] bg-off-white flex items-center justify-center relative overflow-hidden px-4">
                <div className="absolute inset-0 z-0">
                    <Image src="/img/DSC_6597.JPG" alt="Campus" fill className="object-cover opacity-25" />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/80" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl relative z-10"
                >
                    <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">Virtual Campus Tour</p>
                    <h1 className="font-display font-black text-ink text-5xl sm:text-6xl leading-tight mb-6">
                        Every Corner of Morpus — Built to Inspire
                    </h1>
                    <p className="font-sans text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                        From our commissioned Digital Learning Centre to our thriving green compound, St. Elizabeth's campus in Kipkomo Sub-County is a physical expression of our ambition for every girl who studies here.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">
                        {['🏫 Classrooms', '💻 Digital Centre', '🌿 Green Compound', '📚 Library', '🏃‍♀️ Sports', '🏠 Boarding', '🔨 Rebuild'].map((item, i) => (
                            <motion.a
                                key={i}
                                href={`#${item.split(' ')[1].toLowerCase()}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-emerald-primary/10 hover:bg-emerald-primary/20 text-emerald-primary font-semibold px-4 py-2 rounded-full text-sm transition-colors cursor-pointer"
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Photo Strip */}
            <div className="grid grid-cols-3 md:grid-cols-6 h-44 overflow-hidden">
                {['/img/DSC_6604.JPG', '/img/DSC_6609.JPG', '/img/DSC_6613.JPG', '/img/DSC_6620.JPG', '/img/DSC_6626.JPG', '/img/DSC_6631.JPG'].map((src, i) => (
                    <div key={i} className="relative overflow-hidden">
                        <Image src={src} alt="Facility" fill className="object-cover hover:scale-110 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            {/* Facilities Overview Grid */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="mb-16"
                    >
                        <h2 className="font-display font-bold text-4xl text-ink mb-4">Our Campus Facilities</h2>
                        <p className="font-sans text-gray-700">A complete view of all facilities serving our 487+ students</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Large Card 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="md:col-span-2 bg-gradient-to-br from-emerald-primary to-emerald-light text-white rounded-2xl overflow-hidden shadow-lg"
                        >
                            <div className="p-12 relative">
                                <div className="text-6xl mb-6">💻</div>
                                <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">✅ COMMISSIONED</div>
                                <h3 className="font-display font-bold text-3xl mb-4">Digital Learning Centre</h3>
                                <p className="font-sans text-white/90 leading-relaxed mb-6">
                                    Officially commissioned and inaugurated, our Digital Learning Centre stands as proof that world-class technology education is not the exclusive right of Nairobi's private schools. Every student at Morpus has structured computer access within the CBC ICT framework.
                                </p>
                                <div className="space-y-2 font-sans text-sm text-white/80">
                                    <p>Desktop workstations · Internet connectivity · CBC-aligned software · Supervised environment</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Large Card 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="md:row-span-2 bg-gradient-to-br from-green-600 to-green-700 text-white rounded-2xl overflow-hidden shadow-lg"
                        >
                            <div className="p-12 relative h-full flex flex-col justify-between">
                                <div>
                                    <div className="text-6xl mb-6">🌿</div>
                                    <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">🌱 GROWING</div>
                                    <h3 className="font-display font-bold text-2xl mb-4">Green Compound</h3>
                                    <p className="font-sans text-white/90 leading-relaxed">
                                        50,000+ seedlings. 12+ community women's groups. St. Elizabeth's compound is a living laboratory of environmental stewardship.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Small Cards */}
                        {[
                            { icon: '🏫', title: 'Modern Classrooms', status: '✅ COMMISSIONED', desc: 'Newly commissioned learning spaces across all pathways' },
                            { icon: '📚', title: 'Library & Resource Centre', status: '📖 ACTIVE', desc: 'Reference texts, fiction, and past examination papers' },
                            { icon: '🏃‍♀️', title: 'Sports & Recreation', status: '⚽ ACTIVE', desc: 'Athletics track, volleyball, netball, and indoor games' },
                            { icon: '🔬', title: 'Science Laboratories', status: '✅ COMMISSIONED', desc: 'Biology, Chemistry, and Physics equipped for CBC practicals' },
                            { icon: '🎨', title: 'Arts & Studio Spaces', status: '🎭 ACTIVE', desc: 'Visual arts studios and performance spaces' },
                            { icon: '🏠', title: 'Dormitory (Rebuilding)', status: '🔨 URGENT', desc: '132 students need permanent new shelter' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: (i + 1) * 0.05 }}
                                className={`rounded-lg p-6 ${
                                    item.icon === '🏠'
                                        ? 'bg-amber-100 border-2 border-amber-600'
                                        : 'bg-off-white border border-emerald-primary/20'
                                }`}
                            >
                                <div className="text-4xl mb-3">{item.icon}</div>
                                <p className="text-xs font-semibold text-gold tracking-wide uppercase mb-2">{item.status}</p>
                                <h4 className="font-display font-bold text-lg text-ink mb-2">{item.title}</h4>
                                <p className="font-sans text-sm text-gray-700">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Digital Learning Centre Deep Dive */}
            <section id="digital" className="py-32 px-4 sm:px-6 lg:px-8 bg-off-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden">
                                <Image src="/img/DSC_6636.JPG" alt="Digital Learning Centre" fill className="object-cover" />
                            </div>
                            <h2 className="font-display font-bold text-4xl text-ink">West Pokot's Digital Classroom</h2>

                            <div className="grid grid-cols-2 gap-4">
                                {['🖥️ Workstations', '🌐 Internet', '📱 CBC ICT', '👩‍💻 Coding', '🔒 Safe Space', '📊 Assessment'].map((feature, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white border border-emerald-primary/20 rounded-lg p-4"
                                    >
                                        <p className="font-display font-bold text-sm text-emerald-primary">{feature}</p>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="bg-emerald-primary/5 border border-emerald-primary/20 rounded-lg p-6">
                                <p className="font-sans text-sm text-gray-700">
                                    <strong>Commissioning Note:</strong> The Digital Learning Centre was officially commissioned by county leadership as part of a significant infrastructure investment in St. Elizabeth Morpus — a major step forward for girls' education in Kipkomo Sub-County.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="bg-white border border-emerald-primary/20 rounded-2xl p-12"
                        >
                            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">Commissioned Infrastructure</p>
                            <h3 className="font-display font-bold text-2xl text-ink mb-6">A Game-Changer for Rural Education</h3>
                            <p className="font-sans text-gray-700 leading-relaxed mb-6">
                                In a region where internet connectivity is a luxury, St. Elizabeth's Digital Learning Centre brings world-class ICT education to West Pokot. Every student learns to navigate the digital world — from CBC-mandated computer literacy to coding fundamentals.
                            </p>
                            <Link href="/gallery" className="inline-block bg-emerald-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-light transition-colors">
                                📸 See It in Action →
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Green Compound */}
            <section id="green" className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden">
                                <Image src="/img/DSC_6645.JPG" alt="Green compound" fill className="object-cover" />
                            </div>
                            <div>
                                <h2 className="font-display font-bold text-4xl text-ink mb-4">The Greenest Campus in West Pokot</h2>
                                <p className="font-sans text-gray-700 leading-relaxed">
                                    In March 2024, something remarkable happened at St. Elizabeth Morpus. Principal Caroline Menach led a community-wide initiative that brought together local women's groups to establish tree nurseries across the school compound. The initiative has since produced over 50,000 seedlings.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { stat: '50,000+', label: 'Trees & Seedlings Planted' },
                                    { stat: '12+', label: 'Community Women\'s Groups' },
                                    { stat: '3', label: 'Active Tree Nurseries' },
                                    { stat: '487+', label: 'Students in Environmental Ed' }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-off-white border border-green-200 rounded-lg p-6"
                                    >
                                        <p className="font-display font-bold text-3xl text-green-600 mb-2">{item.stat}</p>
                                        <p className="font-sans text-xs uppercase tracking-wide text-gray-600">{item.label}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <div className="bg-off-white border border-green-200 rounded-lg p-8">
                                <p className="font-sans text-gray-700 leading-relaxed mb-4">
                                    Cone kitchen gardens have been established. Students participate in planting and nurturing sessions as part of their Environmental Science curriculum. The national government has taken notice. The Going Green initiative was covered by Standard Media as a model for community-led environmental education.
                                </p>
                                <p className="font-serif text-lg italic text-green-700 border-t border-green-200 pt-4">
                                    "Environmental transformation is possible even in resource-constrained communities — when leadership, community, and vision align."
                                </p>
                                <p className="font-sans text-xs text-gray-600 mt-4">— Standard Media, 2024</p>
                            </div>

                            {['🌳 Biodiversity', '👩 Community Partnership', '🧑‍🎓 Student Leadership', '🌍 Climate Action'].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-3 p-3 bg-green-50 rounded-lg"
                                >
                                    <span className="text-2xl">{item.split(' ')[0]}</span>
                                    <span className="font-sans font-semibold text-green-700">{item.substring(2)}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Classrooms & Learning Spaces */}
            <section id="classrooms" className="py-32 px-4 sm:px-6 lg:px-8 bg-off-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display font-bold text-4xl text-ink text-center mb-16">Where Learning Happens</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: '🏫', title: 'CBC Pathway Classrooms', desc: 'Dedicated spaces for each pathway with laboratory-adjacent rooms for STEM students', status: '✅ Commissioned' },
                            { icon: '🔬', title: 'Science Laboratories', desc: 'Biology, Chemistry, and Physics labs equipped for CBC practical work and demonstrations', status: '✅ Active' },
                            { icon: '📐', title: 'Technical Workshop', desc: 'Workshop space for Electricity and Construction practicals — rare among county girls schools', status: '🔄 Expanding' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white border border-emerald-primary/20 rounded-lg p-8"
                            >
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="font-display font-bold text-xl text-ink mb-3">{item.title}</h3>
                                <p className="font-sans text-gray-700 mb-4">{item.desc}</p>
                                <p className="font-sans text-xs font-semibold text-emerald-primary uppercase">{item.status}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sports & Co-Curricular */}
            <section id="sports" className="py-32 px-4 sm:px-6 lg:px-8 bg-emerald-primary text-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display font-bold text-4xl text-center mb-4">Beyond the Classroom — Sports & Co-Curricular Life</h2>
                    <p className="font-sans text-center text-white/80 max-w-2xl mx-auto mb-16">
                        Under CBC's Arts & Sports pathway, sport is not extracurricular — it is curricular. St. Elizabeth competes.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {[
                            { sport: '🏐 Volleyball', desc: 'County-level competition team' },
                            { sport: '🏃‍♀️ Athletics', desc: 'Sprint, distance, field events' },
                            { sport: '🏀 Basketball & Netball', desc: 'Inter-school leagues' },
                            { sport: '⚽ Football', desc: 'Linked to Kamorrow Golden Eagles' },
                            { sport: '🎭 Drama & Debate', desc: 'Kenya Schools Drama Festival participation' },
                            { sport: '✍️ Journalism Club', desc: 'Student newspaper & creative writing' }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-6"
                            >
                                <p className="font-display font-bold text-lg text-gold mb-2">{item.sport}</p>
                                <p className="font-sans text-sm text-white/80">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-8 max-w-3xl mx-auto">
                        <p className="font-sans text-center text-white/90">
                            Students selecting the Arts & Sports pathway can pursue Ball Games, Athletics, Indoor Games, Gymnastics, or Advanced Physical Education as formal, examinable CBC subjects — with university pathways in Sports Management, Physical Therapy, and Coaching.
                        </p>
                    </div>
                </div>
            </section>

            {/* Boarding Life */}
            <section id="boarding" className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
                                <Image src="/img/DSC_6649.JPG" alt="Boarding" fill className="object-cover" />
                            </div>
                            <h2 className="font-display font-bold text-4xl text-ink mb-8">Full Boarding — Safety, Structure, and Community</h2>

                            <p className="font-sans text-gray-700 leading-relaxed mb-6">
                                St. Elizabeth Morpus is a full boarding school. Students live on campus throughout the term in a structured, supervised environment that many of our students — particularly those who have come to us as rescued girls — describe as the first place they have ever truly felt safe.
                            </p>

                            <div className="bg-off-white border border-emerald-primary/20 rounded-lg p-8 space-y-4">
                                {[
                                    'House mistresses on duty throughout day and night',
                                    'Structured prep/study sessions every evening',
                                    'Three nutritious meals daily prepared on campus',
                                    'Clean water supply and sanitation facilities',
                                    'Menstrual hygiene programme',
                                    'Guidance and counselling services',
                                    'Safe house provisions for at-risk girls'
                                ].map((item, i) => (
                                    <motion.p
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="font-sans text-sm text-gray-700 flex items-center gap-3"
                                    >
                                        <span className="text-emerald-primary font-bold">✓</span> {item}
                                    </motion.p>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="grid grid-cols-2 gap-6"
                        >
                            {[
                                { icon: '🌙', title: 'Evening Prep', desc: 'Structured study 6pm–9pm daily' },
                                { icon: '🍽️', title: 'School Meals', desc: 'Three balanced meals per day' },
                                { icon: '👩', title: 'House Mistresses', desc: '24/7 residential supervision' },
                                { icon: '💊', title: 'Health Services', desc: 'School health programme & referrals' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-off-white border border-emerald-primary/20 rounded-lg p-6"
                                >
                                    <div className="text-4xl mb-4">{item.icon}</div>
                                    <h4 className="font-display font-bold text-ink mb-2">{item.title}</h4>
                                    <p className="font-sans text-xs text-gray-600">{item.desc}</p>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="col-span-2 bg-amber-50 border-l-4 border-amber-600 rounded-lg p-6"
                            >
                                <p className="font-display font-bold text-amber-900 mb-2">⚠️ Dormitory Rebuilding</p>
                                <p className="font-sans text-sm text-amber-800 mb-4">
                                    132 of our students lost their dormitory in the February 2026 fire. Reconstruction is underway with temporary accommodation provided.
                                </p>
                                <Link href="/rebuild" className="inline-block bg-amber-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-amber-700 transition-colors">
                                    🔨 Support the Rebuild →
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Reconstruction Status */}
            <section id="rebuild" className="py-32 px-4 sm:px-6 lg:px-8 bg-ink text-white">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h2 className="font-display font-black text-4xl leading-tight">
                            132 Beds. One School. One Community Rising.
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* What Happened */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0 }}
                            className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-8"
                        >
                            <h3 className="font-display font-bold text-gold text-xl mb-6">What Happened</h3>
                            <div className="space-y-3 font-sans text-sm text-white/80">
                                <p>📅 Feb 2026: Fire breaks out in dormitory</p>
                                <p>🚒 Same day: Emergency response deployed</p>
                                <p>👧 132 students evacuated safely</p>
                                <p>🏠 Temporary accommodation arranged</p>
                                <p>🔨 Reconstruction planning begins</p>
                                <p>🌍 World Vision emergency response activated</p>
                            </div>
                        </motion.div>

                        {/* What's Needed */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white/5 backdrop-blur border border-white/10 rounded-lg p-8"
                        >
                            <h3 className="font-display font-bold text-gold text-xl mb-6">What's Needed</h3>
                            <div className="space-y-3 font-sans text-sm">
                                {[
                                    '🏗️ Dormitory Block',
                                    '🛏️ 132 Beds & Frames',
                                    '🧳 132 Bedding Sets',
                                    '👗 132 Uniforms',
                                    '📦 132 Supply Kits',
                                    '🔌 Electrical Safety'
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <span>{item}</span>
                                        <span className="text-amber-300 font-bold">Needed</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* How to Help */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-gold/20 backdrop-blur border border-gold rounded-lg p-8"
                        >
                            <h3 className="font-display font-bold text-gold text-xl mb-6">How to Help</h3>
                            <div className="mb-8">
                                <div className="bg-white/20 rounded-full h-2 mb-2">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '34%' }}
                                        transition={{ delay: 0.5, duration: 0.8 }}
                                        className="bg-gold h-2 rounded-full"
                                    />
                                </div>
                                <p className="font-sans text-sm text-white/80">34% Funded</p>
                            </div>

                            <Link href="/rebuild" className="block w-full bg-gold text-ink font-bold py-3 rounded-lg text-center hover:bg-gold/90 transition-colors mb-4">
                                Donate Now
                            </Link>

                            <p className="font-sans text-xs text-center text-white/60 mb-4">M-Pesa: 522533 · Account: MORPUS132</p>

                            <Link href="/rebuild" className="block w-full border-2 border-gold text-gold font-bold py-3 rounded-lg text-center hover:bg-white/10 transition-colors">
                                Full Rebuild Page →
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Campus Map & Location */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 bg-off-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display font-bold text-4xl text-ink text-center mb-16">Find Us — Kipkomo Sub-County, West Pokot</h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Illustrated Map */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="bg-white border border-emerald-primary/20 rounded-xl p-12"
                        >
                            <svg viewBox="0 0 400 500" className="w-full h-auto">
                                <rect x="20" y="20" width="360" height="460" fill="none" stroke="#1a5c3a" strokeWidth="2" rx="10" />
                                <text x="200" y="50" textAnchor="middle" className="font-display font-bold text-emerald-primary text-lg">
                                    St. Elizabeth Campus
                                </text>

                                {[
                                    { x: 100, y: 100, label: 'Main Gate' },
                                    { x: 300, y: 120, label: 'Admin Block' },
                                    { x: 150, y: 200, label: 'Classrooms' },
                                    { x: 300, y: 200, label: 'Digital Centre' },
                                    { x: 200, y: 300, label: 'Dormitory (Rebuilding) 🔨' },
                                    { x: 100, y: 400, label: 'Sports Ground' },
                                    { x: 300, y: 380, label: 'Green Compound' }
                                ].map((location, i) => (
                                    <g key={i}>
                                        <circle cx={location.x} cy={location.y} r="8" fill="#c9962a" stroke="white" strokeWidth="2" />
                                        <text x={location.x} y={location.y + 25} textAnchor="middle" className="text-xs" fill="#1a1a1a">
                                            {location.label}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        </motion.div>

                        {/* Location Details */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            {[
                                { icon: '📍', title: 'Physical Address', content: 'Morpus, Kipkomo Sub-County, West Pokot County' },
                                { icon: '📮', title: 'Postal Address', content: 'P.O. Box — Contact school office' },
                                { icon: '📧', title: 'Email', content: 'stelizabethgirlsmorpus@gmail.com' },
                                { icon: '📞', title: 'Phone', content: '0724578225 (Principal Caroline Menach)' },
                                { icon: '🌐', title: 'Location', content: 'West Pokot County · Rift Valley Region · Kenya' }
                            ].map((detail, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white rounded-lg p-6 border border-emerald-primary/20"
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">{detail.icon}</span>
                                        <div>
                                            <p className="font-display font-bold text-ink mb-1">{detail.title}</p>
                                            <p className="font-sans text-gray-700">{detail.content}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="bg-emerald-primary text-white p-6 rounded-lg"
                            >
                                <p className="font-sans text-sm mb-4">
                                    From Kapenguria town, take the road towards Morpus. The school is signposted within Kipkomo Sub-County. Contact the school office for exact directions if travelling from outside West Pokot County.
                                </p>
                                <Link href="https://maps.google.com" target="_blank" className="inline-block bg-gold text-emerald-primary font-semibold px-6 py-2 rounded-lg hover:bg-gold/90 transition-colors">
                                    📍 Open in Google Maps
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
