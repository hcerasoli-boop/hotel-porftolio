"use client";
import { Star } from "lucide-react";

export default function GuestStories() {
    const stories = [
        {
            platform: "Google Maps",
            text: "There's a rare kind of magic here. You wake up to filtered light, soft sounds, and the scent of something warm coming from the kitchen. The staff somehow know when to be invisible and when to be right there. It's the opposite of mass tourism. It's calm, curated, and real. We didn't take many photos. We just... were.",
            author: "ELENA V",
            context: "FROM POLAND - STAYED IN THE PAVILION",
            color: "#4285F4" // Google Blue approx
        },
        {
            platform: "airbnb",
            text: "We came here for our honeymoon and found ourselves planning our anniversary before we even checked out. It's hard to describe this place without sounding dramatic, but Villa Amara Pradi really is that beautiful.",
            author: "NATALIE & THEO",
            context: "FROM POLAND - STAYED IN THE PAVILION",
            color: "#FF5A5F" // Airbnb Red approx
        },
        {
            platform: "Tripadvisor",
            text: "Silence that didn't feel empty, space that felt held. I stayed four nights and came back home lighter, slower, and clearer.",
            author: "JESSICA MERCEDES",
            context: "FROM POLAND - STAYED IN THE PAVILION",
            color: "#00AF87" // Tripadvisor Green approx
        }
    ];

    return (
        <section className="w-full bg-[#F4F1EE] pt-32 pb-24 px-4 md:px-16 flex flex-col items-center text-center">

            {/* 5 Stars */}
            <div className="flex gap-1 mb-8 text-[#7D5C8A]">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" className="opacity-80" />
                ))}
            </div>

            <h2 className="font-serif text-6xl md:text-[6rem] text-[#162521] tracking-tighter leading-none mb-6">
                Guest stories
            </h2>
            <p className="font-sans text-[#2D2D2D]/80 text-[0.65rem] font-bold tracking-[0.2em] uppercase mb-16">
                200+ happy guests so far
            </p>

            {/* Review Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[90rem]">
                {stories.map((story, i) => (
                    <div key={i} className="bg-white rounded-2xl p-8 md:p-12 flex flex-col text-left shadow-sm">

                        {/* Platform Logo Faked with colored Text for speed */}
                        <div className="font-sans font-bold text-lg mb-8" style={{ color: story.color }}>
                            {story.platform}
                        </div>

                        <p className="font-sans text-[15px] leading-relaxed text-[#2D2D2D]/80 flex-1 mb-12">
                            {story.text}
                        </p>

                        <div className="mt-auto">
                            <span className="block font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[#162521] mb-1">
                                {story.author}
                            </span>
                            <span className="block font-sans text-[0.6rem] font-bold tracking-[0.15em] uppercase text-[#2D2D2D]/40">
                                {story.context}
                            </span>
                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
}
