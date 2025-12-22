import { ThemeProvider } from './hooks/useTheme.jsx'
import Layout from './components/layout/Layout'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import ProjectsSection from './components/sections/ProjectsSection'
import YouTubeSection from './components/sections/YouTubeSection'
import ContactSection from './components/sections/ContactSection'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        {/* <YouTubeSection /> */}
        <ContactSection />
      </Layout>
    </ThemeProvider>
  )
}

export default App

