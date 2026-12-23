import type { CSSProperties, ReactNode } from 'react'
import SectionHeader from './SectionHeader'
import { HeadsetIcon, LayersIcon, ServerIcon, WrenchIcon } from './Icons'

interface SkillGroup {
  icon: ReactNode
  title: string
  skills: string[]
}

const groups: SkillGroup[] = [
  {
    icon: <HeadsetIcon />,
    title: 'Support & Operations',
    skills: [
      'Technical Client Support',
      'API Troubleshooting',
      'Incident Management',
      'Client Communication',
      'Documentation',
      'Authentication & Security',
    ],
  },
  {
    icon: <LayersIcon />,
    title: 'Frontend & Mobile',
    skills: ['Next.js', 'React.js', 'React Native', 'TypeScript', 'JavaScript'],
  },
  {
    icon: <ServerIcon />,
    title: 'Backend & CMS',
    skills: ['Laravel', 'PHP', 'Python', 'Java', 'MySQL', 'Firebase', 'WordPress', 'WooCommerce', 'Payload CMS'],
  },
  {
    icon: <WrenchIcon />,
    title: 'APIs & Tooling',
    skills: ['REST API', 'JWT', 'Postman', 'Git', 'GitHub'],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="section section--tint">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="My toolkit"
          subtitle="The technologies and practices I use every day."
        />
        <div className="skills-grid">
          {groups.map((group, index) => (
            <div
              key={group.title}
              className="skill-group reveal"
              style={{ '--delay': `${index * 70}ms` } as CSSProperties}
            >
              <div className="skill-group-head">
                <span className="skill-group-icon">{group.icon}</span>
                <h3>{group.title}</h3>
              </div>
              <ul className="chip-list">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
