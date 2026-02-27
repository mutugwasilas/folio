import React from 'react'

const Projects = () => {
    const projects = [
        {
            num: '01',
            title: 'PayCore — Payment Gateway API',
            desc: 'A multi-provider payment processing service handling M-Pesa, Stripe, and Flutterwave integrations. Processes ~800k transactions/month with a 99.97% success rate and full webhook retry logic.',
            tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery']
        },
        {
            num: '02',
            title: 'StreamPipe — Real-time Event System',
            desc: 'An event-driven pipeline built on Kafka that ingests and routes analytics events across microservices. Handles 50k+ events/sec with configurable routing rules and dead-letter queues.',
            tags: ['Go', 'Kafka', 'Kubernetes', 'Prometheus']
        },
        {
            num: '03',
            title: 'AuthVault — Identity & Access Service',
            desc: 'A standalone auth microservice with JWT + refresh token rotation, OAuth2 social login, RBAC, and rate limiting. Drop-in integration via REST or gRPC.',
            tags: ['Node.js', 'NestJS', 'MongoDB', 'Redis', 'Docker']
        },
        {
            num: '04',
            title: 'QueryLens — DB Query Analyser',
            desc: "An open-source CLI tool that hooks into PostgreSQL's pg_stat_statements and surfaces slow queries, missing indexes, and sequential scan warnings with actionable recommendations.",
            tags: ['Python', 'PostgreSQL', 'CLI', 'Open Source']
        }
    ]

    return (
        <section className="py-24 px-[5%] border-b border-border" id="work">
            <span className="section-label">Selected Projects</span>
            <h2 className="section-title">Things I've built</h2>

            <div className="flex flex-col bg-border border border-border mt-12 gap-[1px]">
                {projects.map((project, idx) => (
                    <div key={idx} className="bg-surface p-8 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-start hover:bg-[#1c1c1c] transition-colors group">
                        <div>
                            <p className="font-mono text-[0.7rem] text-dim mb-2">{project.num}</p>
                            <h3 className="text-xl font-semibold text-text mb-3">{project.title}</h3>
                            <p className="text-[0.9rem] text-muted leading-relaxed max-w-[540px] mb-5">{project.desc}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, tIdx) => (
                                    <span key={tIdx} className="font-mono text-[0.68rem] tracking-[0.08em] text-muted border border-border bg-bg px-2 py-1">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <a href="#" className="font-mono text-[0.75rem] tracking-[0.1em] text-gold whitespace-nowrap hover:opacity-70 transition-opacity">
                            GitHub →
                        </a>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects
