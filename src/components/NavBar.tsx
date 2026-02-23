"use client";
import Link from "next/link";
import { Music, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 font-sans text-xs font-bold tracking-[0.15em] uppercase pointer-events-none transition-all duration-300 ${scrolled
                    ? "bg-[#162521] text-[#F4F1EE] shadow-lg border-b border-[#F4F1EE]/10"
                    : "bg-transparent text-white mix-blend-difference"
                }`}
        >

            {/* Left Links */}
            <div className="flex gap-4 pointer-events-auto">
                {["Sleep", "Experience", "Know", "See", "Connect"].map((link) => (
                    <Link
                        key={link}
                        href="#"
                        className="rounded-full border border-white/20 px-5 py-2 hover:bg-white/10 transition-colors"
                    >
                        {link}
                    </Link>
                ))}
            </div>

            {/* Center Logo */}
            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-auto">
                <span className="font-serif italic capitalize normal-case text-xl font-normal leading-none opacity-80 mb-[-4px]">Villa</span>
                <h1 className="font-serif text-[2.5rem] leading-[0.8] tracking-tighter capitalize normal-case text-center">
                    Amara<br />Pradi
                </h1>
                <span className="text-[0.6rem] tracking-[0.3em] font-sans opacity-70 mt-2">BALI</span>
            </div>

            {/* Right Controls */}
            <div className="flex gap-4 pointer-events-auto items-center">
                <button className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2 hover:bg-white/10 transition-colors">
                    <Music size={14} className="opacity-70" /> Listen
                </button>
                <button className="flex items-center gap-2 rounded-full bg-white text-black px-6 py-2 hover:opacity-80 transition-colors">
                    <Calendar size={14} /> Book
                </button>
            </div>

        </nav>
    );
}
