import React from 'react';

const steps = [
    {
        num: "01",
        title: "Discover",
        desc: "We dive deep into your brand, goals, and audience to build a solid strategy."
    },
    {
        num: "02",
        title: "Design",
        desc: "Crafting visual systems and high-fidelity prototypes that define the look and feel."
    },
    {
        num: "03",
        title: "Build",
        desc: "Clean code, fluid animations, and robust engineering for seamless performance."
    },
    {
        num: "04",
        title: "Launch",
        desc: "Testing, optimization, and deployment. We ensure your debut is flawless."
    }
];

const Process = () => {
    return (
        <section id="process" className="py-24 bg-black text-white relative">
            <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#00f7ff]/5 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">How We Work</h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative pt-8">
                            {/* Top border line */}
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10">
                                <div className="w-0 h-full bg-[#00f7ff] transition-all duration-700 hover:w-full group-hover:w-full" />
                            </div>

                            <span className="text-5xl font-mono font-bold text-[#00f7ff]/20 block mb-4">{step.num}</span>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
