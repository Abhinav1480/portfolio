import React, { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const projects = [
    {
      title: 'AI Gym Web App (Workout & Diet Planner)',
      description: 'Developed an interactive gym web application featuring workout planning, diet suggestions, BMI calculation, and progress tracking. Designed with a modern UI and smooth animations. Built with responsive design principles.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://Abhinav1480.github.io/Gym-Salaar',
      github: 'https://github.com/Abhinav1480/Gym-Salaar',
      gradient: 'linear-gradient(135deg, #00f0ff, #8a2be2)',
    },
    {
      title: 'ExamOS — Smart Exam Workspace',
      description: 'A full-featured browser-based exam workspace with PDF viewer, note-taking, and workspace management. Built for students to organize and study for exams efficiently with an intuitive desktop-like interface.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      live: 'https://exam-os-seven.vercel.app/',
      github: 'https://github.com/Abhinav1480/ExamOS',
      gradient: 'linear-gradient(135deg, #8a2be2, #ff007f)',
    }
  ];

  // 3D tilt on mouse move
  const handleMouseMove = useCallback((e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Move glow effect
    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;
    card.style.setProperty('--glow-x', `${glowX}%`);
    card.style.setProperty('--glow-y', `${glowY}%`);
  }, []);

  const handleMouseLeave = useCallback((index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.project-card'),
      { y: 80, opacity: 0, rotateX: -15 },
      { 
        y: 0, 
        opacity: 1, 
        rotateX: 0,
        duration: 1, 
        stagger: 0.3, 
        ease: 'power4.out',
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
          <div
            key={index}
            className="project-card glass"
            ref={el => cardsRef.current[index] = el}
            onMouseMove={(e) => handleMouseMove(e, index)}
            onMouseLeave={() => handleMouseLeave(index)}
            style={{ '--card-gradient': project.gradient }}
          >
            {/* Animated gradient border */}
            <div className="project-card-border"></div>

            {/* Glow effect that follows cursor */}
            <div className="project-glow"></div>

            <div className="project-content">
              <div className="project-number">0{index + 1}</div>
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
