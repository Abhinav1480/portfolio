import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef();
  const sectionRef = useRef(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(el.querySelectorAll('.contact-reveal'),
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

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Placeholders for your EmailJS keys. 
    // Get yours at emailjs.com and replace these strings
    emailjs.sendForm(
      'YOUR_SERVICE_ID', 
      'YOUR_TEMPLATE_ID', 
      formRef.current, 
      'YOUR_PUBLIC_KEY'
    )
    .then((result) => {
        setStatus('success');
        formRef.current.reset();
        setTimeout(() => setStatus(''), 5000);
    }, (error) => {
        console.error(error.text);
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
    });
  };

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <h2 className="section-title contact-reveal">Get In <span>Touch</span></h2>
      
      <div className="container contact-container">
        <div className="contact-info contact-reveal">
          <h3>Let's Talk</h3>
          <p className="contact-desc">
            I am currently open to internship opportunities and collaborations. 
            Feel free to reach out if you have a project in mind or just want to say hi!
          </p>
          
          <div className="contact-details">
            <a href="mailto:nakkaabhinav19@gmail.com" className="contact-item">
              <div className="icon-box"><Mail /></div>
              <div>
                <h4>Email</h4>
                <p>nakkaabhinav19@gmail.com</p>
              </div>
            </a>
            
            <a href="tel:+919392380501" className="contact-item">
              <div className="icon-box"><Phone /></div>
              <div>
                <h4>Phone</h4>
                <p>+91 9392380501</p>
              </div>
            </a>
            
            <div className="contact-item">
              <div className="icon-box"><MapPin /></div>
              <div>
                <h4>Location</h4>
                <p>Hyderabad, India</p>
              </div>
            </div>
          </div>
          
          <div className="social-links">
            <a href="https://github.com/Abhinav1480" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>
            <a href="https://www.linkedin.com/in/nakka-abhinav-5133b1356" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>
          </div>
        </div>

        <div className="contact-form-wrapper contact-reveal glass">
          <form ref={formRef} onSubmit={sendEmail} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="user_name" required placeholder="John Doe" />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="user_email" required placeholder="john@example.com" />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required placeholder="Your message here..."></textarea>
            </div>
            
            <button type="submit" className="neon-btn submit-btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : <><Send size={18} /> Send Message</>}
            </button>
            
            {status === 'success' && <p className="form-msg success">Message sent successfully!</p>}
            {status === 'error' && <p className="form-msg error">Failed to send message. Please check EmailJS config.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
