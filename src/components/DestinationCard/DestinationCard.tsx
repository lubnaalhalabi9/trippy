import type { DestinationCardProps } from "../../interfaces"
import "./DestinationCard.css"

const DestinationCard = ({ title, description, images, reverse }: DestinationCardProps) => {
  return (
    <div className={`destination-card ${reverse ? "reverse" : ""}`}>
      <div className="destination-card__text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="destination-card__images">
        <div className="Destination-image">
          <img src={images[0]} alt={title} />
        </div>
        <div className="Destination-image">
          <img src={images[1]} alt={title} />
        </div>
      </div>
    </div>
  )
}

export default DestinationCard
