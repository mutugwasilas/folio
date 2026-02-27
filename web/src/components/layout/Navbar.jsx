import React from 'react'
import Image from 'next/image'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-5 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md">
            <div className="text-xl font-bold font-ovo">Folio</div>
            <ul className="hidden md:flex gap-8 items-center font-outfit">
                <li><a href="/" className="hover:text-amber-600 transition">Home</a></li>
                <li><a href="/about" className="hover:text-amber-600 transition">About</a></li>
                <li><a href="/projects" className="hover:text-amber-600 transition">Projects</a></li>
                <li><a href="/contact" className="hover:text-amber-600 transition">Contact</a></li>
            </ul>
            <a href="/contact" className="px-6 py-2 border border-black rounded-full font-outfit hover:bg-black hover:text-white transition">Contact Me</a>
        </nav>
    )
}

export default Navbar
