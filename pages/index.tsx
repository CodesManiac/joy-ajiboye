import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Header from '../components/Header';
import Hero from '../components/Hero';

const Home: NextPage = () => {
  return (
    <div className={`relative h-screen lg:h-[140vh] `}>
      <Head>
        <title>Joy Ajiboye</title>
        <link rel='icon' href='/favicon.ico' />
      </Head>

      <Header />

      <main className='container mx-auto px-12'>
        <Hero />
      </main>
    </div>
  );
};

export default Home;
