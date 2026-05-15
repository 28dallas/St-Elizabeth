"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PHOTOS = [
    '/img/DSC_6592.JPG', '/img/DSC_6593.JPG', '/img/DSC_6594.JPG', '/img/DSC_6595.JPG',
    '/img/DSC_6596.JPG', '/img/DSC_6597.JPG', '/img/DSC_6601.JPG', '/img/DSC_6602.JPG',
    '/img/DSC_6603.JPG', '/img/DSC_6604.JPG', '/img/DSC_6605.JPG', '/img/DSC_6606.JPG',
    '/img/DSC_6607.JPG', '/img/DSC_6608.JPG', '/img/DSC_6609.JPG', '/img/DSC_6610.JPG',
    '/img/DSC_6611.JPG', '/img/DSC_6612.JPG', '/img/DSC_6613.JPG', '/img/DSC_6614.JPG',
    '/img/DSC_6615.JPG', '/img/DSC_6616.JPG', '/img/DSC_6617.JPG', '/img/DSC_6618.JPG',
    '/img/DSC_6619.JPG', '/img/DSC_6620.JPG', '/img/DSC_6621.JPG', '/img/DSC_6623.JPG',
    '/img/DSC_6624.JPG', '/img/DSC_6625.JPG', '/img/DSC_6626.JPG', '/img/DSC_6627.JPG',
    '/img/DSC_6628.JPG', '/img/DSC_6629.JPG', '/img/DSC_6630.JPG', '/img/DSC_6631.JPG',
    '/img/DSC_6633.JPG', '/img/DSC_6635.JPG', '/img/DSC_6636.JPG', '/img/DSC_6637.JPG',
    '/img/DSC_6638.JPG', '/img/DSC_6639.JPG', '/img/DSC_6640.JPG', '/img/DSC_6641.JPG',
    '/img/DSC_6642.JPG', '/img/DSC_6643.JPG', '/img/DSC_6644.JPG', '/img/DSC_6645.JPG',
    '/img/DSC_6646.JPG', '/img/DSC_6648.JPG', '/img/DSC_6649.JPG', '/img/DSC_6651.JPG',
    '/img/DSC_6652.JPG', '/img/DSC_6653.JPG', '/img/DSC_6654.JPG', '/img/DSC_6655.JPG',
    '/img/DSC_6656.JPG', '/img/DSC_6657.JPG', '/img/DSC_6658.JPG', '/img/DSC_6659.JPG',
    '/img/DSC_6660.JPG', '/img/DSC_6661.JPG', '/img/DSC_6662.JPG', '/img/DSC_6663.JPG',
    '/img/DSC_6664.JPG', '/img/DSC_6665.JPG', '/img/DSC_6666.JPG', '/img/DSC_6667.JPG',
    '/img/DSC_6668.JPG', '/img/DSC_6669.JPG', '/img/DSC_6670.JPG', '/img/DSC_6671.JPG',
    '/img/DSC_6672.JPG',
];

export default function GalleryPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative h-72 overflow-hidden">
                <Image src="/img/DSC_6619.JPG" alt="Gallery" fill className="object-cover" />
                <div className="absolute inset-0 bg-emerald-primary/70" />
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gold font-sans font-bold tracking-widest uppercase text-sm mb-3"
                    >
                        Life at Morpus
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl font-display font-bold text-white"
                    >
                        Photo Gallery
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/80 font-sans mt-3"
                    >
                        {PHOTOS.length} photos from St. Elizabeth Girls Senior School Morpus
                    </motion.p>
                </div>
            </section>

            {/* Grid */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
                        {PHOTOS.map((src, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: (i % 8) * 0.05 }}
                                className="relative break-inside-avoid rounded-xl overflow-hidden group cursor-pointer"
                            >
                                <Image
                                    src={src}
                                    alt={`St. Elizabeth Morpus — photo ${i + 1}`}
                                    width={600}
                                    height={400}
                                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
