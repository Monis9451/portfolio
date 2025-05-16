import React from 'react';
import { ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: "Full Stack Web Development",
      issuer: "Apna College",
      date: "2023",
      credentialLink: "#"
    }
  ];

  return (
    <section id="certifications" className="section-container bg-neo-bg/50">
      <div className="container mx-auto">
        <h2 className="section-heading">Certifications</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {certifications.map((cert) => (
            <div key={cert.id} className="neo-card h-full flex flex-col">
              <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
              <div className="flex-grow">
                <p className="text-neo-accent">{cert.issuer}</p>
                <p className="text-gray-400 text-sm mt-1">{cert.date}</p>
              </div>
              <div className="mt-4">
                <a 
                  href={cert.credentialLink} 
                  className="flex items-center text-gray-300 hover:text-neo-accent transition-colors"
                >
                  <span className="mr-2">View Credential</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
