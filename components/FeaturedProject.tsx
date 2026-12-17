import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const highlights = [
  '100 fictional employees',
  '349 automated checks passed',
  '30/30 deployed database verification checks passed',
];

const technologies = [
  'Next.js',
  'TypeScript',
  'Supabase',
  'PostgreSQL',
  'pgvector',
  'Vercel AI SDK',
  'Gemini',
  'Groq',
];

const FeaturedProject = () => {
  return (
    <section
      id='featured-project'
      aria-labelledby='featured-project-heading'
      className='font-Montserrat text-offWhite mb-16 lg:mb-24'
    >
      <div className='rounded-2xl border border-secondary bg-secondary/40 p-6 md:p-10 lg:p-12'>
        <p className='mb-3 text-sm font-semibold tracking-[0.18em] text-purple-light'>
          FEATURED PROJECT · 2026
        </p>
        <h2
          id='featured-project-heading'
          className='font-MarkPro text-3xl font-semibold text-white md:text-4xl'
        >
          KimabuPilot
        </h2>
        <h3 className='mt-2 font-MarkPro text-xl text-purple-light md:text-2xl'>
          AI-Powered HR Assistant
        </h3>

        <div className='mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start'>
          <div>
            <p className='text-lg leading-relaxed md:text-xl'>
              An intelligent assistant that enables users to interact with workforce data and company policies using natural language.
            </p>
            <p className='mt-4 leading-relaxed text-offWhite/90'>
              Built to combine grounded policy retrieval, deterministic workforce analytics, organizational data isolation and resilient AI generation.
            </p>

            <div className='mt-8 flex flex-col gap-4 sm:flex-row'>
              <Link
                href='/work/kimabupilot'
                className='rounded-lg bg-purple px-6 py-3 text-center font-semibold text-white duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
              >
                Read Case Study
              </Link>
              <a
                href='https://kimabupilot.vercel.app'
                target='_blank'
                rel='noopener noreferrer'
                className='rounded-lg border border-secondary px-6 py-3 text-center font-semibold duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
                aria-label='View the KimabuPilot application (opens in a new tab)'
              >
                View Application
              </a>
            </div>

            <p className='mt-6 text-sm text-offWhite/80'>
              This application is a controlled demonstration and requires authorized access.
            </p>
          </div>

          <div className='space-y-6'>
            <figure className='rounded-xl border border-secondary bg-primary/60 p-3'>
              <Image
                src='/assets/images/kimabupilot-main-chat.webp'
                alt='Screenshot of KimabuPilot showing the main conversational interface with suggested policy and workforce questions.'
                width={1600}
                height={903}
                className='h-auto w-full rounded-lg'
              />
              <figcaption className='mt-3 text-xs text-offWhite/80'>
                KimabuPilot’s main conversational interface.
              </figcaption>
            </figure>

            <div className='rounded-xl bg-primary/60 p-6'>
              <h3 className='font-MarkPro text-lg text-purple-light'>
                Engineering highlights
              </h3>
              <ul className='mt-4 space-y-3'>
                {highlights.map((highlight) => (
                  <li key={highlight} className='flex gap-3 leading-relaxed'>
                    <span aria-hidden='true' className='text-purple-light'>
                      •
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <h3 className='font-MarkPro mt-8 text-lg text-purple-light'>
                Technology stack
              </h3>
              <ul className='mt-4 flex flex-wrap gap-2'>
                {technologies.map((technology) => (
                  <li
                    key={technology}
                    className='rounded-full bg-secondary px-3 py-1 text-sm text-white'
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;
