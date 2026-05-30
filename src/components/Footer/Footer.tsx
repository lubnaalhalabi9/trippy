import type { FooterProps } from "../../interfaces"
import "./Footer.css"

const Footer = ({ logo, tagline, socials, columns }: FooterProps) => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <h2>{logo}</h2>
          <p>{tagline}</p>
        </div>
        <div className="footer__socials">
          {socials.map((social, index) => (
            <a key={index} href={social.path}>{social.icon}</a>
          ))}
        </div>
      </div>

      <div className="footer__links">
        {columns.map((col, index) => (
          <div key={index} className="footer__col">
            <h4>{col.title}</h4>
            {col.links.map((link, i) => (
              <a key={i} href={link.path}>{link.label}</a>
            ))}
          </div>
        ))}
      </div>
    </footer>
  )
}

export default Footer
