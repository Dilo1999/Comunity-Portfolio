import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons'

const channels = [
  { icon: <MailIcon />, label: 'Email', value: 'nimeshdilshan440@gmail.com', href: 'mailto:nimeshdilshan440@gmail.com' },
  { icon: <PhoneIcon />, label: 'Phone', value: '+94 76 923 0572', href: 'tel:+94769230572' },
  { icon: <GitHubIcon />, label: 'GitHub', value: 'Dilo1999', href: 'https://github.com/Dilo1999', external: true },
  {
    icon: <LinkedInIcon />,
    label: 'LinkedIn',
    value: 'Dilshan Senanayaka',
    href: 'https://linkedin.com/in/dilshan-senanayaka-7a78a9211',
    external: true,
  },
]

const Contact = () => {
  return (
    <section id="contact" className="section section--contact">
      <div className="container">
        <div className="cta-panel reveal">
          <div className="cta-glow" aria-hidden />
          <span className="eyebrow eyebrow--light">Contact</span>
          <h2 className="cta-title">
            Your project.
            <br />
            <span className="text-gradient-light">Professionally delivered.</span>
          </h2>
          <p className="cta-text">
            Need support for a live platform, an API integration or a secure web app? Let's talk.
          </p>
          <div className="cta-actions">
            <a href="mailto:nimeshdilshan440@gmail.com" className="btn btn-light btn-lg">
              Send me a message <ArrowUpRightIcon />
            </a>
            <a
              href="https://linkedin.com/in/dilshan-senanayaka-7a78a9211"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light btn-lg"
            >
              Schedule a call
            </a>
          </div>

          <ul className="channel-grid">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  className="channel"
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="channel-icon">{c.icon}</span>
                  <span className="channel-text">
                    <span className="channel-label">{c.label}</span>
                    <span className="channel-value">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Contact
