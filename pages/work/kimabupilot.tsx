import React from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import CaseStudyDiagram from '../../components/CaseStudyDiagram';
import Footer from '../../components/Footer';

const technologies = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'shadcn/ui',
  'Supabase',
  'PostgreSQL',
  'pgvector',
  'Vercel AI SDK',
  'Google Gemini',
  'Groq',
  'Vercel',
];

const features = [
  {
    title: 'Conversational interface',
    detail: 'Ask questions about workforce information and company policies using natural language.',
  },
  {
    title: 'Policy retrieval',
    detail: 'Retrieve relevant policy information and generate answers with source references.',
  },
  {
    title: 'Workforce analytics',
    detail: 'Access employee, attendance, leave and departmental statistics.',
  },
  {
    title: 'Combined queries',
    detail: 'Retrieve policy information and workforce statistics within a single response.',
  },
  {
    title: 'Conversation history',
    detail: 'Access previous conversations, including responses, sources and analytics.',
  },
  {
    title: 'Authenticated access',
    detail: 'Access organizational information within established data boundaries.',
  },
];

const challenges = [
  {
    title: 'Grounding AI responses in company policies',
    paragraphs: [
      'General-purpose language models cannot reliably answer questions about organization-specific policies without access to those policies.',
      'I implemented retrieval-augmented generation (RAG) using 768-dimensional vector embeddings and pgvector. The application uses organization-scoped cosine similarity search with a similarity threshold of 0.5, retrieving up to five relevant policy chunks.',
      'These sections are supplied to the language model, allowing generated answers to include references to their supporting sources.',
    ],
    image: {
      src: '/assets/images/kimabupilot-policy-sources.webp',
      alt: 'Screenshot of a KimabuPilot policy answer showing annual leave entitlement details, source references and a grounded-in-documents notice.',
      caption: 'Policy response with supporting source references.',
    },
  },
  {
    title: 'Improving the reliability of workforce analytics',
    paragraphs: [
      'Workforce statistics require accurate calculations rather than AI-generated estimates.',
      'I separated analytical queries from document retrieval, allowing application logic and database functions to calculate workforce metrics from structured records before the language model generates a conversational explanation.',
      'This approach reduces reliance on the language model for numerical calculations and supports questions that combine workforce statistics with policy information.',
    ],
    image: {
      src: '/assets/images/kimabupilot-workforce-analytics.webp',
      alt: 'Screenshot of a KimabuPilot workforce analytics answer showing headcount, attendance and absence figures with explanatory text.',
      caption: 'Workforce analytics response with deterministic metrics.',
    },
  },
  {
    title: 'Protecting organizational information',
    paragraphs: [
      'I implemented authentication, PostgreSQL row-level security, server-side organizational authorization and API rate limiting.',
      'Organizational context is established on the server rather than trusting organization identifiers supplied by the client. Access to the secondary AI provider is also restricted through server-side organizational configuration.',
      'The deployed application uses fictional HR data and restricted demo access to demonstrate these security principles without exposing real employee information',
    ],
    image: undefined,
  },
  {
    title: 'Handling AI provider failures',
    paragraphs: [
      'During development, I encountered intermittent AI provider failures and generation timeouts.',
      'I implemented a controlled provider fallback strategy with bounded generation deadlines, error classification and structured output validation for the secondary provider.',
      'Eligible failures, such as transient upstream service errors and generation timeouts, can trigger a secondary provider attempt without repeating the entire data retrieval process. Authentication, configuration and application quota failures do not trigger fallback.',
      'The fallback strategy operates within a 30-second generation budget, with a 12-second primary attempt budget and a secondary attempt capped at 15 seconds, subject to the remaining deadline and response-processing reserve.',
      'If neither provider can successfully generate a response, the application returns an error.',
      'The solution was developed within free-tier AI service constraints, balancing reliability, resource consumption and application responsiveness.',
    ],
    image: undefined,
  },
];

