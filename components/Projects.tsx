import React, { useState } from 'react';
import { projectsData } from '../data/Data';
import Project from './Project';
import { motion } from 'framer-motion';

const Projects = () => {
  return (
    <section
      id='work'
      className='font-Montserrat text-offWhite flex flex-col items-center justify-center min-h-screen mb-40 lg:mb-60'
    >
      <h1 className='font-semibold font-MarkPro text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
        Some of my works
      </h1>
      <div className=' min-h-screen'>
        <motion.div
          initial={{ x: -100, y: 100, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {' '}
          {projectsData.map((project, index) => (
            <Project
              key={project.id}
              project={project}
              isImageOnLeft={index % 2 === 0}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
