import type { InfoSectionProps } from "../../interfaces"
import "./InfoSection.css"

const InfoSection = ({ items }: InfoSectionProps) => {
  return (
    <div className="info-section">
      {items.map((item, index) => (
        <div key={index} className="info-section__item">
          <h2>{item.title}</h2>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  )
}

export default InfoSection
