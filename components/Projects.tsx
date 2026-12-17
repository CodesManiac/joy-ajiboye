import React from 'react';
import { projectsData } from '../data/Data';
import Project from './Project';
import { motion } from 'framer-motion';

const Projects = () => {
  const professionalProjects = projectsData.filter(
    (project) => project.category === 'Professional'
  );
  const personalProjects = projectsData.filter(
    (project) => project.category === 'Personal'
  );

  const renderProjectGroup = (
    title: string,
    projects: typeof projectsData,
    startIndex: number
  ) => (
    <div className='w-full'>
      <div className='px-4 lg:px-16'>
        <h3 className='mt-6 mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-purple-light/90 md:mt-10'>
          {title}
        </h3>
      </div>
      {projects.map((project, index) => (
        <Project
          key={project.id}
          project={project}
          isImageOnLeft={(startIndex + index) % 2 === 0}
        />
      ))}
    </div>
  );

  return (
    <section
      id='work'
      className='font-Montserrat text-offWhite flex flex-col items-center justify-center mb-16 lg:mb-24'
    >
      <h2 className='font-MarkPro text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
        Some of my works
      </h2>
      <motion.div
        className='w-full'
        initial={{ x: -100, y: 100, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        {renderProjectGroup('Professional projects', professionalProjects, 0)}
        {renderProjectGroup('Personal projects', personalProjects, professionalProjects.length)}
      </motion.div>
    </section>
  );
};

export default Projects;
