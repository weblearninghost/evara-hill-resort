import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Experiences from './components/Experiences';
import Gallery from './components/Gallery';
import WhyChooseEvara from './components/WhyChooseEvara';
import Reviews from './components/Reviews';
import Location from './components/Location';
import BookingCTA from './components/BookingCTA';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Rooms />
        <Experiences />
        <Gallery />
        <WhyChooseEvara />
        <Reviews />
        <Location />
        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
