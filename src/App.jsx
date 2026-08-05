import Marquee from './components/Marquee.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Garden from './components/Garden.jsx';
import MenuSection from './components/MenuSection.jsx';
import Beer from './components/Beer.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

function App() {
  return (
    <>
      <Marquee />
      <Header />
      <main>
        <Hero />
        <About />
        <Garden />
        <MenuSection />
        <Beer />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
