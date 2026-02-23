"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ImageMesh from "./ImageMesh"; // Optional WebGL component

export default function StickyGallery() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section ref={targetRef} className="relative h-[200vh] bg-[#F4F1EE]">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden w-full">
                {/* Gallery Wrapper */}
                <motion.div style={{ x }} className="flex gap-24 px-32 pl-[20vw] relative w-[200vw]">
                    {/* Card 1 */}
                    <div className="flex-shrink-0 w-[45vw] h-[65vh] flex flex-col justify-end relative rounded-sm overflow-hidden group">
                        <div className="w-full h-full relative overflow-hidden bg-black/10">
                            <ImageMesh src="/images/room.png" alt="The Sanctuary Suite" className="w-full h-full transition-transform duration-[2000ms] group-hover:scale-105" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                        <h3 className="absolute bottom-12 left-12 font-serif text-5xl text-white tracking-wide">
                            The Sanctuary
                        </h3>
                    </div>

                    {/* Card 2 */}
                    <div className="flex-shrink-0 w-[45vw] h-[65vh] flex flex-col justify-end relative rounded-sm overflow-hidden group">
                        <div className="w-full h-full relative overflow-hidden bg-black/10">
                            {/* Optional fallback if ImageMesh breaks aspect ratio */}
                            <img src="/images/hero.png" alt="The Ocean Villa" className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                        <h3 className="absolute bottom-12 left-12 font-serif text-5xl text-white tracking-wide">
                            Ocean Villa
                        </h3>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
