import React from 'react';

const requestSteps = [
  {
    title: 'Next.js conversational interface',
    detail: 'Natural-language questions, cited sources and analytics views',
  },
  {
    title: 'Authentication and organizational authorization',
    detail: 'Session identity and permitted organization scope',
  },
  {
    title: 'API usage controls',
    detail: 'Rate limiting before retrieval, analytics or generation',
  },
  {
    title: 'Query routing',
    detail: 'Policy retrieval, workforce analytics, or combined intent',
  },
];

const branches = [
  {
    title: 'Policy retrieval',
    detail:
      'Organization-filtered pgvector cosine search with a 0.5 similarity threshold and a 5-chunk result limit.',
  },
  {
    title: 'Workforce analytics',
    detail:
      'Deterministic PostgreSQL RPCs compute headcount and workforce metrics directly from authorized data.',
  },
];

const CaseStudyDiagram = () => {
  return (
    <figure
      aria-labelledby='architecture-diagram-caption'
      className='font-Montserrat text-offWhite'
    >
      <figcaption
        id='architecture-diagram-caption'
        className='font-MarkPro text-lg text-purple-light'
      >
        Deployed MVP architecture and request flow
      </figcaption>

      <div className='mt-6 rounded-2xl border border-secondary bg-secondary/40 p-5 md:p-7'>
        <div className='flex flex-col gap-3 lg:flex-row lg:items-stretch'>
          {requestSteps.map((step, index) => (
            <React.Fragment key={step.title}>
              <div className='flex-1 rounded-xl bg-primary/70 p-4'>
                <p className='text-xs font-semibold tracking-widest text-purple-light'>
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h4 className='font-MarkPro mt-2 text-sm text-white'>
                  {step.title}
                </h4>
                <p className='mt-2 text-xs leading-relaxed text-offWhite/80'>
                  {step.detail}
                </p>
              </div>
              {index < requestSteps.length - 1 && (
                <>
                  <span
                    aria-hidden='true'
                    className='hidden items-center justify-center text-purple-light lg:flex'
                  >
                    →
                  </span>
                  <span
                    aria-hidden='true'
                    className='flex justify-center text-purple-light lg:hidden'
                  >
                    ↓
                  </span>
                </>
              )}
            </React.Fragment>
          ))}
        </div>

        <p aria-hidden='true' className='my-5 text-center text-xl text-purple-light'>
          ↓
        </p>

        <div className='grid gap-4 lg:grid-cols-2'>
          {branches.map((branch) => (
            <div key={branch.title} className='rounded-xl bg-primary/70 p-4'>
              <h4 className='font-MarkPro text-sm text-white'>{branch.title}</h4>
              <p className='mt-2 text-xs leading-relaxed text-offWhite/80'>
                {branch.detail}
              </p>
            </div>
          ))}
        </div>

        <p aria-hidden='true' className='my-5 text-center text-xl text-purple-light'>
          ↓ read from
        </p>

        <div className='rounded-xl border border-purple/60 bg-primary/70 p-4'>
          <h4 className='font-MarkPro text-sm text-white'>
            Shared data source: Supabase PostgreSQL + pgvector
          </h4>
          <p className='mt-2 text-xs leading-relaxed text-offWhite/80'>
            Row-level security restricts retrieval and analytics to the authorized organization. 768-dimensional Google embeddings are generated when documents are indexed; they are separate from the generation-provider fallback mechanism.
          </p>
        </div>

        <p aria-hidden='true' className='my-5 text-center text-xl text-purple-light'>
          ↓ retrieved context and deterministic results
        </p>

        <div className='rounded-xl bg-primary/70 p-4'>
          <h4 className='font-MarkPro text-sm text-white'>
            AI generation with controlled fallback
          </h4>
          <p className='mt-2 text-xs leading-relaxed text-offWhite/80'>
            Gemini is primary within a 30,000 ms deadline and a 12,000 ms primary cap. Groq is an allowlisted fallback with a 15,000 ms budget, used only for eligible transient failures. Secondary responses are structured-output validated; excluded failures return a controlled error.
          </p>
        </div>

        <p aria-hidden='true' className='my-5 text-center text-xl text-purple-light'>
          ↓
        </p>

        <div className='rounded-xl bg-primary/70 p-4'>
          <h4 className='font-MarkPro text-sm text-white'>
            Response presentation and conversation persistence
          </h4>
          <p className='mt-2 text-xs leading-relaxed text-offWhite/80'>
            Final answers, sources and analytics payloads are rendered and persisted to the conversation after validation.
          </p>
        </div>
      </div>

      <div className='mt-6 rounded-xl bg-primary/60 p-5'>
        <h4 className='font-MarkPro text-base text-purple-light'>
          How to read this diagram
        </h4>
        <ol className='mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed'>
          <li>
            A request first passes through the conversational interface, authentication, organization authorization and rate limiting before it is routed.
          </li>
          <li>
            Policy questions use organization-scoped vector retrieval; workforce questions use deterministic database functions; combined questions use both paths.
          </li>
          <li>
            PostgreSQL is the shared data source for retrieval and analytics. It is not a sequential generation stage.
          </li>
          <li>
            Google embeddings belong to document indexing. Provider fallback belongs to generation and is limited to eligible transient failures.
          </li>
          <li>
            The validated final response is presented to the user and saved to their conversation.
          </li>
        </ol>
      </div>
    </figure>
  );
};

export default CaseStudyDiagram;
