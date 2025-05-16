import React from 'react';
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-neo-bg py-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-2xl font-bold gradient-text mb-2">Monis.</h2>
            <p className="text-gray-400">Web Developer</p>
          </div>
          
          <div className="flex space-x-4">
            <a href="https://github.com/Monis9451" aria-label="GitHub" className="neo-flat w-10 h-10 flex items-center justify-center rounded-lg hover:text-neo-accent transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/monis-hussain-2917672aa" aria-label="LinkedIn" className="neo-flat w-10 h-10 flex items-center justify-center rounded-lg hover:text-neo-accent transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/idk_may_be_monis?igsh=MW93MTgxeHF3dWtzMQ==" aria-label="Instagram" className="neo-flat w-10 h-10 flex items-center justify-center rounded-lg hover:text-neo-accent transition-colors">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} Monis. All rights reserved.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-neo-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neo-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neo-accent transition-colors">Cookies Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
