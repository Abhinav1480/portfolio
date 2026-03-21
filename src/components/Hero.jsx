import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const textRef = useRef(null);
  const titles = ["Frontend Developer", "Full Website Developer", "Student"];
  
  useEffect(() => {
    // Reveal animation
    gsap.fromTo('.hero-content > *', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
    );
    
    // Typing effect logic
    let currentIndex = 0;
    let currentText = '';
    let isDeleting = false;
    let typeSpeed = 100;

    const type = () => {
      const fullText = titles[currentIndex];
      
      if (isDeleting) {
        currentText = fullText.substring(0, currentText.length - 1);
        typeSpeed = 50;
      } else {
        currentText = fullText.substring(0, currentText.length + 1);
        typeSpeed = 100;
      }

      if (textRef.current) {
        textRef.current.innerHTML = currentText + '<span class="cursor">|</span>';
      }

      if (!isDeleting && currentText === fullText) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % titles.length;
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    };

    const typeTimeout = setTimeout(type, 1000);
    return () => clearTimeout(typeTimeout);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="glow-circle circle-1"></div>
        <div className="glow-circle circle-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <p className="greeting">Hi there, I'm</p>
          <h1 className="name">Abhinav <span>Nakka</span></h1>
          <h2 className="role" ref={textRef}></h2>
          <p className="tagline">Building modern, responsive and user-friendly web applications.</p>
          
          <div className="hero-buttons">
            <a href="#projects" className="neon-btn">View Projects</a>
            <a href="#contact" className="neon-btn outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
