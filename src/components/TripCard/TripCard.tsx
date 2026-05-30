import type { TripCardProps } from "../../interfaces"
import "./TripCard.css"

const TripCard = ({ image, title, description }: TripCardProps) => {
  return (
    <div className="trip-card">
        <div className="trip-image">
            <img src={image} alt={title} />
        </div>
      <div className="trip-card__body">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default TripCard
