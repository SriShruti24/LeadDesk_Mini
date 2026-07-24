import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Results from '../components/Results'
import LeadFormSection from '../components/LeadFormSection'
import Footer from '../components/Footer'

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Results />
        <LeadFormSection />
      </main>
      <Footer />
    </div>
  )
}

export default Landing
