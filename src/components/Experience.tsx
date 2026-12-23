import { useState } from 'react'
import SectionHeader from './SectionHeader'
import { CalendarIcon, ChevronDownIcon } from './Icons'

interface ExperienceDetail {
  heading: string
  points: string[]
}

interface Role {
  title: string
  company: string
  period: string
  current?: boolean
  technologies: string[]
  details: ExperienceDetail[]
}

const experiences: Role[] = [
  {
    title: 'Junior Software Developer',
    company: 'M Data Zone SA (Pvt) Ltd',
    period: 'Jul 2025 – Present',
    current: true,
    technologies: ['Next.js', 'Payload CMS', 'WordPress', 'PHP', 'JWT', 'REST API', 'JavaScript', 'TypeScript'],
    details: [
      {
        heading: 'Client-Focused Web & Backend Systems Support',
        points: [
          'Provided ongoing technical support for production web platforms, diagnosing and resolving frontend, backend, and API-related issues',
          'Acted as a primary technical point of contact for internal stakeholders, ensuring timely resolution under tight deadlines',
          'Monitored system performance, authentication flows, and API integrations to ensure reliability and security',
        ],
      },
      {
        heading: 'Secure Web Platform Development (Next.js & Payload CMS)',
        points: [
          'Developed and maintained a fully responsive business website using Next.js with high performance and SEO optimisation',
          'Built secure backend communication using Payload CMS and custom APIs',
          'Implemented robust authentication mechanisms including JWT, refresh tokens, OTP-based authentication, and API tokens',
        ],
      },
      {
        heading: 'WordPress Backend & Plugin Development',
        points: [
          'Refactored complex backend logic into modular, reusable custom WordPress plugins using PHP',
          'Improved system maintainability, performance, and security in line with industry best practices',
        ],
      },
    ],
  },
  {
    title: 'Software Engineering Intern',
    company: 'Sri Lanka Export Development Board (EDB)',
    period: 'May 2024 – Nov 2025',
    technologies: ['Laravel', 'React Native', 'PHP', 'JavaScript', 'MySQL', 'REST API'],
    details: [
      {
        heading: 'Enterprise Web Application Support (Laravel)',
        points: [
          'Supported and enhanced enterprise-level web applications, addressing user-reported issues and improving account management features',
          'Worked closely with internal users to understand operational requirements and translate them into technical solutions',
        ],
      },
      {
        heading: 'CRM & Mobile Application Support (React Native)',
        points: [
          'Developed and supported a React Native mobile application mirroring a CRM web system',
          'Ensured feature parity, stability, and smooth user experience across platforms',
        ],
      },
      {
        heading: 'Internal Systems Development',
        points: [
          'Designed and implemented secure backend functionalities including user access control and role-based permissions',
        ],
      },
    ],
  },
]

const Experience = () => {
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]))

  const toggle = (index: number) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've worked"
          subtitle="Hands-on roles across support, backend systems and secure web platforms."
        />

        <ol className="timeline">
          {experiences.map((role, index) => {
            const isOpen = expanded.has(index)
            const panelId = `role-panel-${index}`

            return (
              <li key={role.title} className={`timeline-item reveal ${isOpen ? 'is-open' : ''}`}>
                <span className={`timeline-dot ${role.current ? 'is-current' : ''}`} aria-hidden />

                <article className="role-card">
                  <button
                    className="role-head"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <div className="role-head-main">
                      <div className="role-title-row">
                        <h3>{role.title}</h3>
                        {role.current && <span className="badge-current">Current</span>}
                      </div>
                      <span className="role-company">{role.company}</span>
                    </div>
                    <div className="role-head-side">
                      <span className="role-period">
                        <CalendarIcon /> {role.period}
                      </span>
                      <span className="role-chevron">
                        <ChevronDownIcon />
                      </span>
                    </div>
                  </button>

                  <ul className="chip-list chip-list--sm role-tech">
                    {role.technologies.map((tech) => (
                      <li key={tech} className="chip chip--accent">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div id={panelId} className="role-panel" role="region">
                    <div className="role-panel-inner">
                      {role.details.map((detail) => (
                        <div key={detail.heading} className="role-detail">
                          <h4>{detail.heading}</h4>
                          <ul>
                            {detail.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Experience
