"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "./TextReveal";
import Image from "next/image";

export default function HeroCinematic() {
    const container = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0vh", "30vh"]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <div ref={container} className="relative h-screen w-full overflow-hidden bg-black">
            {/* Background Parallax Image */}
            <motion.div style={{ y, scale, opacity }} className="absolute inset-0 w-full h-full">
                <Image
                    src="/images/hero.png"
                    alt="Luxury Hotel Hero"
                    fill
                    priority
                    className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#F4F1EE]" />
            </motion.div>

            {/* Foreground Content */}
            <div className="relative z-10 w-full h-full flex flex-col justify-end pb-24 px-8 md:px-16 lg:px-32 max-w-[1800px] mx-auto">
                <div className="max-w-4xl text-[#F4F1EE]">
                    <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] tracking-tighter mb-8">
                        <TextReveal delay={2}>Lavender</TextReveal>
                        <br />
                        <span className="ml-[10%]"><TextReveal delay={3}>Shore.</TextReveal></span>
                    </h1>

                    <div className="w-full md:w-1/2 ml-auto font-sans font-light tracking-wide text-sm md:text-base opacity-90">
                        <TextReveal delay={6}>
                            An uncompromising approach to barefoot luxury. Where the Aegean meets architectural purity.
                        </TextReveal>
                    </div>
                </div>
            </div>
        </div>
    );
}
