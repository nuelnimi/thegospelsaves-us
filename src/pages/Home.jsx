import { FaPlay } from 'react-icons/fa6'
import { ministryName } from '../data/site.js'
import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import RichText from '../components/ui/RichText.jsx'
import ListenCards from '../components/home/ListenCards.jsx'
import SongSections from '../components/home/SongSections.jsx'
import JangoSection from '../components/home/JangoSection.jsx'
import ListenerMarquee from '../components/home/ListenerMarquee.jsx'
import SupportMission from '../components/home/SupportMission.jsx'
import AirplayChart from '../components/home/AirplayChart.jsx'
import LoveGift from '../components/home/LoveGift.jsx'
import Ministers from '../components/home/Ministers.jsx'
import './Home.css'

// Language names stay as they are in every language
const languagePills = ['Yoruba', 'Igbo', 'Hausa', 'English']

export default function Home() {
  const { tr } = useLanguage()
  const text = content.home

  return (
    <>
    <section className="home-hero home-hero--with-art">
      {/* Christmas: angels over the manger, centred under the navigation bar */}
      <img
        className="home-hero__art"
        src="/images/christmas-angels.png"
        alt="Angels over the manger, celebrating the birth of Jesus"
        width="640"
        height="534"
      />
      <ul className="home-hero__pills">
        {languagePills.map((lang) => <li key={lang}>{lang}</li>)}
      </ul>

      <p className="home-hero__eyebrow heavy">{tr(text.eyebrow)}</p>
      <h1 className="home-hero__title heavy">{ministryName}</h1>
      <p className="home-hero__subtitle">{tr(text.subtitle)}</p>
      <p className="home-hero__text"><RichText text={text.intro} /></p>

      {/* Scrolls down to the cards below */}
      <a href="#listen" className="home-hero__button">
        <FaPlay aria-hidden="true" /> {tr(text.listenNow)}
      </a>
    </section>

    <ListenCards />
    <SongSections />
    <JangoSection />
    <ListenerMarquee />
    <SupportMission />
    <AirplayChart />
    <LoveGift />
    <Ministers />
    </>
  )
}
