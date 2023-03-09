import React, { useState } from 'react';
import { projectsData } from '../data/Data';
import Project from './Project';

const Projects = () => {
  return (
    <section
      id='work'
      className='font-Montserrat text-offWhite flex flex-col items-center justify-center min-h-screen bg-white"'
    >
      <h1 className='font-semibold font-MarkPro text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20'>
        Some of my works
      </h1>
      <div className=' min-h-screen'>
        {projectsData.map((project, index) => (
          <Project
            key={project.id}
            project={project}
            isImageOnLeft={index % 2 === 0}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
