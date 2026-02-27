import React from 'react'

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 bg-bg border-b border-border flex items-center justify-between px-[5%] py-5">
            <span className="font-mono text-[0.95rem] text-gold tracking-tight">alex.mercer()</span>

            <ul className="flex gap-6 md:gap-10 items-center list-none">
                <li><a href="#about" className="font-mono text-[0.85rem] text-muted tracking-tight hover:text-text transition-colors">About</a></li>
                <li><a href="#skills" className="font-mono text-[0.85rem] text-muted tracking-tight hover:text-text transition-colors">Skills</a></li>
                <li><a href="#work" className="font-mono text-[0.85rem] text-muted tracking-tight hover:text-text transition-colors">Work</a></li>
                <li><a href="#contact" className="font-mono text-[0.85rem] text-muted tracking-tight hover:text-text transition-colors">Contact</a></li>
            </ul>
        </nav>
    )
}

export default Navbar
