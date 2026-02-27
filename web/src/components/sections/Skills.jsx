import React from 'react'

const Skills = () => {
    const skillGroups = [
        { title: 'Languages', list: ['Python', 'Go', 'TypeScript / Node.js', 'Java', 'Bash / Shell'] },
        { title: 'Frameworks & APIs', list: ['FastAPI / Django', 'Express.js / NestJS', 'gRPC & REST', 'GraphQL', 'OpenAPI / Swagger'] },
        { title: 'Databases', list: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'MySQL'] },
        { title: 'Infrastructure & DevOps', list: ['Docker & Kubernetes', 'AWS / GCP', 'Kafka & RabbitMQ', 'GitHub Actions / CI-CD', 'Terraform'] }
    ]

    return (
        <section className="py-24 px-[5%] border-b border-border" id="skills">
            <span className="section-label">Technical Skills</span>
            <h2 className="section-title">What I work with</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-border border border-border mt-12 gap-[1px]">
                {skillGroups.map((group, idx) => (
                    <div key={idx} className="bg-surface p-7">
                        <p className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-gold mb-5">{group.title}</p>
                        <ul className="flex flex-col gap-2">
                            {group.list.map((skill, sIdx) => (
                                <li key={sIdx} className="text-[0.9rem] text-text flex items-center gap-2 before:content-['›'] before:text-gold before:text-base">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills
