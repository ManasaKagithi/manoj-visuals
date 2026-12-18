import Layout from '../components/layout/Layout';
import Hero from '../components/home/Hero';
import OurWork from '../components/home/OurWork';
import AboutPreview from '../components/home/AboutPreview';

import FeaturedProjects from '../components/home/FeaturedProjects';
import ServicesPreview from '../components/home/ServicesPreview';
import FinalCTA from '../components/home/FinalCTA';

const Home = () => (
  <Layout>
    <Hero />
    <OurWork />
    <AboutPreview />
    <FeaturedProjects />
    <ServicesPreview />
    <FinalCTA />
  </Layout>
);

export default Home;