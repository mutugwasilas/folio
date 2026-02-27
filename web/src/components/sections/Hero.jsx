import React from 'react'

const Hero = () => {
    return (
        <section className="min-h-[90vh] flex flex-col justify-center px-[5%] py-24 border-b border-border max-w-[900px]">
            <div className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.15em] text-gold mb-7 before:content-['//'] before:opacity-40">
                Backend Developer
            </div>

            <h1 className="text-5xl md:text-8xl font-semibold leading-[1.05] tracking-tighter text-text mb-5">
                Alex Mercer
            </h1>

            <p className="text-lg md:text-2xl font-light text-muted mb-8">
                Building <strong className="text-text font-medium">robust systems</strong> and <strong className="text-text font-medium">scalable APIs</strong> that power real products.
            </p>

            <p className="text-base text-muted leading-relaxed max-w-[560px] mb-12">
                5+ years designing and shipping backend infrastructure — from RESTful APIs and microservices to distributed systems and database optimization. I care about reliability, performance, and clean architecture.
            </p>

            <div className="flex flex-wrap items-center gap-6">
                <a href="#work" className="btn">View Projects</a>
                <a href="#contact" className="btn btn-outline">Get in Touch</a>
            </div>

            <div className="mt-16 flex items-center gap-3 font-mono text-[0.78rem] text-muted">
                <div className="status-dot animate-pulse"></div>
                Open to new opportunities — remote preferred
            </div>
        </section>
    )
}

export default Hero
