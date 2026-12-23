import { ArrowUpIcon } from './Icons'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Dilshan Senanayaka. All rights reserved.</p>
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ArrowUpIcon size={16} />
        </button>
      </div>
    </footer>
  )
}

export default Footer
