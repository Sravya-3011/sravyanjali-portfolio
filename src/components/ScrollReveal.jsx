import './ScrollReveal.css';
import { useEffect } from 'react';

function ScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.about-main, .about-card, .skill-card, .project-card, .education-card, .contact-card'
    );

    elements.forEach((element) => {
      element.classList.add('reveal');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}

export default ScrollReveal;
