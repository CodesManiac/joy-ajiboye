import React from 'react';
import Image from 'next/image';
import { ProjectType } from '../types';
import { motion } from 'framer-motion';

const Project = ({
  project,
  isImageOnLeft,
}: {
  project: ProjectType;
  isImageOnLeft: boolean;
}) => {
  const projectVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.2 }}
      variants={projectVariants}
    >
      <div
        className={`project-card flex w-full flex-col items-center justify-center px-4 py-8 lg:px-16 ${
          isImageOnLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'
        }`}
      >
        <a
          href={project.primaryLink.url}
          target='_blank'
          rel='noopener noreferrer'
          className='relative z-20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
        >
          <h3 className='mb-4 text-2xl font-bold text-purple-light lg:hidden'>
            {project.title}
          </h3>
        </a>
        <a
          href={project.primaryLink.url}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={`${project.primaryLink.label} for ${project.title} (opens in a new tab)`}
          className='project-image relative z-10 block w-full min-w-0 overflow-hidden rounded-lg lg:w-1/2'
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={project.width}
            height={project.height}
            sizes='(max-width: 1024px) 100vw, 50vw'
            className='h-auto w-full object-cover'
          />
        </a>
        <div className='w-full lg:w-1/2 lg:p-8'>
          <p className='mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-light/90'>
            {project.category} Project{project.meta ? ` · ${project.meta}` : ''}
          </p>
          <a
            href={project.primaryLink.url}
            target='_blank'
            rel='noopener noreferrer'
            className='relative z-20 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
          >
            <h3 className='hidden text-2xl font-bold text-purple-light lg:block'>
              {project.title}
            </h3>
          </a>
          <div
            className={`relative z-10 -mt-20 rounded-lg bg-secondary p-8 lg:mt-2 ${
              isImageOnLeft ? 'lg:-mr-20' : 'lg:-ml-20'
            }`}
          >
            <p className='text-lg'>{project.description}</p>
            {project.details && project.details.length > 0 && (
              <div className='mt-4'>
                <p className='text-sm font-semibold text-offWhite'>Key contributions:</p>
                <ul className='mt-2 list-disc space-y-1 pl-5 text-sm text-offWhite/95'>
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            )}
            {project.note && (
              <p className='mt-4 text-sm text-offWhite/80'>{project.note}</p>
            )}
          </div>
          <div className='my-8'>
            <p className='text-sm font-medium text-offWhite'>Stack:</p>
            <ul className='mt-1 flex flex-wrap'>
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className='mb-2 mr-2 rounded-full bg-secondary px-2 py-1 text-sm text-white'
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div className='relative z-20 flex flex-wrap gap-3'>
            <motion.a
              href={project.primaryLink.url}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-block rounded-lg border border-secondary px-4 py-2 font-semibold duration-300 hover:bg-purple hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
              whileHover={{ scale: 1.05, y: -3 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {project.primaryLink.label}
              <span className='sr-only'> for {project.title} (opens in a new tab)</span>
            </motion.a>
            {project.secondaryLink && (
              <motion.a
                href={project.secondaryLink.url}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-block rounded-lg border border-secondary/60 px-4 py-2 font-semibold text-offWhite duration-300 hover:bg-secondary hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-light focus:ring-offset-2 focus:ring-offset-primary'
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {project.secondaryLink.label}
                <span className='sr-only'> for {project.title} (opens in a new tab)</span>
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Project;
