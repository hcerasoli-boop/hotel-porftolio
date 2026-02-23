"use client";
import Image from "next/image";

export default function CuratedExperiences() {
    const experiences = [
        {
            id: 1,
            title: "Morning Garden Yoga",
            description: "Start your day barefoot on warm wood, with slow breath and birdsong in the garden.",
            image: "/images/exp-1.png",
            tags: ["DAILY AT 7:30 AM", "ALL LEVELS WELCOME"]
        },
        {
            id: 2,
            title: "Waterfall Storytelling",
            description: "Gather by the garden firepit with warm blankets, herbal tea and gentle stories from local guides.",
            image: "/images/exp-2.png",
            tags: ["FRIDAYS AT DUSK", "LIMITED TO 8 GUESTS"]
        },
        {
            id: 3,
            title: "Slow Fire & Story Night",
            description: "Gather by the garden firepit with warm blankets, herbal tea and gentle stories from local guides.",
            image: "/images/exp-3.png",
            tags: ["FRIDAYS AT DUSK", "LIMITED TO 8 GUESTS"]
        }
    ];

    return (
        <section className="w-full bg-[#EADDCE] py-32 px-4 md:px-16 flex flex-col items-center">

            {/* Header */}
            <div className="text-center mb-16">
                <h2 className="font-serif text-6xl md:text-8xl text-[#162521] tracking-tighter mb-6">
                    Curated Experiences
                </h2>
                <p className="font-sans text-[#2D2D2D]/80 text-lg max-w-md mx-auto">
                    Curated rituals, soft rhythms, and simple pleasures.
                </p>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl items-stretch">
                {experiences.map((exp) => (
                    <div key={exp.id} className="bg-white rounded-[2rem] p-4 flex flex-col h-full group cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500">

                        {/* Image Block */}
                        <div className="relative w-full aspect-square rounded-[1.5rem] overflow-hidden mb-6">
                            <Image
                                src={exp.image}
                                alt={exp.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                            />

                            {/* Optional absolute CTA like the screenshot */}
                            {exp.id === 3 && (
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="bg-white px-6 py-2 rounded-full font-sans text-[0.6rem] font-bold tracking-[0.2em] uppercase text-[#2D2D2D]">
                                        Show Details
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Text Content */}
                        <div className="px-2 pb-4 flex flex-col flex-grow">
                            <h3 className="font-sans text-2xl tracking-tight text-[#162521] font-medium mb-3">
                                {exp.title}
                            </h3>
                            <p className="font-sans text-sm text-[#2D2D2D]/70 leading-relaxed mb-8 flex-grow">
                                {exp.description}
                            </p>

                            {/* Badges */}
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {exp.tags.map((tag, i) => (
                                    <span key={i} className="border border-[#2D2D2D]/20 rounded-full px-3 py-1 font-sans text-[0.55rem] font-bold tracking-[0.15em] text-[#2D2D2D]/60 uppercase">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
}
