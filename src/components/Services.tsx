import type { CSSProperties, ReactNode } from 'react'
import SectionHeader from './SectionHeader'
import { CodeIcon, HeadsetIcon, PlugIcon, ShieldIcon } from './Icons'

interface Service {
  icon: ReactNode
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: <HeadsetIcon />,
    title: 'Technical Client Support',
    description:
      'Providing expert technical support for production web platforms, diagnosing and resolving frontend, backend, and API-related issues. Ensuring timely resolution under tight deadlines with SLA-driven support.',
  },
  {
    icon: <CodeIcon />,
    title: 'Web & Backend Development',
    description:
      'Developing and maintaining secure, responsive web applications using Next.js, React, and Laravel. Building robust authentication systems, APIs, and ensuring high availability for 24/7 operations.',
  },
  {
    icon: <PlugIcon />,
    title: 'API Integration & Troubleshooting',
    description:
      'Expert in API troubleshooting, integration support, and ensuring seamless communication between systems. Working with REST APIs, authentication mechanisms, and distributed systems.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Security & Authentication',
    description:
      'Implementing robust security measures including JWT (bearer & self-signed), refresh tokens, OTP-based authentication, federated tokens, and API tokens for secure web platforms.',
  },
]

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title="How I can help"
          subtitle="From fixing production issues to building secure platforms, I keep systems reliable and the people using them supported."
        />
        <div className="services-grid">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="service-card reveal"
              style={{ '--delay': `${index * 70}ms` } as CSSProperties}
            >
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
