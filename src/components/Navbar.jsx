
import { useEffect, useState } from 'react';
import { Menu, X, GitBranch } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      let current = 'home';

      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (section && window.scrollY >= section.offsetTop - 150) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-logo">SC</span>
          <span className="brand-name">sravyanjali<span>.</span></span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? 'nav-link active' : 'nav-link'}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <a
            href="https://github.com/Sravya-3011"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="nav-social"
          >
            <GitBranch size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/chakka-sravyanjali-3017a2333/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="nav-social"
          >
            <GitBranch size={19} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