const KimabuPilotCaseStudy: NextPage = () => {
  return (
    <div className='font-Montserrat text-offWhite'>
      <Head>
        <title>KimabuPilot — AI-Powered HR Assistant | Joy Ajiboye</title>
        <meta
          name='description'
          content='KimabuPilot is a deployed AI-powered HR assistant case study covering grounded policy retrieval, deterministic workforce analytics, organizational data isolation and resilient generation.'
        />
        <meta
          property='og:title'
          content='KimabuPilot — AI-Powered HR Assistant | Joy Ajiboye'
        />
        <meta
          property='og:description'
          content='A case study on KimabuPilot: natural-language policy retrieval, deterministic workforce analytics and resilient AI generation.'
        />
        <meta
          property='og:url'
          content='https://joyajiboye.com/work/kimabupilot'
        />
        <link
          rel='canonical'
          href='https://joyajiboye.com/work/kimabupilot'
        />
        <link rel='icon' href='/assets/icons/logo.ico' />
      </Head>

      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-purple-light focus:px-4 focus:py-2 focus:font-semibold focus:text-primary'
      >
        Skip to content
      </a>

      <header className='border-b border-secondary/70 bg-primary'>
        <div className='container mx-auto flex items-center justify-between px-6 py-5 md:px-12'>
          <Link
            href='/'
            className='flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
            aria-label='Joy Ajiboye — back to portfolio home'
          >
            <Image
              src='/assets/icons/logo.png'
              alt='Joy Ajiboye logo'
              width={36}
              height={36}
            />
            <span className='font-MarkPro text-white'>Joy Ajiboye</span>
          </Link>
          <Link
            href='/'
            className='rounded-lg border border-secondary px-4 py-2 text-sm font-semibold duration-300 hover:bg-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
          >
            ← Back to portfolio
          </Link>
        </div>
      </header>

      <main id='main-content' className='container mx-auto px-6 pt-24 md:px-12 md:pt-28'>
        <section aria-labelledby='case-study-title' className='mb-10'>
          <p className='text-sm font-semibold tracking-[0.18em] text-purple-light'>
            FEATURED PROJECT · 2026
          </p>
          <h1
            id='case-study-title'
            className='font-MarkPro mt-3 text-4xl font-semibold text-white md:text-5xl'
          >
            KimabuPilot
          </h1>
          <p className='font-MarkPro mt-2 text-2xl text-purple-light'>
            AI-Powered HR Assistant
          </p>
          <ul className='mt-6 flex flex-wrap gap-2' aria-label='Project details'>
            {['Personal Project', '2026', 'Deployed MVP'].map((detail) => (
              <li
                key={detail}
                className='rounded-full bg-secondary px-3 py-1 text-sm text-white'
              >
                {detail}
              </li>
            ))}
          </ul>
          <div className='mt-8 flex flex-col gap-4 sm:flex-row'>
            <a
              href='https://kimabupilot.vercel.app'
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-lg bg-purple px-6 py-3 text-center font-semibold text-white duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
              aria-label='View the KimabuPilot application (opens in a new tab)'
            >
              View Application
            </a>
            <Link
              href='/'
              className='rounded-lg border border-secondary px-6 py-3 text-center font-semibold duration-300 hover:bg-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
            >
              Back to portfolio
            </Link>
          </div>
        </section>

        <figure className='mb-16'>
          <div className='rounded-2xl border border-secondary bg-secondary/40 p-3 md:p-4'>
            <Image
              src='/assets/images/kimabupilot-main-chat.webp'
              alt='Screenshot of KimabuPilot showing the main conversational interface with suggested policy and workforce questions.'
              width={1600}
              height={903}
              className='h-auto w-full rounded-lg'
            />
          </div>
          <figcaption className='mt-3 text-sm text-offWhite/80'>
            KimabuPilot’s main conversational interface.
          </figcaption>
        </figure>

        <div className='space-y-16 pb-20'>
          <section aria-labelledby='overview-heading'>
            <h2
              id='overview-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              Overview
            </h2>
            <p className='mt-4 max-w-3xl text-lg leading-relaxed md:text-xl'>
              KimabuPilot is an AI-powered HR assistant that enables users to interact with workforce data and company policies through natural language.
            </p>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              Drawing on my experience building workforce management applications, I wanted to explore how AI could simplify access to organizational information without requiring users to navigate multiple dashboards, reports and policy documents.
            </p>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              The name Kimabu comes from the Arogbo dialect of the Ijaw language, where it means “people.”
            </p>
          </section>

          <section aria-labelledby='role-heading'>
            <h2
              id='role-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              My Role
            </h2>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              I developed KimabuPilot from concept to deployment, taking ownership of the application architecture, user experience, frontend and backend implementation, database design, AI integration, security controls and testing.
            </p>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              Throughout development, I used AI-assisted engineering tools to support implementation, debugging, testing and technical investigation while directing architectural decisions, reviewing implementations and validating application behavior.
            </p>
          </section>

          <section aria-labelledby='features-heading'>
            <h2
              id='features-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              Key Features
            </h2>
            <ul className='mt-6 grid gap-4 md:grid-cols-2'>
              {features.map((feature) => (
                <li
                  key={feature.title}
                  className='rounded-xl border border-secondary bg-secondary/40 p-5'
                >
                  <h3 className='font-MarkPro text-lg text-purple-light'>
                    {feature.title}
                  </h3>
                  <p className='mt-2 text-sm leading-relaxed text-offWhite/90'>
                    {feature.detail}
                  </p>
                </li>
              ))}
            </ul>

            <figure className='mt-8'>
              <div className='rounded-2xl border border-secondary bg-secondary/40 p-3 md:p-4'>
                <Image
                  src='/assets/images/kimabupilot-combined-query.webp'
                  alt='Screenshot of a KimabuPilot combined response showing annual leave policy details with source references and a total headcount figure.'
                  width={1600}
                  height={903}
                  className='h-auto w-full rounded-lg'
                />
              </div>
              <figcaption className='mt-3 text-sm text-offWhite/80'>
                Combined policy and workforce analytics response.
              </figcaption>
            </figure>
          </section>

          <section aria-labelledby='architecture-heading'>
            <h2
              id='architecture-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              Technical Architecture
            </h2>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              KimabuPilot combines a Next.js application with Supabase, PostgreSQL and AI services integrated through the Vercel AI SDK.
            </p>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              Incoming requests pass through authentication, organizational authorization and usage controls before being routed to policy retrieval, workforce analytics or a combination of both.
            </p>
            <p className='mt-4 max-w-3xl leading-relaxed text-offWhite/90'>
              The application retrieves relevant information and computes workforce metrics before supplying the resulting context to the AI generation layer. This separation allows data retrieval, calculations and response generation to be maintained and tested independently.
            </p>
            <div className='mt-8'>
              <CaseStudyDiagram />
            </div>
          </section>

          <section aria-labelledby='challenges-heading'>
            <h2
              id='challenges-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              Engineering Challenges &amp; Solutions
            </h2>
            <div className='mt-6 space-y-10'>
              {challenges.map((challenge) => (
                <div key={challenge.title} className='max-w-3xl'>
                  <h3 className='font-MarkPro text-lg text-purple-light'>
                    {challenge.title}
                  </h3>
                  {challenge.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className='mt-2 leading-relaxed text-offWhite/90'
                    >
                      {paragraph}
                    </p>
                  ))}
                  {challenge.image && (
                    <figure className='mt-6'>
                      <div className='rounded-2xl border border-secondary bg-secondary/40 p-3 md:p-4'>
                        <Image
                          src={challenge.image.src}
                          alt={challenge.image.alt}
                          width={1600}
                          height={903}
                          className='h-auto w-full rounded-lg'
                        />
                      </div>
                      <figcaption className='mt-3 text-sm text-offWhite/80'>
                        {challenge.image.caption}
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby='results-heading'>
            <h2
              id='results-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              Results
            </h2>

            <div className='mt-6 grid gap-6 md:grid-cols-3'>
              <div className='rounded-xl border border-secondary bg-secondary/40 p-5'>
                <h3 className='font-MarkPro text-lg text-purple-light'>
                  Application Scale
                </h3>
                <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed'>
                  <li>100 fictional employee records across 8 departments.</li>
                  <li>
                    6 fictional company policy documents indexed into 32 searchable chunks.
                  </li>
                </ul>
              </div>

              <div className='rounded-xl border border-secondary bg-secondary/40 p-5'>
                <h3 className='font-MarkPro text-lg text-purple-light'>
                  Engineering Validation
                </h3>
                <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed'>
                  <li>349 automated checks passed.</li>
                  <li>30/30 deployed database verification checks passed.</li>
                </ul>
                <p className='mt-3 text-xs text-offWhite/70'>
                  Validation results recorded during the November 2026 MVP release verification.
                </p>
              </div>

              <div className='rounded-xl border border-secondary bg-secondary/40 p-5'>
                <h3 className='font-MarkPro text-lg text-purple-light'>
                  Deployment Verification
                </h3>
                <ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed'>
                  <li>Successfully deployed a functional MVP.</li>
                  <li>
                    Verified policy retrieval, workforce analytics and combined queries in the deployed environment.
                  </li>
                  <li>
                    Observed one successful recovery from an upstream AI provider failure through the secondary provider.
                  </li>
                </ul>
              </div>
            </div>

            <p className='mt-6 max-w-3xl leading-relaxed text-offWhite/90'>
              Building KimabuPilot strengthened my experience in AI application engineering, software architecture, database security and designing for reliability beyond the happy path.
            </p>
          </section>

          <section aria-labelledby='stack-heading'>
            <h2
              id='stack-heading'
              className='font-MarkPro text-2xl text-white md:text-3xl'
            >
              Technology Stack
            </h2>
            <ul className='mt-6 flex flex-wrap gap-3'>
              {technologies.map((technology) => (
                <li
                  key={technology}
                  className='rounded-full bg-secondary px-4 py-2 text-sm text-white'
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default KimabuPilotCaseStudy;
