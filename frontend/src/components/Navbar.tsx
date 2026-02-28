import Link from "next/link";
import { FC } from "react";

const Navbar: FC = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 py-4 bg-white/85 backdrop-blur-md border-b border-white/20 shadow-sm transition-all duration-300">
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="font-serif text-2xl font-bold text-secondary flex items-center gap-2">
                    {/* We will rely on Lucide Icons or Heroicons later for the OM icon */}
                    <span className="text-primary italic text-xl">ॐ</span>
                    TempleTrek
                </Link>
                <button className="md:hidden text-2xl text-text-dark">
                    ☰
                </button>
                <div className="hidden md:flex gap-8 items-center">
                    <Link href="/" className="font-medium text-text-dark hover:text-primary transition-colors">Home</Link>
                    <Link href="/temples" className="font-medium text-text-dark hover:text-primary transition-colors">Destinations</Link>
                    <Link href="/planner" className="font-medium text-text-dark hover:text-primary transition-colors">Plan Trip</Link>
                    <Link href="/directory" className="font-medium text-text-dark hover:text-primary transition-colors">Food & Stays</Link>
                    <Link href="/login" className="font-sans font-semibold text-white bg-gradient-to-br from-primary to-primary-dark shadow-[0_4px_15px_rgba(255,112,67,0.3)] hover:shadow-[0_6px_20px_rgba(255,112,67,0.4)] hover:-translate-y-0.5 transition-all duration-300 rounded-full px-6 py-2">
                        Login / Sign Up
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
