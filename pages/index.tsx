import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Header from '../components/Header';

const Home: NextPage = () => {
  return (
    <div className={`relative h-screen lg:h-[140vh] `}>
      <Head>
        <title>Joy Ajiboye</title>
        <link rel='icon' href='/favicon.ico' />
      </Head>

      <Header />

      <main className='relative pl-4 md:pb-24 lg:space-y-24 lg:pl-16'></main>
    </div>
  );
};

export default Home;
