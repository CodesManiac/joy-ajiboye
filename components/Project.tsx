import React, { useState } from 'react';
import { ProjectType } from '../types';

const Project = ({
  project,
  isImageOnLeft,
}: {
  project: ProjectType;
  isImageOnLeft: boolean;
}) => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div>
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
        <div
          className={`w-full lg:w-1/2 h-72 lg:h-auto rounded-lg overflow-hidden z-10 min-w-0 ${
            isHovering ? 'cursor-pointer opacity-50 hover:opacity-100 ' : ''
          }`}
          onClick={() => window.open(project.url, '_blank')}
        >
          <img
            className=' object-cover w-full h-full '
            src={project.image}
            alt={project.title}
          />
        </div>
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
          <a
            href={project.url}
            target='_blank'
            rel='noopener noreferrer'
            className=' py-2 px-4 border border-secondary rounded-lg font-semibold hover:-translate-y-1 hover:scale-110 hover:bg-purple hover:text-white duration-300'
          >
            View project
          </a>
        </div>
      </div>
    </div>
  );
};

export default Project;
