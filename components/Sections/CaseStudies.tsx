import React from 'react';

const projects = [
    {
        client: "Aerone",
        category: "Web Platform",
        year: "2025"
    },
    {
        client: "CyberPulse",
        category: "Branding & 3D",
        year: "2024"
    },
    {
        client: "Nexus AI",
        category: "Product Design",
        year: "2024"
    },
    {
        client: "Velocita",
        category: "Motion Graphics",
        year: "2025"
    }
];

const CaseStudies = () => {
    return (
        <section id="work" className="py-24 bg-[#050505] text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-4">
                            Selected Work
                        </h2>
                        <p className="text-gray-400">Puhsing boundaries for forward-thinking brands.</p>
                    </div>
                    <button className="text-[#00f7ff] border-b border-[#00f7ff] pb-1 hover:text-white hover:border-white transition-all">
                        View All Projects &rarr;
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <div key={idx} className="group cursor-pointer">
                            {/* Pseudo-image placeholder */}
                            <div className="aspect-video bg-white/5 rounded-xl border border-white/5 overflow-hidden relative mb-6">
                                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/20 to-[#00f7ff]/5 group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-sm font-bold border border-white/20">View Case Study</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-b border-white/10 pb-4 group-hover:border-[#00f7ff] transition-colors">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">{project.client}</h3>
                                    <p className="text-sm text-gray-500 uppercase tracking-widest">{project.category}</p>
                                </div>
                                <span className="text-gray-600 font-mono">{project.year}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
