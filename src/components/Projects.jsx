import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);

  const projects = [
    {
      title: 'AI Gym Web App (Workout & Diet Planner)',
      description: 'Developed an interactive gym web application featuring workout planning, diet suggestions, BMI calculation, and progress tracking. Designed with a modern UI and smooth animations. Built with responsive design principles.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://Abhinav1480.github.io/Gym-Salaar',
      github: 'https://github.com/Abhinav1480/Gym-Salaar'
    },
    {
      title: 'Website UI Clone',
      description: 'A visually accurate clone of popular streaming platform Netflix/Amazon, featuring responsive design and layout techniques.',
      tech: ['HTML', 'CSS'],
      live: '#',
      github: 'https://github.com/Abhinav1480'
    },
    {
      title: 'JavaScript App (Weather/ToDo)',
      description: 'An interactive web application demonstrating pure JS DOM manipulation, API fetching, and dynamic data rendering.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: '#',
      github: 'https://github.com/Abhinav1480'
    }
  ];

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.project-card'),
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <h2 className="section-title">My <span>Projects</span></h2>
      
      <div className="container projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer" className="neon-btn outline small">
                  <ExternalLink size={16} /> Live Demo
                </a>
                <a href={project.github} target="_blank" rel="noreferrer" className="neon-btn outline small">
                  <Github size={16} /> GitHub Link
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
