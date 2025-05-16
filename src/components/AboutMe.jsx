import React from 'react';

const AboutMe = () => {
  return (
    <section id="about" className="section-container">
      <div className="container mx-auto">
        <h2 className="section-heading">About me</h2>
        
        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          <div className="flex-1">
            <p className="text-gray-300 mb-6">
              I've always been drawn to problem-solving and creating digital experiences, 
              which led me to pursue a career in web development. My background in computer science 
              equipped me with a solid foundation of programming principles and analytical thinking.
            </p>
            <p className="text-gray-300 mb-6">
              Throughout my journey, I've worked with a wide range of technologies 
              and frameworks, allowing me to develop full-stack solutions that are both 
              visually appealing and functionally robust. I'm particularly experienced in React, 
              Node.js, and modern CSS frameworks like Tailwind.
            </p>
            <p className="text-gray-300">
              When I'm not coding, you can find me exploring new technologies, contributing 
              to open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div className="neo-card h-fit max-w-md">
              <h3 className="text-xl font-semibold mb-4">Tech Stack</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="neo-flat p-3 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neo-accent/20 flex items-center justify-center mr-3">
                    <span className="text-neo-accent font-bold">JS</span>
                  </div>
                  <span>JavaScript</span>
                </div>
                <div className="neo-flat p-3 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neo-accent/20 flex items-center justify-center mr-3">
                    <span className="text-neo-accent font-bold">M</span>
                  </div>
                  <span>Mongo DB</span>
                </div>
                <div className="neo-flat p-3 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neo-accent/20 flex items-center justify-center mr-3">
                    <span className="text-neo-accent font-bold">R</span>
                  </div>
                  <span>React</span>
                </div>
                <div className="neo-flat p-3 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-neo-accent/20 flex items-center justify-center mr-3">
                    <span className="text-neo-accent font-bold">N</span>
                  </div>
                  <span>Node.js</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
