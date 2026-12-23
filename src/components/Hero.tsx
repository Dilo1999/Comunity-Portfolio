import { downloadResume } from '../utils/helpers'
import profileImage from '../assets/abc.jpg'
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PinIcon,
  ShieldIcon,
} from './Icons'

const roles = ['Client Operations', 'Technical Support', 'Digital Assets & FinTech', 'Web Developer']

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="status-pill reveal">
            <span className="status-dot" />
            Open to new opportunities
          </span>

          <h1 className="hero-name reveal">
            Hi, I'm <span className="text-gradient">Dilshan</span>.
            <br />I keep products running and clients happy.
          </h1>

          <p className="hero-lead reveal">
            I'm a Client Operations Associate and Web Developer. I support production platforms,
            troubleshoot APIs and build secure web apps with Next.js, Laravel and WordPress.
          </p>

          <ul className="role-list reveal" aria-label="Roles">
            {roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <div className="hero-actions reveal">
            <a href="mailto:nimeshdilshan440@gmail.com" className="btn btn-primary btn-lg">
              Hire me <ArrowUpRightIcon />
            </a>
            <button onClick={downloadResume} className="btn btn-secondary btn-lg">
              <DownloadIcon /> Download resume
            </button>
          </div>

          <div className="hero-meta reveal">
            <span className="hero-location">
              <PinIcon /> Colombo, Sri Lanka
            </span>
            <span className="hero-divider" aria-hidden />
            <div className="social-row">
              <a href="https://github.com/Dilo1999" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a
                href="https://linkedin.com/in/dilshan-senanayaka-7a78a9211"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a href="mailto:nimeshdilshan440@gmail.com" aria-label="Email">
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="portrait">
            <img src={profileImage} alt="Portrait of Dilshan Senanayaka" />
          </div>

          <div className="float-card float-card--top">
            <span className="float-value">2+ yrs</span>
            <span className="float-label">Building &amp; supporting web platforms</span>
          </div>

          <div className="float-card float-card--bottom">
            <span className="float-icon">
              <ShieldIcon size={18} />
            </span>
            <div>
              <span className="float-title">Secure by default</span>
              <span className="float-label">JWT · OTP · API tokens</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
