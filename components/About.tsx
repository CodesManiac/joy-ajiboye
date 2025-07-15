import React from "react";
import { frontendTechnologies, otherTechnologies } from "../data/Data";
import { motion } from "framer-motion";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };
  
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="about"
      className="font-Montserrat min-h-screen text-offWhite mb-40 lg:mb-60"
    >
      <motion.h1 
        variants={itemVariants}
        className="font-semibold text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20"
      >
        About me
      </motion.h1>
      <div className="flex flex-col-reverse lg:flex-row justify-between py-10">
        <motion.div 
          variants={containerVariants}
          className="w-full">
          <motion.p 
            variants={itemVariants}
            className="mb-6"
          >
            I'm a dedicated Software Engineer with over
            <span className="text-purple font-MarkPro"> 5 years</span> of
            experience, specializing in frontend development to create
            impactful, user-focused applications. My expertise lies in building
            scalable, high-performance web applications using modern
            technologies like React, Next.js, and TypeScript.
          </motion.p>

          <motion.p 
            variants={itemVariants}
            className="mb-6"
          >
            Currently, I'm a Frontend Engineer with Torilo, where I
            contribute to delivering innovative business solutions. I've helped improve 
            efficiency by 30% and enhanced user satisfaction by 25% through thoughtful 
            application development and user experience optimization.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="mb-8"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-purple font-MarkPro text-xl mb-4"
            >Community Leadership & Speaking</motion.h3>
            <p className="mb-4">
              As a seasoned speaker, I've organized tech events, moderated panels,
              and shared insights at virtual and physical events, including my
              first in-person talk in November 2024. I'm passionate about knowledge
              sharing and helping others grow in their tech careers.
            </p>
            <p className="mb-4">
              I'm the Founder of <span className="text-purple font-MarkPro">CodesCraft Community</span>, 
              where I guide aspiring developers through skill-building and career growth. 
              Additionally, I host the 
              <a
                href="https://open.spotify.com/show/6XQeCiFQjc6T2LT7nf1oW4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple font-MarkPro underline hover:no-underline"
              > DevInsights Podcast</a>, 
              where I share practical advice, strategies, and insights to help
              developers thrive in tech.
            </p>
          </motion.div>

          <p className="mb-6">
            My mission is to craft solutions that enhance user experiences, 
            drive business value, and inspire others to succeed. I believe in 
            the power of community, continuous learning, and sharing knowledge 
            to elevate the entire tech ecosystem.
          </p>
          
          <p className="mb-6">
            If you have a role that aligns with my experience or are interested
            in collaboration,
            <a
              href="mailto:joyajiboye2022@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple font-MarkPro underline hover:no-underline"
            > let's connect!</a>
          </p>
          <hr className="border-2 border-secondary duration-500 w-4/5 mb-6" />

          <h3 className="text-purple font-MarkPro text-xl mb-4">Frontend Technologies</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 list-disc marker:text-secondary p-8">
            {frontendTechnologies.map((tech) => (
              <li key={tech} className="font-MarkPro mb-2 ">
                {tech}
              </li>
            ))}
          </ul>
          <hr className="border-2 border-secondary duration-500 w-4/5 mb-6" />

          <h3 className="text-purple font-MarkPro text-xl mb-4">Other Technologies & Tools</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 list-disc marker:text-secondary p-8">
            {otherTechnologies.map((tech) => (
              <li key={tech} className="font-MarkPro mb-2">
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>
       
      </div>
    </motion.section>
  );
};

export default About;
