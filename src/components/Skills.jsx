import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Monitor, Server, Wrench } from 'lucide-react';
import './Skills.css';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);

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

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.skill-card'),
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
          <div key={index} className="skill-card glass">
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
