import { motion, useScroll } from 'framer-motion';
import type { NextPage } from 'next';
import Head from 'next/head';
import About from '../components/About';
import Contact from '../components/Contact';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';

const Home: NextPage = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className={`relative h-screen lg:h-[140vh]`}>
      <Head>
        <title>Joy Ajiboye</title>
        <meta
          name='description'
          content="Joy Ajiboye's Portfolio| A curious Software Engineer who enjoys working on frontend development"
        />
        <meta property='og:title' content='Joy Ajiboye' />
        <meta
          property='og:description'
          content="Joy Ajiboye's Portfolio| A curious Software Engineer who enjoys working on frontend development"
        />
        <meta property='og:url' content='https://joy-ajiboye.vercel.app/' />
        <meta property='og:type' content='website' />
        <link rel='icon' href='assets/icons/logo.ico' />
      </Head>
      <motion.div
        className='fixed h-1 bg-purple top-0 right-0 left-0 bottom-0 origin-left z-50'
        style={{ scaleX: scrollYProgress }}
      />
      <Header />

      <main className='container mx-auto px-6 md:px-12'>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
