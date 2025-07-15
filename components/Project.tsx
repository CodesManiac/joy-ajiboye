import React, { useState } from 'react';
import { ProjectType } from '../types';
import { motion } from 'framer-motion';

const Project = ({
  project,
  isImageOnLeft,
}: {
  project: ProjectType;
  isImageOnLeft: boolean;
}) => {
  const [isHovering, setIsHovering] = useState(false);
  
  const projectVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={projectVariants}
    >
      <div
        className={`flex flex-col justify-center items-center w-full py-8 px-4 lg:px-16 ${
          isImageOnLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'
        }`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <a href={project.url}>
          <h2 className='text-2xl font-bold mb-4 lg:hidden text-purple'>
            {project.title}
          </h2>
        </a>
        <motion.div
          className={`w-full lg:w-1/2 h-72 lg:h-auto rounded-lg overflow-hidden z-10 min-w-0 ${
            isHovering ? 'cursor-pointer opacity-50 hover:opacity-100 ' : ''
          }`}
          onClick={() => window.open(project.url, '_blank')}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img
            className=' object-cover w-full h-full '
            src={project.image}
            alt={project.title}
          />
        </motion.div>
        <div className={`w-full lg:w-1/2 lg:p-8 z-30 `}>
          <a href={project.url}>
            <h2 className='text-2xl font-bold hidden lg:block text-purple'>
              {project.title}
            </h2>
          </a>
          <p
            className={`lg:mt-2 text-lg rounded-lg bg-secondary p-8 z-30 -mt-20 ${
              isImageOnLeft ? 'lg:-mr-20' : 'lg:-ml-20'
            }`}
          >
            {project.description}
          </p>
          <div className='my-8'>
            <p className='text-offWhite text-sm font-medium'>Stack:</p>
            <ul className='mt-1 flex flex-wrap'>
              {project.stack.map((tech: any) => (
                <li
                  key={tech}
                  className='mr-2 mb-2 px-2 py-1 rounded-full bg-secondary text-white text-sm'
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <motion.a
            href={project.url}
            target='_blank'
            rel='noopener noreferrer'
            className='py-2 px-4 border border-secondary rounded-lg font-semibold hover:bg-purple hover:text-white duration-300 inline-block focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-background'
            whileHover={{ scale: 1.1, y: -5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            View project
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default Project;
