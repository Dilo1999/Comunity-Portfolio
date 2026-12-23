interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

const SectionHeader = ({ eyebrow, title, subtitle, align = 'left' }: SectionHeaderProps) => (
  <header className={`section-header reveal ${align === 'center' ? 'is-center' : ''}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </header>
)

export default SectionHeader
