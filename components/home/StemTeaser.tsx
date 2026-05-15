import Link from "next/link";
import Image from "next/image";
import { FiMonitor, FiVideo, FiActivity, FiSun, FiPieChart, FiPenTool } from "react-icons/fi";

const STEM_CARDS = [
    { title: "Computer Studies", icon: <FiMonitor />, img: '/img/DSC_6595.JPG' },
    { title: "Media Technology", icon: <FiVideo />, img: '/img/DSC_6603.JPG' },
    { title: "Sciences & Math", icon: <FiActivity />, img: '/img/DSC_6608.JPG' },
    { title: "Environmental Science", icon: <FiSun />, img: '/img/DSC_6613.JPG' },
    { title: "Business & Economics", icon: <FiPieChart />, img: '/img/DSC_6616.JPG' },
    { title: "Arts & Humanities", icon: <FiPenTool />, img: '/img/DSC_6621.JPG' },
];

export default function StemTeaser() {
    return (
        <section className="bg-emerald-primary py-24 w-full relative z-10 overflow-hidden">
            {/* Background Photo */}
            <div className="absolute inset-0 z-0 opacity-10 mix-blend-luminosity">
                <Image
                    src="/img/DSC_6611.JPG"
                    alt="STEM Lab learning"
                    fill
                    className="object-cover"
                />
            </div>
            {/* Decorative circles */}
            <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-emerald-secondary/20 blur-3xl" />
            <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 rounded-full bg-emerald-900/30 blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                        Digital Learning & STEM Hub
                    </h2>
                    <p className="text-emerald-100 max-w-2xl mx-auto font-sans text-lg">
                        Preparing our girls for the global economy. Our newly commissioned digital centre brings world-class technological literacy directly to West Pokot.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {STEM_CARDS.map((card, idx) => (
                        <div
                            key={idx}
                            className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:border-gold/30 flex flex-col items-center text-center cursor-default relative overflow-hidden"
                        >
                            <Image
                                src={card.img}
                                alt={card.title}
                                fill
                                className="object-cover opacity-20 group-hover:opacity-30 transition-opacity"
                            />
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-3xl text-gold mb-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                                    {card.icon}
                                </div>
                                <h3 className="font-display font-bold text-xl text-white group-hover:text-gold-light transition-colors">
                                    {card.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Link
                        href="/stem-hub"
                        className="inline-flex items-center gap-3 bg-white text-emerald-primary font-sans font-bold py-4 px-10 rounded-full hover:bg-gold hover:text-white transition-all duration-300 shadow-xl hover:shadow-gold/20 transform hover:-translate-y-1"
                    >
                        Explore the STEM Hub →
                    </Link>
                </div>
            </div>
        </section>
    );
}
