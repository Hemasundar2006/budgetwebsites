import React, { useState } from 'react';
import { Code, Palette, Search, Smartphone, Globe, Database, Utensils, Image, Coffee, Lightbulb, Calendar, X } from 'lucide-react';

const iconMap = {
  'Code': Code,
  'Palette': Palette,
  'Search': Search,
  'Smartphone': Smartphone,
  'Globe': Globe,
  'Database': Database,
  'Utensils': Utensils,
  'Image': Image,
  'Coffee': Coffee,
  'Lightbulb': Lightbulb
};

const ServiceCard = ({ service }) => {
  const Icon = iconMap[service.icon] || Code;
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');

  const handleBookClick = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirm = () => {
    if (!selectedDate) {
      alert('Please select a date and time');
      return;
    }
    
    const dateObj = new Date(selectedDate);
    const formattedDate = dateObj.toLocaleString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: 'numeric', 
      minute: 'numeric',
      hour12: true 
    });

    const text = `Hi, I am interested in the *${service.title}* service.

I would like to schedule a meeting on:
*${formattedDate}*

Please confirm if this slot is available.`;

    const whatsappUrl = `https://wa.me/919666180813?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
    setShowModal(false);
    setSelectedDate('');
  };

  return (
    <>
      <div className="p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
          {service.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {service.description}
        </p>
        <button 
          onClick={handleBookClick}
          className="mt-4 inline-flex items-center text-sm font-medium text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors cursor-pointer"
        >
          Book Now <span className="ml-1">→</span>
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-gray-200 dark:border-gray-800 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Schedule Discussion</h3>
              <button 
                onClick={() => setShowModal(false)} 
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Select a preferred date and time to discuss <strong>{service.title}</strong>.
            </p>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date & Time
              </label>
              <input
                type="datetime-local"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-gray-900 dark:text-white"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center shadow-lg hover:shadow-green-500/30"
              >
                Done & Send <Calendar size={18} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceCard;
