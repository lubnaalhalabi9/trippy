import type { HeroProps } from "../../interfaces"
import "./Hero.css"

const Hero = ({background , title ,description , btn, className} : HeroProps) => {
  return (
    <div className={`hero ${className ?? ""}`}>
      <img src={background} alt="Hero Section" />
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {btn && <button>{btn}</button>}
    </div>
  )
}

export default Hero
