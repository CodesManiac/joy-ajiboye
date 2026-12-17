import { motion, useReducedMotion, useScroll } from 'framer-motion';
import type { NextPage } from 'next';
import Head from 'next/head';
import About from '../components/About';
import Contact from '../components/Contact';
import Experience from '../components/Experience';
import FeaturedProject from '../components/FeaturedProject';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';

const Home: NextPage = () => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className='relative'>
      <Head>
        <title>Joy Ajiboye — Software Engineer</title>
        <meta
          name='description'
          content='Joy Ajiboye is a Software Engineer with over 6 years of professional experience specializing in frontend engineering and building scalable, accessible applications across enterprise SaaS, e-commerce and AI-powered products.'
        />
        <meta property='og:title' content='Joy Ajiboye — Software Engineer' />
        <meta
          property='og:description'
          content='Joy Ajiboye is a Software Engineer with over 6 years of professional experience specializing in frontend engineering and building scalable, accessible applications across enterprise SaaS, e-commerce and AI-powered products.'
        />
        <meta property='og:url' content='https://joyajiboye.com/' />
        <meta property='og:type' content='website' />
        <link rel='canonical' href='https://joyajiboye.com/' />
        <link rel='icon' href='/assets/icons/logo.ico' />
      </Head>
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-purple-light focus:px-4 focus:py-2 focus:font-semibold focus:text-primary'
      >
        Skip to content
      </a>
      {!shouldReduceMotion && (
        <motion.div
          className='fixed left-0 right-0 top-0 bottom-0 z-50 h-1 origin-left bg-purple-light'
          style={{ scaleX: scrollYProgress }}
        />
      )}
      <Header />

      <main id='main-content' className='container mx-auto px-6 pt-20 md:px-12 lg:pt-24'>
        <Hero />
        <About />
        <Experience />
        <FeaturedProject />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
