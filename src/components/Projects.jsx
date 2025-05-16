import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projectData = [
  {
    id: 1,
    title: "LockWise",
    description: "A password manager along with face recognition authentication.",
    technologies: ["React", "Node.js", "MongoDB", "Face API"],
    githubLink: "https://github.com/Monis9451/Lockwise",
    liveLink: "#",
    image: "/project1.jpg"
  },
  {
    id: 2,
    title: "React Movie App",
    description: "A fully responsive react movie app using API",
    technologies: ["React", "Tailwind", "Movie API"],
    githubLink: "https://github.com/Monis9451/React-Movie-App",
    liveLink: "https://react-movie-app-monis.vercel.app/",
    image: "/project2.jpg"
  },
  {
    id: 3,
    title: "React weather App",
    description: "It's a react weather app which gives the weather condition on the base of the location by extracting it from your IP address and also changes the backgrounds and icons according to the weather condition and after rendring you can also search for the custom city.",
    technologies: ["React", "Tailwind", "Weather API"],
    githubLink: "https://github.com/Monis9451/weather-app",
    liveLink: "https://weather-app-monis.vercel.app/",
    image: "/project3.jpg"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-container bg-neo-bg/50">
      <div className="container mx-auto">
        <h2 className="section-heading">Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projectData.map((project) => (
            <div key={project.id} className="neo-card h-full flex flex-col">
              <div className="rounded-lg overflow-hidden mb-4">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span 
                      key={index} 
                      className="text-xs font-medium text-neo-accent bg-neo-accent/10 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between mt-4">
                <a 
                  href={project.githubLink} 
                  className="neo-flat p-2 rounded-lg hover:text-neo-accent transition-colors duration-300"
                  aria-label="GitHub Repository"
                >
                  <Github size={20} />
                </a>
                <a 
                  href={project.liveLink} 
                  className="neo-flat p-2 rounded-lg hover:text-neo-accent transition-colors duration-300"
                  aria-label="Live Demo"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
