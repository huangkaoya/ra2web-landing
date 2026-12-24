import Navigation from '../components/Navigation';
import Banner from '../components/Banner';
import About from '../components/About';
import Rera21 from '../components/Rera21';
import Features from '../components/Features';
import Community from '../components/Community';
import Media from '../components/Media';
import Sponsors from '../components/Sponsors';
import Support from '../components/Support';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <div className="design-holder relative block w-full min-h-full">
        <div className="layout-frame m-0 auto w-full block">
          <Navigation />
          <Banner />
          <div className="bgcolor h-[74px] w-full bg-gradient-to-b from-[#06111d] to-[#081522]"></div>
          <div id="container" className="overflow-hidden w-full">
            <About />
            <Rera21 />
            <Features />
            <Community />
            <Media />
            <Sponsors />
            <Support />
            <Footer />
          </div>
        </div>
      </div>
    </main>
  );
}
