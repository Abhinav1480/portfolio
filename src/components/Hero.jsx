import React, { useEffect, useRef, useState, Suspense, lazy } from 'react';
import gsap from 'gsap';
import './Hero.css';
import GlobeOrb from './GlobeOrb';

const ParticleField = lazy(() => import('./ParticleField'));

// Custom Premium SVGs for Tech Stack Icons
const TECH_SVGS = {
  html: (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="#e34f26" d="M71.5 450L35 32h442l-36.5 418L256 480z" />
      <path fill="#f06529" d="M256 448l134.5-37.3 31.7-354.7H256z" />
      <path fill="#ebebeb" d="M256 226.5h-57.7l-4.1-45.4H256v-45.4H144.3l12 136.2H256zM256 349.5l-.2.1-51.5-13.9-3.3-37h-45.4l6.6 74.3 93.6 26 .2-.9z" />
      <path fill="#fff" d="M256 181.1h53.5l-5 56.4H256v-45.4h94.7l-9.6 108.3-85.1 23.6v-26l47.5-13.1 5-56.1H256z" />
    </svg>
  ),
  css: (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="#1572b6" d="M71.5 450L35 32h442l-36.5 418L256 480z" />
      <path fill="#33a9dc" d="M256 448l134.5-37.3 31.7-354.7H256z" />
      <path fill="#ebebeb" d="M256 226.5h-57.7l-4.1-45.4H256v-45.4H144.3l12 136.2H256zM256 349.5l-.2.1-51.5-13.9-3.3-37h-45.4l6.6 74.3 93.6 26 .2-.9z" />
      <path fill="#fff" d="M256 181.1h53.5l-5 56.4H256v-45.4h94.7l-9.6 108.3-85.1 23.6v-26l47.5-13.1 5-56.1H256z" />
    </svg>
  ),
  js: (
    <svg viewBox="0 0 448 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill="#f7df1e" d="M0 32v448h448V32H0zm243.8 349.4c0 43.6-25.6 76.1-75.7 76.1-40 0-66.2-22.1-77-44.2l34-20.7c8.3 14.3 20.7 24.3 39.7 24.3 26.4 0 38.3-10.5 38.3-35.6V223.5h40.7v157.9zm135.2-94.6c-4.4-18.3-20-31.5-47.3-31.5-30.8 0-41.4 17.1-41.4 39.4 0 21.8 10 32.7 34.6 42.6 30.5 12.1 48 24.3 48 57.8 0 32.4-23.7 54.5-63.6 54.5-41.4 0-63.6-22.4-74.6-47.6l34.6-20c8.6 17.4 23 27 39.4 27 21.8 0 30.2-9.4 30.2-24.3 0-19.7-10-25.8-31.8-35.3-29.3-12.7-50.5-24.9-50.5-57.5 0-31.5 24-51.5 58.7-51.5 34.3 0 52.6 16.2 60.7 36.7l-32.9 19.7z" />
    </svg>
  ),
  react: (
    <svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse rx="11" ry="4.2" stroke="#00f0ff" strokeWidth="1" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" stroke="#00f0ff" strokeWidth="1" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" stroke="#00f0ff" strokeWidth="1" />
      <circle r="2" fill="#00f0ff" />
    </svg>
  ),
  next: (
    <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="90" r="85" fill="none" stroke="#ffffff" strokeWidth="4" />
      <path d="M128 135 L62 55 H52 V125 H64 V75 L121 134 Z" fill="#ffffff" />
      <rect x="116" y="55" width="12" height="70" fill="#ffffff" />
    </svg>
  ),
  node: (
    <svg viewBox="0 0 256 292" xmlns="http://www.w3.org/2000/svg">
      <path d="M128 0L32 55.4v110.8L128 222l96-55.8V55.4L128 0zm-15.6 157.6c-4.4 2.5-9.3 3.8-14.4 3.8-15.9 0-28.8-12.9-28.8-28.8s12.9-28.8 28.8-28.8c5.1 0 10 1.3 14.4 3.8v50zm31.2 0V108c4.4-2.5 9.3-3.8 14.4-3.8 15.9 0 28.8 12.9 28.8 28.8s-12.9 28.8-28.8 28.8c-5.1.1-10-1.2-14.4-3.8z" fill="#339933" />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <path d="M266.6 0c0 0-98.8 127-98.8 238.6 0 94.6 57 151.7 98.8 193.4v-432zm-21.2 0c0 0 98.8 127 98.8 238.6 0 94.6-57 151.7-98.8 193.4v-432zM256 427c-33.8 0-61.2 27.4-61.2 61.2S222.2 512 256 512s61.2-27.4 61.2-61.2S289.8 427 256 427z" fill="#47A248" />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 54 33" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.5 22.1c1.8-7.2 6.3-10.8 13.5-10.8 10.8 0 12.15 8.1 17.55 9.45 3.6.9 6.75-.45 9.45-4.05-1.8 7.2-6.3 10.8-13.5 10.8-10.8 0-12.15-8.1-17.55-9.45-3.6-.9-6.75.45-9.45 4.05zM0 32.9c1.8-7.2 6.3-10.8 13.5-10.8 10.8 0 12.15 8.1 17.55 9.45 3.6.9 6.75-.45 9.45-4.05-1.8 7.2-6.3 10.8-13.5 10.8-10.8 0-12.15-8.1-17.55-9.45-3.6-.9-6.75.45-9.45 4.05z" fill="#06B6D4" />
    </svg>
  )
};

