import React from 'react';

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML5/CSS3", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "React.js", level: 60 },
      { name: "Tailwind CSS", level: 80 }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "REST API", level: 90 }
    ]
  },
  {
    category: "Tools & Others",
    skills: [
      { name: "Git/GitHub", level: 90 },
      { name: "Figma", level: 75 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <div className="container mx-auto">
        <h2 className="section-heading">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {skillsData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="neo-card h-full">
              <h3 className="text-xl font-semibold mb-6 gradient-text">{category.category}</h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span>{skill.name}</span>
                      <span className="text-neo-accent">{skill.level}%</span>
                    </div>
                    <div className="h-2 neo-flat rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-neo-accent to-neo-accent2 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
