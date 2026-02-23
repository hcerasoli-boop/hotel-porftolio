"use client";
import { motion, Variants } from "framer-motion";

interface TextRevealProps {
    children: string;
    delay?: number;
}

export default function TextReveal({ children, delay = 0 }: TextRevealProps) {
    // Simple word split, for production use split-type for line wrapping
    const words = children.split(" ");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: delay * 0.1 },
        }),
    };

    const child: Variants = {
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                ease: [0.76, 0, 0.24, 1], // The "Authentic" ease
                duration: 0.9,
            },
        },
        hidden: {
            y: "110%",
            opacity: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                ease: [0.76, 0, 0.24, 1],
            },
        },
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-wrap"
        >
            {words.map((word, index) => (
                <span key={index} className="overflow-hidden inline-block mr-[0.25em]">
                    <motion.span variants={child} className="inline-block pb-1">
                        {word}
                    </motion.span>
                </span>
            ))}
        </motion.div>
    );
}
