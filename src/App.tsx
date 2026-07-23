import Header from './components/layout/Header'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'
import HeroSection from './components/sections/HeroSection'
import WorksSection from './components/sections/WorksSection'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/sections.css'
import './styles/responsive.css'

export default function App() { return <><Header/><main><HeroSection/><AboutSection/><WorksSection/><ContactSection/></main></> }
