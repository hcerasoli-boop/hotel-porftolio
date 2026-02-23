"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "./TextReveal";
import Image from "next/image";

interface SplitSectionProps {
    title: string;
    description: string;
    imageSrc: string;
    reversed?: boolean;
}

export default function SplitSection({ title, description, imageSrc, reversed = false }: SplitSectionProps) {
    const container = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

    return (
        <section ref={container} className="relative w-full min-h-screen flex items-center py-32 px-8 md:px-16 lg:px-32 max-w-[1800px] mx-auto overflow-hidden">
            <div className={`flex flex-col md:flex-row items-center justify-between w-full gap-16 ${reversed ? 'md:flex-row-reverse' : ''}`}>

                {/* Text Half */}
                <div className="w-full md:w-5/12 spec-text-block relative z-10">
                    <h2 className="font-serif text-5xl md:text-7xl mb-12 tracking-tight text-[#2D2D2D]">
                        <TextReveal delay={1}>{title}</TextReveal>
                    </h2>
                    <div className="font-sans font-light tracking-wide text-lg md:text-xl text-[#2D2D2D]/80 leading-relaxed space-y-8">
                        <TextReveal delay={3}>
                            {description}
                        </TextReveal>
                    </div>

                    {/* Subtle Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        viewport={{ once: true }}
                        className="mt-16 inline-block"
                    >
                        <button className="group relative font-sans text-sm tracking-[0.2em] uppercase overflow-hidden pb-2">
                            <span className="relative z-10 transition-colors duration-500 group-hover:text-black">Discover</span>
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black/20 origin-left scale-x-100 transition-transform duration-500 group-hover:scale-x-0" />
                            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black origin-right scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                        </button>
                    </motion.div>
                </div>

                {/* Image Half */}
                <div className="w-full md:w-5/12 relative aspect-[3/4]">
                    {/* Using Framer Motion Parallax on an Image block */}
                    <motion.div style={{ y: y1 }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
                        <Image
                            src={imageSrc}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-[2000ms] hover:scale-105"
                        />
                    </motion.div>
                </div>

            </div>
        </section >
    );
}
