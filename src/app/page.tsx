import Navigation from '../components/Navigation';
import Banner from '../components/Banner';
import Launchpad from '../components/Launchpad';
import About from '../components/About';
import Rera21 from '../components/Rera21';
import Features from '../components/Features';
import InstallGuide from '../components/InstallGuide';
import Faq from '../components/Faq';
import Community from '../components/Community';
import Media from '../components/Media';
import Sponsors from '../components/Sponsors';
import Support from '../components/Support';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { getI18n } from '@/i18n/get-locale';
import { faqSchema, graphSchema, softwareSchema, websiteSchema } from '@/lib/schema';

export default async function Home() {
  const { locale, m } = await getI18n();
  const schema = graphSchema([
    websiteSchema(locale, m.meta.title, m.meta.description),
    softwareSchema(locale, m.rera21.paragraphs[0]),
    faqSchema(m.faq.items),
  ]);

  return (
    <main>
      <JsonLd data={schema} />
      <div className="relative block min-h-full w-full bg-[#0a1628]">
        <Navigation />
        <Banner />
        <Launchpad />
        <About />
        <Rera21 />
        <Features />
        <InstallGuide />
        <Faq />
        <Community />
        <Media />
        <Sponsors />
        <Support />
        <Footer />
      </div>
    </main>
  );
}
