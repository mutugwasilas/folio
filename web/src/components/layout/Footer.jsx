import React from 'react'

const Footer = () => {
    return (
        <footer className="border-t border-border px-[5%] py-7 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[0.72rem] text-dim tracking-[0.08em]">© 2025 Alex Mercer</span>
            <div className="flex gap-8">
                <a href="#" className="font-mono text-[0.72rem] text-muted tracking-[0.08em] hover:text-gold transition-colors">GitHub</a>
                <a href="#" className="font-mono text-[0.72rem] text-muted tracking-[0.08em] hover:text-gold transition-colors">LinkedIn</a>
                <a href="#" className="font-mono text-[0.72rem] text-muted tracking-[0.08em] hover:text-gold transition-colors">Twitter</a>
            </div>
        </footer>
    )
}

export default Footer
