"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "How far are you from the airport (DPS)?",
        answer: "We are approximately a 45-minute to 1-hour drive from Ngurah Rai International Airport, depending on traffic. We offer private transfers which you can book directly with us."
    },
    {
        question: "Do you offer vegan or gluten-free dining options?",
        answer: "Yes, our on-site restaurant specializes in organic, locally-sourced cuisine with extensive vegan, vegetarian, and gluten-free menus available daily."
    },
    {
        question: "Is the hotel adults only?",
        answer: "To maintain the quiet, sanctuary-like atmosphere of Villa Amara Pradi, we currently only accommodate guests aged 16 and older."
    },
    {
        question: "Can we book wellness treatments in advance?",
        answer: "Absolutely. We highly recommend booking your spa treatments, massages, and private yoga sessions before your arrival to guarantee availability."
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default

    const toggleOpen = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full bg-[#F4F1EE] py-32 px-4 md:px-16 flex flex-col md:flex-row gap-16 md:gap-32 max-w-[1800px] mx-auto">

            {/* Left Column: Sticky Title */}
            <div className="w-full md:w-1/3">
                <div className="sticky top-32">
                    <span className="font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[#162521]/50 mb-6 block">
                        FAQ
                    </span>
                    <h2 className="font-serif text-5xl md:text-6xl text-[#162521] tracking-tighter leading-tight">
                        Common<br />questions
                    </h2>
                </div>
            </div>

            {/* Right Column: Accordion */}
            <div className="w-full md:w-2/3 max-w-3xl">
                <div className="border-t border-[#162521]/10">
                    {faqs.map((faq, i) => {
                        const isOpen = openIndex === i;

                        return (
                            <div key={i} className="border-b border-[#162521]/10 py-8">
                                <button
                                    onClick={() => toggleOpen(i)}
                                    className="w-full flex items-center justify-between text-left group"
                                >
                                    <span className={`font-sans text-xl md:text-2xl font-medium tracking-tight transition-colors ${isOpen ? 'text-[#162521]' : 'text-[#162521]/60 group-hover:text-[#162521]'}`}>
                                        {faq.question}
                                    </span>

                                    {/* +/- Icon */}
                                    <span className="ml-8 text-[#162521]/40 group-hover:text-[#162521] transition-colors">
                                        {isOpen ? <Minus size={24} strokeWidth={1} /> : <Plus size={24} strokeWidth={1} />}
                                    </span>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pt-6 font-sans text-[15px] leading-relaxed text-[#162521]/70 max-w-2xl">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>

        </section>
    );
}
