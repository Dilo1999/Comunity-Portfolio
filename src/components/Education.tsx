import SectionHeader from './SectionHeader'
import { GradCapIcon } from './Icons'

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader eyebrow="Education" title="Academic background" />
        <article className="edu-card reveal">
          <span className="edu-icon">
            <GradCapIcon size={26} />
          </span>
          <div className="edu-body">
            <h3>Bachelor of Information and Communication Technology (BICT) – Honours</h3>
            <p className="edu-spec">Specialisation: Software Technology</p>
            <p className="edu-inst">University of Sri Jayewardenepura · Sri Lanka</p>
          </div>
          <span className="edu-period">2020 – 2025</span>
        </article>
      </div>
    </section>
  )
}

export default Education
