import React, { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Monitor, Server, Wrench } from 'lucide-react';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const skillsData = [
    {
      category: 'Frontend',
      icon: <Monitor />,
      skills: [
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'React (Basic)', level: 60 },
      ]
    },
    {
      category: 'Backend',
      icon: <Server />,
      skills: [
        { name: 'Node.js (Basic)', level: 50 },
        { name: 'APIs', level: 70 },
      ]
    },
    {
      category: 'Tools',
      icon: <Wrench />,
      skills: [
        { name: 'GitHub', level: 75 },
        { name: 'VS Code', level: 95 },
      ]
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

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  }, []);

  const handleMouseLeave = useCallback((index) => {
    const card = cardsRef.current[index];
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.skill-card'),
      { y: 60, opacity: 0, scale: 0.9 },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        duration: 0.9, 
        stagger: 0.2, 
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        }
      }
    );

    el.querySelectorAll('.progress-line').forEach(bar => {
      const width = bar.getAttribute('data-width');
      gsap.fromTo(bar, 
        { width: 0 },
        {
          width: width,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
          }
        }
      );
    });
  }, []);

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <h2 className="section-title">My <span>Skills</span></h2>
      
      <div className="container skills-container">
        {skillsData.map((category, index) => (
          <div
            key={index}
            className="skill-card glass"
            ref={el => cardsRef.current[index] = el}
            onMouseMove={(e) => handleMouseMove(e, index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <div className="skill-header">
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.category}</h3>
            </div>
            
            <div className="skill-list">
              {category.skills.map((skill, i) => (
                <div key={i} className="skill-item">
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-line" 
                      data-width={`${skill.level}%`}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
