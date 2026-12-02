import type { NextPage } from 'next';
import { SEO } from '../components';
import {
  About,
  Experience,
  Hero,
  Skills,
  Contact,
  Projects,
  Layout,
  Now,
  Explore,
  Principles,
} from '../containers';
import { seoData } from '../utils/portfolio';

const Home: NextPage = () => {
  return (
    <>
      <SEO {...seoData} />
      <Layout>
        <Hero />
        <Explore />
        <Now />
        <Projects />
        <Experience />
        <Principles />
        <About />
        <Skills />
        <Contact /> 
      </Layout>
    </>
  );
};

export default Home;
