import DestinationCard from "../components/DestinationCard/DestinationCard"
import Hero from "../components/Hero/Hero"
import SectionHeader from "../components/SectionHeader/SectionHeader"
import TripCard from "../components/TripCard/TripCard"
import type { DestinationCardProps, TripCardProps } from "../interfaces"
import "./Home.css"

import homeImg1 from "../assets/images/Home1.jpg"
import homeImg2 from "../assets/images/Home2.jpg"
import homeImg3 from "../assets/images/Home3.jpg"
import homeImg4 from "../assets/images/Home4.jpg"
import homeImg5 from "../assets/images/Home5.jpg"
import homeBg from "../assets/images/homeBg.jpg"

const destinations: DestinationCardProps[] = [
  {
    title: "Mt. Daguldul, Batangas",
    description:
      "One of the most iconic views in Luzon, Mt. Taal boasts a Volcano inside a lake inside an island. If you fancy a closer look, the hike up to the crater is a mere 45 minutes, and is easy enough for beginners. Guides will assist you most of the way, and you'll see the peculiar environment found on an active volcano, including volcanic rocks and steam vents. The hike can be dusty and hot, so plan for an early morning trip, and then unwind with some bulalo before heading back home!",
    images: [homeImg1, homeImg2],
    reverse: false,
  },
  {
    title: "Taal Volcano, Batangas",
    description:
      "A nice trek in southern Batangas is the coastal mountain of San Juan, Mt. Daguldul. The name 'Daguldul' or 'Daguldul' has been used since olden days. It has an onomatopoeic feeling — that of suspense and grandness. Maybe it describes the grandeur of the range and the abrupt rolling of its slopes. Actually a small mountain range, Mt. Daguldul has several 'gems' to offer. First, there is the unique seascape that greets the hiker on the initial beach trail. Then, there is trail, moderate in difficulty, passing by woodlands and light forests. In some parts, the greenery is total.",
    images: [homeImg3, homeImg4],
    reverse: true,
  },
]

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

const Home = () => {
  return (
    <>
      <Hero
        background={homeBg}
        title="Your Journey Your Story"
        description="Choose Your Favorite Destination"
        btn="Travel Now"
      />
      <SectionHeader
        title="Popular Destinations"
        description="Tours give you the opportunity to see a lot, within a time frame."
      />
      {destinations.map((dest, index) => (
        <DestinationCard key={index} {...dest} />
      ))}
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

export default Home