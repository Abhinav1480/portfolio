import React, { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import '../index.css';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailsRef = useRef([]);
  const posRef = useRef({ x: 0, y: 0 });
  const isHovering = useRef(false);
  const isClicked = useRef(false);

  const createTrailParticle = useCallback((x, y) => {
    const particle = document.createElement('div');
    particle.className = 'cursor-trail-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';

    // Random color between blue and purple
    const colors = ['#00f0ff', '#8a2be2', '#6366f1', '#00d4ff'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;

    document.body.appendChild(particle);

    gsap.to(particle, {
      opacity: 0,
      scale: 0,
      x: (Math.random() - 0.5) * 30,
      y: (Math.random() - 0.5) * 30,
      duration: 0.6 + Math.random() * 0.4,
      ease: 'power2.out',
      onComplete: () => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }
    });
  }, []);

  useEffect(() => {
    let frameCount = 0;

    const onMouseMove = (e) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;

      // Move dot immediately
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          left: e.clientX,
          top: e.clientY,
          duration: 0.1,
          ease: 'power2.out'
        });
      }

      // Ring follows with lag
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          left: e.clientX,
          top: e.clientY,
          duration: 0.3,
          ease: 'power2.out'
        });
      }

      // Spawn trail particles (throttled)
      frameCount++;
      if (frameCount % 3 === 0) {
        createTrailParticle(e.clientX, e.clientY);
      }
    };

    const onMouseDown = () => {
      isClicked.current = true;
      if (dotRef.current) dotRef.current.classList.add('cursor-clicked');
      if (ringRef.current) ringRef.current.classList.add('cursor-clicked');
    };

    const onMouseUp = () => {
      isClicked.current = false;
      if (dotRef.current) dotRef.current.classList.remove('cursor-clicked');
      if (ringRef.current) ringRef.current.classList.remove('cursor-clicked');
    };

    const handleLinkHover = () => {
      document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
          isHovering.current = true;
          if (dotRef.current) dotRef.current.classList.add('cursor-hover');
          if (ringRef.current) ringRef.current.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
          isHovering.current = false;
          if (dotRef.current) dotRef.current.classList.remove('cursor-hover');
          if (ringRef.current) ringRef.current.classList.remove('cursor-hover');
        });
      });
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    handleLinkHover();
    // Re-attach after DOM updates
    const reattachTimeout = setTimeout(handleLinkHover, 2000);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      clearTimeout(reattachTimeout);
    };
  }, [createTrailParticle]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

export default CustomCursor;
