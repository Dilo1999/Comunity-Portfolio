import privacyGraphic from '../assets/privacy-first-age-verification.png'
import zkProofGraphic from '../assets/zero-knowledge-proofs-explained.png'
import SectionHeader from './SectionHeader'
import { ArrowUpRightIcon } from './Icons'

interface Contribution {
  tag: string
  title: string
  description: string
  linkLabel: string
  linkUrl: string
  image?: string
  imageAlt?: string
}

const contributions: Contribution[] = [
  {
    tag: 'Web3 · Privacy',
    title: 'Midnight Network — Privacy Explainer',
    description:
      'Created and published a beginner-friendly LinkedIn post explaining how an app could verify that someone is 18 or older while keeping their date of birth private. I also created a companion graphic to illustrate the example.',
    linkLabel: 'Read the LinkedIn post',
    linkUrl: 'https://lnkd.in/p/gxJKPVaf',
    image: privacyGraphic,
    imageAlt: 'An 18+ verification badge beside an ID card with the date of birth hidden.',
  },
  {
    tag: 'Web3 · Privacy',
    title: 'Zero-Knowledge Proofs Explained',
    description:
      'Published a follow-up LinkedIn explainer showing how a zero-knowledge proof could verify that someone meets an 18+ age requirement while keeping their exact date of birth private. The accompanying graphic illustrates the difference between the private credential and the verification result.',
    linkLabel: 'Read the LinkedIn post',
    linkUrl: 'https://lnkd.in/p/gmq8tCKJ',
    image: zkProofGraphic,
    imageAlt:
      'A shield protects an ID card with its birth date hidden, while a separate badge displays a verified 18+ result.',
  },
]

const Contributions = () => {
  return (
    <section id="contributions" className="section section--tint">
      <div className="container">
        <SectionHeader
          eyebrow="Community"
          title="Web3 & community contributions"
          subtitle="Explaining complex ideas in plain language, so more people can understand them."
        />
        <div className="contributions-grid">
          {contributions.map((item) => (
            <article key={item.title} className="feature-card reveal">
              {item.image && (
                <div className="feature-media">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    width={1254}
                    height={1254}
                  />
                </div>
              )}
              <div className="feature-body">
                <span className="feature-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-light"
                >
                  {item.linkLabel} <ArrowUpRightIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contributions
