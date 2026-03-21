import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Stats.css';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const sectionRef = useRef(null);

  const stats = [
    { number: '3+', label: 'Projects Completed' },
    { number: '100%', label: 'Focused on Full Stack' },
    { number: 'Open', label: 'To Internship Opportunities' }
  ];

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.stat-item'),
      { scale: 0.5, opacity: 0 },
      { 
        scale: 1, 
        opacity: 1, 
        duration: 0.6, 
        stagger: 0.2, 
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        }
      }
    );
  }, []);

  return (
    <section className="stats" ref={sectionRef}>
      <div className="container stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item glass">
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
