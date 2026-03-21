import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Code, BookOpen, Coffee } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.about-reveal'),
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
    <section id="about" className="about" ref={sectionRef}>
      <h2 className="section-title about-reveal">About <span>Me</span></h2>
      
      <div className="container about-container">
        <div className="about-content glass about-reveal">
          <div className="about-text">
            <h3>Hello, I'm <span>Abhinav!</span></h3>
            <p>
              I am a B.Tech Computer Science student at <strong>Vidya Jyothi Institute of Technology</strong>, 
              passionate about building modern and user-friendly websites.
            </p>
            <p>
              I specialize in frontend development using HTML, CSS, and JavaScript, 
              and I am currently learning React and backend technologies like Node.js.
            </p>
            <p>
              I enjoy creating responsive designs and continuously improving my skills by building real-world projects.
            </p>
            <p>
              I am actively looking for internship opportunities to gain practical experience and grow as a developer.
            </p>
          </div>
          
          <div className="about-highlights">
            <div className="highlight-item">
              <User className="highlight-icon" />
              <div>
                <h4>Student</h4>
                <p>Computer Science</p>
              </div>
            </div>
            <div className="highlight-item">
              <Code className="highlight-icon" />
              <div>
                <h4>Developer</h4>
                <p>Frontend Focused</p>
              </div>
            </div>
            <div className="highlight-item">
              <BookOpen className="highlight-icon" />
              <div>
                <h4>Learning</h4>
                <p>React, Node.js</p>
              </div>
            </div>
            <div className="highlight-item">
              <Coffee className="highlight-icon" />
              <div>
                <h4>Status</h4>
                <p>Seeking Internships</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
