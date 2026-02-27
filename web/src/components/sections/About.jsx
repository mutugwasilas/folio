import React from 'react'

const About = () => {
    return (
        <section className="py-24 px-[5%] border-b border-border grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-12 md:gap-24 items-start" id="about">
            <div className="md:sticky md:top-24">
                <span className="section-label">About</span>
                <h2 className="section-title">Who I am</h2>
                <div className="flex flex-col border-t border-border mt-10">
                    {[
                        { key: 'Based', val: 'Nairobi, KE' },
                        { key: 'Experience', val: '5+ Years' },
                        { key: 'Focus', val: 'APIs & Infrastructure' },
                        { key: 'Status', val: 'Available', color: '#4caf7d' }
                    ].map((item, idx) => (
                        <div key={idx} className="flex justify-between items-baseline py-3 border-b border-border gap-8">
                            <span className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-dim shrink-0">{item.key}</span>
                            <span className="text-[0.92rem] text-text text-right" style={item.color ? { color: item.color } : {}}>{item.val}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-6">
                <p className="text-base text-muted leading-[1.85]">
                    I'm a backend developer with a strong focus on <strong className="text-text font-medium">API design</strong>, <strong className="text-text font-medium">system architecture</strong>, and <strong className="text-text font-medium">database engineering</strong>. I enjoy solving hard infrastructure problems and writing code that other engineers can trust and extend.
                </p>
                <p className="text-base text-muted leading-[1.85]">
                    My experience ranges from building <strong className="text-text font-medium">payment processing pipelines</strong> to <strong className="text-text font-medium">real-time event systems</strong> serving millions of requests per day. I take pride in writing clean, well-documented code and systems that don't break at 2am.
                </p>
                <p className="text-base text-muted leading-[1.85]">
                    Outside of work you'll find me contributing to open source, reading about distributed systems, or mentoring junior developers.
                </p>
            </div>
        </section>
    )
}

export default About
