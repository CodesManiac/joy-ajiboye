import React from "react";
import { frontendTechnologies, otherTechnologies } from "../data/Data";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      initial={{ x: -100, y: 100, opacity: 0 }}
      animate={{ x: 0, y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      id="about"
      className="font-Montserrat min-h-screen py-7 md:py-14 text-offWhite mb-40 lg:mb-60"
    >
      <h1 className="font-semibold text-2xl mt-10 mb-6 md:text-3xl md:mb-8 text-center md:mt-20">
        About me
      </h1>
      <div className="flex flex-col-reverse lg:flex-row justify-between py-10">
        <div className="w-full lg:w-3/5">
          <p className="mb-6">
            I'm a dedicated Software Engineer with over
            <span className="text-purple font-MarkPro"> 5 years</span> of
            experience, specializing in frontend development to create
            impactful, user-focused applications. My expertise lies in building
            scalable, high-performance web applications using modern
            technologies like React, Next.js, and TypeScript.
          </p>

          <p className="mb-6">
            Currently, I'm a Software Frontend Engineer with Torilo, where I
            contribute to delivering innovative solutions. As the Founder of
            CodesCraft Community, I guide aspiring developers through
            skill-building and career growth. Additionally, I host the 
            <a
              href="https://open.spotify.com/show/6XQeCiFQjc6T2LT7nf1oW4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple font-MarkPro"
            > DevInsights Podcast
            </a>
            , where I share practical advice, strategies, and insights to help
            developers thrive in tech.
          </p>
          <p className="mb-6">
            As an advocate for productivity and career growth, I'm passionate
            about sharing tools, strategies, and opportunities to empower others
            on their tech journeys. My mission is to craft solutions that
            enhance user experiences, drive business value, and inspire others
            to succeed.
          </p>
          <p className="mb-6">
            If you have a role that aligns with my experience or are interested
            in collaboration,
            <a
              href="mailto:joyajiboye2022@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple font-MarkPro"
            > let's connect!
            </a>
          </p>
          <hr className="border-2 border-secondary duration-500 w-4/5 mb-4" />

          <p className="text-purple"> My frontend stack includes:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 list-disc marker:text-secondary p-8">
            {frontendTechnologies.map((tech) => (
              <li key={tech} className="font-MarkPro mb-2 ">
                {tech}
              </li>
            ))}
          </ul>
          <hr className="border-2 border-secondary duration-500 w-4/5 mb-4" />

          <p className="text-purple">
            {" "}
            Here are some other technologies and tools I use:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 list-disc marker:text-secondary p-8">
            {otherTechnologies.map((tech) => (
              <li key={tech} className="font-MarkPro mb-2">
                {tech}
              </li>
            ))}
          </ul>
        </div>
       
      </div>
    </motion.section>
  );
};

export default About;
