import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Stats from './components/Stats.jsx';
import Programs from './components/Programs.jsx';
import Classes from './components/Classes.jsx';
import Coaches from './components/Coaches.jsx';
import Plans from './components/Plans.jsx';
import Stories from './components/Stories.jsx';
import Join from './components/Join.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Programs />
        <Classes />
        <Coaches />
        <Plans />
        <Stories />
        <Join />
      </main>
      <Footer />
    </>
  );
}
