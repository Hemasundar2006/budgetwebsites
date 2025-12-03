import React from 'react';
import { Github, Twitter, Linkedin, Mail, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {new Date().getFullYear()} Budget lo Websites Mawa. All rights reserved.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://wa.me/919666180813" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
              <span className="sr-only">WhatsApp</span>
              <MessageCircle size={20} />
            </a>
            <a href="https://www.instagram.com/budget_lo_websites_mawa.tech?igsh=eXppdnU3NWhzanJo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
              <span className="sr-only">Instagram</span>
              <Instagram size={20} />
            </a>
            <a href="mailto:marothihemasundar03@gmail.com" className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
              <span className="sr-only">Email</span>
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
