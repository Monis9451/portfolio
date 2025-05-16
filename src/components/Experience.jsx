import React from 'react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Self taught MERN Developer",
      company: "Nill",
      duration: "2023 - Present",
      description: "Working on different web projects since 8 months."
    }
  ];

  const education = [
    {
      id: 1,
      degree: "BSc in Computer Science",
      institution: "University of Engineering and Technology Lahore New Campus",
      duration: "2023 - 2027",
      description: "Currently in 4th semester, with 3.04 CGPA"
    }
  ];

  return (
    <section id="experience" className="section-container">
      <div className="container mx-auto">
        <h2 className="section-heading">Experience</h2>
        
        <div className="flex flex-col md:flex-row gap-12 mt-12">
          <div className="flex-1">
            <div className="mb-8">
              <button className="neo-flat px-6 py-2 text-neo-accent">Experience</button>
            </div>
            
            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-neo-accent/30"></div>
              
              {experiences.map((exp) => (
                <div key={exp.id} className="relative mb-12 ml-12">
                  <div className="absolute -left-16 top-0 w-8 h-8 rounded-full neo-flat bg-neo-bg flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-neo-accent animate-pulse-light"></div>
                  </div>
                  
                  <div className="neo-card relative">
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-neo-accent">{exp.company}</p>
                    <p className="text-gray-400 text-sm my-1">{exp.duration}</p>
                    <p className="text-gray-300 mt-2">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1">
            <div className="mb-8">
              <button className="neo-flat px-6 py-2 text-neo-accent">Education</button>
            </div>
            
            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-neo-accent/30"></div>
              
              {education.map((edu) => (
                <div key={edu.id} className="relative mb-12 ml-12">
                  <div className="absolute -left-16 top-0 w-8 h-8 rounded-full neo-flat bg-neo-bg flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-neo-accent animate-pulse-light"></div>
                  </div>
                  
                  <div className="neo-card relative">
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <p className="text-neo-accent">{edu.institution}</p>
                    <p className="text-gray-400 text-sm my-1">{edu.duration}</p>
                    <p className="text-gray-300 mt-2">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