const Hero = () => {
  const textRef = useRef(null);
  const heroRef = useRef(null);
  
  // Terminal states
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLines, setTerminalLines] = useState([]);
  
  const titles = ["Full Website Developer", "Full Stack Architect", "UI/UX Designer"];
  
  useEffect(() => {
    // Reveal animation
    gsap.fromTo('.hero-left > *', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
    );

    gsap.fromTo('.hero-right-container',
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.4, ease: 'power4.out', delay: 0.4 }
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
        typeSpeed = 40;
      } else {
        currentText = fullText.substring(0, currentText.length + 1);
        typeSpeed = 80;
      }

      if (textRef.current) {
        textRef.current.innerHTML = currentText + '<span class="cursor">|</span>';
      }

      if (!isDeleting && currentText === fullText) {
        typeSpeed = 2500; // Hold typed word
        isDeleting = true;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % titles.length;
        typeSpeed = 400;
      }

      setTimeout(type, typeSpeed);
    };

    const typeTimeout = setTimeout(type, 800);

    // Terminal typing animation simulation
    const runCommand = 'npm run build';
    let charIndex = 0;
    
    const terminalTimer = setTimeout(() => {
      const typeChar = () => {
        if (charIndex < runCommand.length) {
          setTerminalInput(prev => prev + runCommand.charAt(charIndex));
          charIndex++;
          setTimeout(typeChar, 70);
        } else {
          // Command typed, trigger outputs sequentially
          setTimeout(() => {
            setTerminalLines(prev => [...prev, '✓ Portfolio Loaded Successfully']);
            setTimeout(() => {
              setTerminalLines(prev => [...prev, '✓ Performance Optimized']);
              setTimeout(() => {
                setTerminalLines(prev => [...prev, '✓ Ready for the World']);
              }, 300);
            }, 300);
          }, 400);
        }
      };
      typeChar();
    }, 1500);

    return () => {
      clearTimeout(typeTimeout);
      clearTimeout(terminalTimer);
    };
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* 3D background constellations */}
      <div className="hero-3d-bg">
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      </div>

      {/* Cyberpunk gradient background overlays */}
      <div className="hero-background">
        <div className="glow-circle circle-left"></div>
        <div className="glow-circle circle-right"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-grid">
          
          {/* LEFT COLUMN: Developer Info & Interactive Terminal */}
          <div className="hero-left">
            <p className="greeting">Hi there, I’m</p>
            <h1 className="name">Abhinav <span className="gradient-name">Nakka</span></h1>
            <h2 className="role" ref={textRef}></h2>
            <p className="tagline">Building modern, responsive and user-friendly web applications.</p>
            
            <div className="hero-buttons">
              <a href="#projects" className="neon-btn">
                <span>View Projects</span>
              </a>
              <a href="#contact" className="neon-btn outline">
                <span>Contact Me</span>
              </a>
            </div>

            {/* Interactive Cyberpunk Terminal */}
            <div className="glass terminal-card">
              <div className="terminal-header">
                <div className="terminal-buttons">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="terminal-title">bash</div>
              </div>
              <div className="terminal-body">
                <div className="terminal-line input-line">
                  <span className="prompt">~</span>
                  <span className="command">{terminalInput}</span>
                  {terminalInput.length < 13 && <span className="cursor-block"></span>}
                </div>
                {terminalLines.map((line, idx) => (
                  <div key={idx} className="terminal-line success-line">
                    <span className="success-icon">{line.charAt(0)}</span>
                    <span className="success-text">{line.substring(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Orb/Globe, Orbiting Icons & Float Code Editor */}
          <div className="hero-right">
            <div className="hero-right-container">
              
              {/* Globe Canvas wrapper */}
              <div className="globe-wrapper">
                <GlobeOrb />
              </div>

              {/* Orbiting tech stack icons */}
              <div className="tech-badge react" title="React">{TECH_SVGS.react}</div>
              <div className="tech-badge next" title="Next.js">{TECH_SVGS.next}</div>
              <div className="tech-badge node" title="Node.js">{TECH_SVGS.node}</div>
              <div className="tech-badge mongodb" title="MongoDB">{TECH_SVGS.mongodb}</div>
              <div className="tech-badge tailwind" title="Tailwind CSS">{TECH_SVGS.tailwind}</div>

              {/* Glassmorphism Code Editor Card */}
              <div className="glass code-editor-card">
                <div className="editor-header">
                  <div className="editor-buttons">
                    <span className="dot red"></span>
                    <span className="dot yellow"></span>
                    <span className="dot green"></span>
                  </div>
                  <div className="editor-tab">developer.js</div>
                </div>
                <div className="editor-body">
                  <pre>
                    <code>
                      <span className="keyword">const</span> <span className="variable">developer</span> = &#123;
                      {"\n"}  <span className="property">name</span>: <span className="string">"Abhinav Nakka"</span>,
                      {"\n"}  <span className="property">role</span>: <span className="string">"Full Stack Developer"</span>,
                      {"\n"}  <span className="property">passion</span>: <span className="string">"Building Modern Web Applications"</span>,
                      {"\n"}  <span className="property">focus</span>: <span className="string">"Clean Code & Great UI/UX"</span>,
                      {"\n"}  <span className="property">alwaysLearning</span>: <span className="boolean">true</span>
                      {"\n"}&#125;
                    </code>
                  </pre>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Horizontal Tech Stack icons strip */}
      <div className="hero-tech-strip">
        <div className="container">
          <p className="tech-strip-title">Core Tech Stack</p>
          <div className="tech-strip-icons">
            <div className="strip-item" title="HTML5">{TECH_SVGS.html}<span>HTML5</span></div>
            <div className="strip-item" title="CSS3">{TECH_SVGS.css}<span>CSS3</span></div>
            <div className="strip-item" title="JavaScript">{TECH_SVGS.js}<span>JavaScript</span></div>
            <div className="strip-item" title="React">{TECH_SVGS.react}<span>React</span></div>
            <div className="strip-item" title="Next.js">{TECH_SVGS.next}<span>Next.js</span></div>
            <div className="strip-item" title="Node.js">{TECH_SVGS.node}<span>Node.js</span></div>
            <div className="strip-item" title="MongoDB">{TECH_SVGS.mongodb}<span>MongoDB</span></div>
            <div className="strip-item" title="Tailwind CSS">{TECH_SVGS.tailwind}<span>Tailwind</span></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;

