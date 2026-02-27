"use client"

import React from 'react'

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
    };

    return (
        <section className="py-24 px-[5%]" id="contact">
            <span className="section-label">Contact</span>
            <h2 className="section-title mb-12">Let's work together</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-start">
                <div className="flex flex-col gap-6">
                    <p className="text-base text-muted leading-relaxed">
                        Open to full-time roles, contract work, and interesting technical collaborations. If you've got a backend challenge that needs solving, I'd like to hear about it.
                    </p>
                    <p className="text-base text-muted leading-relaxed">
                        Response time is usually within 24 hours on weekdays.
                    </p>

                    <div className="flex flex-col gap-4 mt-8">
                        {[
                            { label: 'Email', val: 'hello@alexmercer.dev', link: 'mailto:hello@alexmercer.dev' },
                            { label: 'GitHub', val: 'github.com/alexmercer', link: '#' },
                            { label: 'LinkedIn', val: 'linkedin.com/in/alexmercer', link: '#' },
                            { label: 'CV', val: 'Download PDF →', link: '#' }
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-baseline gap-5">
                                <span className="font-mono text-[0.68rem] tracking-[0.12em] uppercase text-dim w-[60px] shrink-0">{item.label}</span>
                                <a href={item.link} className="text-[0.95rem] text-text hover:text-gold transition-colors">{item.val}</a>
                            </div>
                        ))}
                    </div>
                </div>

                <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-mono text-[0.7rem] tracking-[0.12em] uppercase text-muted">Name</label>
                        <input
                            type="text" id="name" placeholder="Your name"
                            className="bg-surface border border-border text-text font-sans text-[0.95rem] p-3.5 outline-none focus:border-gold transition-colors w-full"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-mono text-[0.7rem] tracking-[0.12em] uppercase text-muted">Email</label>
                        <input
                            type="email" id="email" placeholder="you@company.com"
                            className="bg-surface border border-border text-text font-sans text-[0.95rem] p-3.5 outline-none focus:border-gold transition-colors w-full"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="font-mono text-[0.7rem] tracking-[0.12em] uppercase text-muted">Message</label>
                        <textarea
                            id="message" rows="5" placeholder="Tell me about your project or role..."
                            className="bg-surface border border-border text-text font-sans text-[0.95rem] p-3.5 outline-none focus:border-gold transition-colors w-full resize-none"
                        ></textarea>
                    </div>
                    <button type="submit" className="btn self-start">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact
