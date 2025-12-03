const API_BASE_URL = 'https://api.example.com'; // TODO: Replace with actual API URL

// Mock data for development if API is not available
const MOCK_PROJECTS = [
    {
        id: 1,
        title: 'Telugu Info',
        description: 'A simple platform that provides important updates and useful resources for students and job seekers in the Telugu language.',
        overview: 'Telugu Info is a simple platform that provides important updates and useful resources for students and job seekers in the Telugu language. It brings study materials, job and internship alerts, exam information, and learning resources together in one place, making it easy for anyone to access and explore.\n\nThe main aim of Telugu Info is to share accurate information in a clear and student-friendly way. By keeping everything organized and easy to understand, the platform helps learners stay updated, prepare well, and confidently move towards their academic or career goals.',
        image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Tailwind CSS', 'JWT Auth'],
        link: 'https://telugu-info.vercel.app/',
        category: 'Education',
        date: '2023-12-01'
    },
    {
        id: 2,
        title: 'Prani Mitra',
        description: 'A farmer-friendly support system designed to help rural communities receive agricultural guidance without needing a smartphone or internet.',
        overview: 'Prani Mitra is a farmer-friendly support system designed to help rural communities receive agricultural guidance without needing a smartphone or internet. Through a toll-free IVR call, farmers can simply choose their preferred language and interact with an AI assistant that answers their questions in real time.\n\nThe system provides help on crop selection, fertilizers, seed recommendations, seasonal farming tips, market prices, and government schemes. Farmers just make a call, speak in Telugu, and receive instant support based on their needs. The goal is to make technology reach the grassroots level, where access to information is often limited.',
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        technologies: ['Twilio / Exotel', 'Node.js & Express', 'MongoDB', 'Speech-to-Text (STT) API', 'Text-to-Speech (TTS) API', 'LLM/AI Model', 'Webhook Services', 'SMS Gateway', 'Deployment (Render / AWS / Azure)'],
        link: 'https://prani-mitra1.vercel.app/',
        category: 'Agriculture',
        date: '2024-01-15'
    },
    {
        id: 3,
        title: 'Humbell',
        description: 'An online men’s wear store offering a variety of clothing with a smooth shopping experience and backend management.',
        overview: 'Humbell is an online platform offering a variety of men’s clothing — shirts, pants, jackets, accessories and more — all in one place. The site is designed to give customers a smooth shopping experience: they can browse products by category, view details (like size, price, description), add items to their cart, and place orders. The store will feature a clean, responsive UI so visitors on desktop or mobile have a consistent, user-friendly experience. The goal is to combine style, convenience and clarity to attract and satisfy shoppers looking for quality men’s wear.\n\nThe store also aims to simplify backend management: allowing admins to add/edit products, manage inventory, process orders, and update content — so the store stays up-to-date and easy to manage.',
        image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        technologies: ['React', 'Node.js', 'MongoDB'],
        link: 'https://humbellmensstore.vercel.app/',
        category: 'E-commerce',
        date: '2024-02-10'
    },
    {
        id: 4,
        title: 'Portfolio Website',
        description: 'A personal portfolio website to showcase projects, skills, and contact information.',
        overview: 'This is a personal portfolio website designed to professionally showcase my projects, technical skills, and provide an easy way for potential employers or collaborators to get in touch. It features a clean, responsive design ensuring a great user experience across all devices. The site allows visitors to browse through various projects, view detailed descriptions, and see the technologies used. It serves as a central hub for my professional online presence.',
        image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
        technologies: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Deployment (Vercel)'],
        link: 'https://hemasundar-maroti-portfolio.vercel.app/',
        category: 'Web Development',
        date: '2024-03-01'
    }
];

const MOCK_SERVICES = [
    {
        id: 1,
        title: 'Portfolio Websites',
        description: 'Showcase your work and impress clients with a professional digital portfolio.',
        icon: 'Image'
    },
    {
        id: 2,
        title: 'Single-Page Websites',
        description: 'Quick, effective launches for projects or simple businesses. Get online fast.',
        icon: 'Smartphone'
    },
    {
        id: 3,
        title: 'Restaurant & Catering',
        description: 'Sleek, menu-friendly designs to attract customers to your food business.',
        icon: 'Utensils'
    },
    {
        id: 4,
        title: 'Your Custom Ideas',
        description: 'Got a unique concept? We implement any idea in a low-budget framework.',
        icon: 'Lightbulb'
    }
];

// Helper to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getProjects = async () => {
    // In a real app: const response = await fetch(`${API_BASE_URL}/projects`); return response.json();
    await delay(500);
    return MOCK_PROJECTS;
};

export const getProjectById = async (id) => {
    // In a real app: const response = await fetch(`${API_BASE_URL}/projects/${id}`); return response.json();
    await delay(500);
    return MOCK_PROJECTS.find(p => p.id === parseInt(id));
};

export const getServices = async () => {
    // In a real app: const response = await fetch(`${API_BASE_URL}/services`); return response.json();
    await delay(500);
    return MOCK_SERVICES;
};

export const submitContact = async (data) => {
    // In a real app: 
    // const response = await fetch(`${API_BASE_URL}/contact`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data)
    // });
    // return response.json();

    await delay(1000);
    console.log('Contact form submitted:', data);
    return { success: true, message: 'Message sent successfully!' };
};
