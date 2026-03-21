import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Code2, Briefcase } from 'lucide-react';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef(null);

  const timeline = [
    {
      year: '2024 - Present',
      title: 'B.Tech in Computer Science',
      subtitle: 'Vidya Jyothi Institute of Technology',
      icon: <GraduationCap />,
      active: true
    },
    {
      year: '2025',
      title: 'Web Development Journey',
      subtitle: 'Started learning Web Development (HTML, CSS, JavaScript)',
      icon: <Code2 />,
      active: false
    },
    {
      year: '2026',
      title: 'Projects & Internships',
      subtitle: 'Building projects and actively applying for internships',
      icon: <Briefcase />,
      active: false
    }
  ];

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.timeline-item'),
      { x: -50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.3, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
        }
      }
    );
  }, []);

  return (
    <section id="education" className="experience" ref={sectionRef}>
      <h2 className="section-title">Education & <span>Journey</span></h2>
      
      <div className="container experience-container">
        <div className="timeline">
          {timeline.map((item, index) => (
            <div key={index} className={`timeline-item ${item.active ? 'active' : ''}`}>
              <div className="timeline-dot glass">{item.icon}</div>
              <div className="timeline-content glass">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
