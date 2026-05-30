import Hero from "../components/Hero/Hero"
import SectionHeader from "../components/SectionHeader/SectionHeader"
import TripCard from "../components/TripCard/TripCard"
import type { TripCardProps } from "../interfaces"

import homeImg1 from "../assets/images/Home1.jpg"
import homeImg2 from "../assets/images/Home2.jpg"
import homeImg5 from "../assets/images/Home5.jpg"
import servicesBg from "../assets/images/servicesBg.jpg"

const trips: TripCardProps[] = [
  {
    image: homeImg1,
    title: "Trip in Indonesia",
    description:
      "Indonesia, officially the Republic of Indonesia, is a country in Southeast Asia and Oceania between the Indian and Pacific oceans. It consists of over 17,000 islands, including Sumatra, Java, Sulawesi, and parts of Borneo and New Guinea.",
  },
  {
    image: homeImg2,
    title: "Trip in Malaysia",
    description:
      "Malaysia, is a country in Southeast Asia. The federal constitutional monarchy consists of thirteen states and three federal territories, separated by the South China Sea into two regions, Peninsular Malaysia and Borneo's East Malaysia.",
  },
  {
    image: homeImg5,
    title: "Trip in France",
    description:
      "France, officially the French Republic is a transcontinental country predominantly located in Western Europe and spanning overseas regions and territories in the Americas and the Atlantic, Pacific and Indian Oceans.",
  },
]

const Services = () => {
  return (
    <>
      <Hero
        background={servicesBg}
        title="Services"
        className="hero-small"
      />
      <SectionHeader
        title="Recent Trips"
        description="You can discover unique destinations using Google Maps."
      />
      <div className="trips-grid">
        {trips.map((trip, index) => (
          <TripCard key={index} {...trip} />
        ))}
      </div>
    </>
  )
}

export default Services