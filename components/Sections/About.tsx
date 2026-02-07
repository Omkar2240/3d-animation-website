import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-[#0a0a0a] text-white">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
                <div className="flex-1">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        We are <span className="text-[#00f7ff]">NeonFrame</span>.
                    </h2>
                    <p className="text-xl text-gray-400 leading-relaxed mb-8">
                        A digital boutique studio focused on high-end motion and immersive web experiences. We don't just build websites; we create cinematic journeys that users remember.
                    </p>
                    <div className="flex gap-12 border-t border-white/10 pt-8">
                        <div>
                            <div className="text-3xl font-bold text-white">45+</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1">Projects</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-white">100%</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1">On Time</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-white">Global</div>
                            <div className="text-sm text-gray-500 uppercase tracking-widest mt-1">Clients</div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full relative">
                    {/* Abstract decorative element */}
                    <div className="aspect-square rounded-full border border-white/10 flex items-center justify-center p-12 relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#00f7ff]/10 to-purple-500/10 rounded-full blur-3xl" />
                        <div className="w-full h-full rounded-full border border-dashed border-white/20 animate-spin-slow" />
                        <div className="absolute text-center">
                            <span className="block text-6xl">✨</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
