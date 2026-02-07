import React from 'react';

const Contact = () => {
    return (
        <footer id="contact" className="py-24 bg-black text-white relative border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    <div>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                            Let's build <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f7ff] to-purple-500">
                                something epic.
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-md">
                            Ready to elevate your brand? Drop us a line and let's discuss your next big move.
                        </p>

                        <div className="mt-12 space-y-4">
                            <a href="mailto:hello@neonframe.studio" className="block text-2xl hover:text-[#00f7ff] transition-colors">hello@neonframe.studio</a>
                            <p className="text-xl text-gray-500">+1 (555) 000-0000</p>
                        </div>
                    </div>

                    <form className="space-y-6 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 uppercase tracking-widest">Name</label>
                                <input type="text" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-[#00f7ff] transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 uppercase tracking-widest">Email</label>
                                <input type="email" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-[#00f7ff] transition-colors" placeholder="john@company.com" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 uppercase tracking-widest">Project Type</label>
                            <select className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-[#00f7ff] transition-colors">
                                <option>Web Design & Dev</option>
                                <option>Branding</option>
                                <option>Motion Graphics</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 uppercase tracking-widest">Message</label>
                            <textarea className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:border-[#00f7ff] transition-colors h-32" placeholder="Tell us about your project..." />
                        </div>

                        <button className="w-full py-4 bg-[#00f7ff] text-black font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors">
                            Send Request
                        </button>
                    </form>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>© 2026 NeonFrame Studio. All rights reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Contact;
