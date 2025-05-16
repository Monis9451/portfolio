import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  return (
    <section id="contact" className="section-container bg-neo-bg/50">
      <div className="container mx-auto">
        <h2 className="section-heading">Contact Me</h2>
        
        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          <div className="flex-1 neo-card">
            <h3 className="text-xl font-semibold mb-6">Get In Touch</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg neo-flat flex items-center justify-center mr-4">
                  <Mail className="text-neo-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-medium">Email</h4>
                  <a href="mailto:monishussainofficial@gmail.com" className="text-gray-300 hover:text-neo-accent transition-colors">
                    monishussainofficial@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg neo-flat flex items-center justify-center mr-4">
                  <Phone className="text-neo-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-medium">Phone</h4>
                  <a href="tel:+923287639522" className="text-gray-300 hover:text-neo-accent transition-colors">
                    +923287639522
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-lg neo-flat flex items-center justify-center mr-4">
                  <MapPin className="text-neo-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-medium">Location</h4>
                  <p className="text-gray-300">Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 neo-card">
            <h3 className="text-xl font-semibold mb-6">Send Message</h3>
            
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full p-3 neo-flat bg-neo-bg text-neo-text focus:ring-neo-accent focus:outline-none focus:ring-2 rounded-lg" 
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full p-3 neo-flat bg-neo-bg text-neo-text focus:ring-neo-accent focus:outline-none focus:ring-2 rounded-lg" 
                  placeholder="Your email"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block mb-2 text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  className="w-full p-3 neo-flat bg-neo-bg text-neo-text focus:ring-neo-accent focus:outline-none focus:ring-2 rounded-lg h-32" 
                  placeholder="Your message"
                ></textarea>
              </div>
              
              <Button 
                className="w-full neo-flat hover:neo-pressed bg-neo-bg hover:bg-neo-bg text-neo-accent hover:text-neo-light transition-all duration-300"
                type="submit"
              >
                Send Message <Send size={16} className="ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
