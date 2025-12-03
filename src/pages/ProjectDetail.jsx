import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectById } from '../api/api';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectById(id);
        setProject(data);
      } catch (error) {
        console.error('Failed to fetch project', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse">
        <div className="h-8 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-8" />
        <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl mb-8" />
        <div className="h-12 w-3/4 bg-gray-200 dark:bg-gray-800 rounded mb-4" />
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded mb-2" />
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-800 rounded mb-2" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project Not Found</h2>
        <Link to="/projects" className="text-blue-600 dark:text-blue-400 hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <Link 
        to="/projects" 
        className="inline-flex items-center text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 mb-8 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to Projects
      </Link>

      <div className="rounded-2xl overflow-hidden shadow-2xl mb-10 border border-gray-100 dark:border-gray-800">
        <img src={project.image} alt={project.title} className="w-full h-auto" />
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{project.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center">
              <Calendar size={16} className="mr-1" /> {project.date}
            </span>
            <span className="flex items-center">
              <Tag size={16} className="mr-1" /> {project.category}
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center shadow-lg hover:shadow-blue-500/30"
          >
            Live Demo <ExternalLink size={18} className="ml-2" />
          </a>
          {/* Assuming there might be a github link, but mock data didn't have it. Adding a placeholder if needed or just omitting */}
        </div>
      </div>

      <div className="prose dark:prose-invert max-w-none mb-12">
        <h3 className="text-2xl font-bold mb-4">Overview</h3>
        <div className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
          {project.overview || project.description}
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Technologies Used</h3>
        <div className="flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <span 
              key={tech} 
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
