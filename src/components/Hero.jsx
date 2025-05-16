import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-16 section-container">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-medium animate-fade-in" style={{ animationDelay: '0.2s' }}>Hey</h2>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold animate-fade-in" style={{ animationDelay: '0.4s' }}>
                I'm <span className="gradient-text">Monis</span>
              </h1>
              <h2 className="text-xl md:text-2xl font-medium animate-fade-in" style={{ animationDelay: '0.6s' }}>
                Web Developer <span className="text-neo-accent">Engineer</span>
              </h2>
            </div>
            
            <p className="text-gray-300 max-w-lg mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              A highly motivated developer focusing on building responsive and 
              user-friendly web applications. I use modern technologies 
              to create beautiful interfaces and contribute to the 
              advancement of web technology.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '1s' }}>
              <Button 
                className="neo-flat hover:neo-pressed bg-neo-bg hover:bg-neo-bg text-neo-accent hover:text-neo-light transition-all duration-300"
                asChild
              >
                <a href="#about">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </a>
              </Button>
              
              <Button 
                variant="outline"
                className="neo-flat hover:neo-pressed bg-neo-bg hover:bg-neo-bg border-neo-accent text-neo-text hover:text-neo-accent transition-all duration-300"
                asChild
              >
                <a href="#contact">Contact Me</a>
              </Button>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full neo-flat overflow-hidden p-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <img 
                src="/Monis.jpg" 
                alt="img"
                className="w-full h-full object-cover rounded-full" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
