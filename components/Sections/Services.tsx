import React from 'react';

const services = [
    {
        title: "Branding",
        description: "We craft visual identities that stick. Logos, guidelines, and systems.",
        icon: "✦"
    },
    {
        title: "Web Experiences",
        description: "High-performance websites with cinematic motion and interaction.",
        icon: "⚡"
    },
    {
        title: "3D + Motion",
        description: "Immersive 3D assets and motion graphics that elevate your story.",
        icon: "◉"
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-black text-white relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-4">
                        Our Expertise
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        We blend creativity with technical precision to build digital products that matter.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00f7ff]/50 hover:bg-white/10 transition-all duration-500 backdrop-blur-sm relative overflow-hidden"
                        >
                            <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#00f7ff]/10 rounded-full blur-2xl group-hover:bg-[#00f7ff]/20 transition-all" />

                            <div className="text-4xl mb-6 text-[#00f7ff]">{service.icon}</div>
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:translate-x-1 transition-transform">{service.title}</h3>
                            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
