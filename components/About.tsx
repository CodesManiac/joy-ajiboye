import React from "react";
import { skillCategories } from "../data/Data";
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
      className="font-Montserrat text-offWhite mb-16 lg:mb-24"
    >
      <motion.h2
        variants={itemVariants}
        className="font-semibold text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20"
      >
        About me
      </motion.h2>
      <div className="py-10">
        <motion.div variants={containerVariants} className="w-full">
          <motion.p variants={itemVariants} className="mb-6">
            I&apos;m a Software Engineer with over 6 years of professional experience building scalable, accessible and user-focused applications. I specialize in frontend engineering, working primarily with React, Next.js and TypeScript to translate complex business requirements into intuitive digital experiences.
          </motion.p>

          <motion.p variants={itemVariants} className="mb-6">
            Throughout my career, I&apos;ve worked across enterprise SaaS, workforce management, e-commerce, healthcare and AI-powered applications. My technical interests extend beyond frontend development into software architecture, backend development and AI application engineering. Most recently, I built KimabuPilot, an AI-powered HR assistant that combines natural language interaction, workforce analytics and company policy retrieval.
          </motion.p>

          <motion.p variants={itemVariants} className="mb-8">
            Beyond engineering, I&apos;m passionate about community building, mentorship and knowledge sharing. As the founder of CodesCraft Community, a mentor and a speaker, I enjoy creating opportunities for developers to learn, connect and grow. I&apos;ve also shared my knowledge and experiences through the DevInsights Podcast.
          </motion.p>

          <motion.div
            variants={containerVariants}
            className="flex flex-wrap justify-center gap-5"
          >
            {skillCategories.map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                className="w-full rounded-xl bg-secondary/40 p-6 sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
              >
                <motion.h3
                  variants={itemVariants}
                  className="font-MarkPro text-xl text-purple-light mb-4"
                >
                  {category.title}
                </motion.h3>
                <ul className="list-disc space-y-2 pl-6 marker:text-purple-light">
                  {category.skills.map((skill) => (
                    <li key={skill} className="font-MarkPro text-sm md:text-base">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
