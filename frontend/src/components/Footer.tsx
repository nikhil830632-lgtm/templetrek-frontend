import Link from "next/link";
import { FC } from "react";

const Footer: FC = () => {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8 mt-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="flex flex-col gap-4">
                        <h4 className="font-serif text-xl font-bold mb-2">TempleTrek</h4>
                        <p className="text-white/80 text-sm leading-relaxed">
                            Your ultimate guide to planning affordable, divine, and hassle-free spiritual journeys across India.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-serif text-lg font-bold mb-2">Quick Links</h4>
                        <Link href="/" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Home</Link>
                        <Link href="/temples" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Destinations</Link>
                        <Link href="/planner" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Trip Planner</Link>
                        <Link href="/blog" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Travel Blog</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-serif text-lg font-bold mb-2">Support</h4>
                        <Link href="#" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Contact Us</Link>
                        <Link href="#" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">FAQs</Link>
                        <Link href="#" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Privacy Policy</Link>
                        <Link href="#" className="text-white/80 hover:text-accent hover:pl-1 transition-all text-sm">Terms of Service</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-serif text-lg font-bold mb-2">Connect With Us</h4>
                        <p className="text-white/80 text-sm">Subscribe to get the latest destination guides and budget travel tips.</p>
                        {/* Simple subscribe mock */}
                        <div className="flex mt-2">
                            <input type="email" placeholder="Email Address" className="px-4 py-2 rounded-l-md w-full focus:outline-none text-text-dark" />
                            <button className="bg-primary hover:bg-primary-dark transition-colors px-4 py-2 rounded-r-md font-semibold text-sm">Subscribe</button>
                        </div>
                    </div>
                </div>
                <div className="text-center pt-8 border-t border-white/10 text-white/60 text-sm">
                    <p>&copy; {new Date().getFullYear()} TempleTrek. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
