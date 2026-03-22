import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [colorIndex, setColorIndex] = useState(0);

  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 50], [1, 0]);
  const headerY = useTransform(scrollY, [0, 50], [0, -50]);

  const colorsList = ["#131313", "#e65656", "#567ce6", "#54e661", "#555555"];
  const animationRef = useRef<number | null>(null);

  const navItems = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre mim', href: '#about' },
    { name: 'Projetos', href: '#projects' },
    { name: 'Tecnologias', href: '#skills' },
    { name: 'Contato', href: '#contact' },
  ];

  const startAnimation = () => {
    animationRef.current = window.setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colorsList.length);
    }, 400); // Muda a cor a cada 400ms
  };

  const stopAnimation = () => {
    if (animationRef.current) {
      clearInterval(animationRef.current);
    }
    setColorIndex(0); // Volta para a cor original
  };

  // Lógica do modo escuro
  useEffect(() => {
    // Checa preferência do sistema ou local storage
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark-mode');
    }

    // Lógica do scroll para alterar o header
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <motion.header 
      className={`header ${isScrolled ? 'header--scrolled' : ''}`} 
      style={{ opacity: headerOpacity, y: headerY }}
    >
      <div className="header__inner-container">
        <button
          aria-label="Exibir menu de navegação"
          className={`btn btn--hamburger ${isMenuOpen ? 'btn--hamburger--active' : ''}`}
          type="button"
          onClick={toggleMenu}
        >
          <div className="btn--hamburger__bars">
            <span className="btn--hamburger__bar"></span>
            <span className="btn--hamburger__bar"></span>
            <span className="btn--hamburger__bar"></span>
          </div>
        </button>
        <a aria-label="início" href="/" onMouseEnter={startAnimation} onMouseLeave={stopAnimation}>
          <span 
            className="brand" 
            style={{ 
              backgroundColor: isDarkMode ? 'transparent' : colorsList[colorIndex], 
              color: '#f5f5f5', 
              transition: 'background-color 0.3s ease' 
            }}
          >
            IS
          </span>
        </a>
        <div className={`header__nav-box ${isMenuOpen ? 'header__nav-box--open' : ''}`}>
          <nav className="navbar header__navbar">
            <button
              aria-label="Ocultar menu de navegação"
              className="btn header__btn-close"
              onClick={toggleMenu}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 16 16"
                aria-hidden="true"
                focusable="false"
                className="header__close-icon"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8 8.707l3.646 3.647.708-.707L8.707 8l3.647-3.646-.707-.708L8 7.293 4.354 3.646l-.707.708L7.293 8l-3.646 3.646.707.708L8 8.707z"
                ></path>
              </svg>
            </button>
            <ul className="navbar__list header__nav-list">
              {navItems.map((item, index) => (
                <motion.li 
                  key={item.name}
                  className="navbar__list-item"
                  initial={{ opacity: 0, x: (index + 1) * 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
                >
                  <a className="navbar__link" href={item.href}>{item.name}</a>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>
        <button
          className={`btn btn--theme ${isDarkMode ? 'btn--theme--dark' : 'btn--theme--light'}`}
          aria-label="Alterar o tema da página"
          type="button"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? (
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 16 16"
              focusable="false"
              aria-hidden="true"
              className="btn--theme__dark-icon"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"></path>
            </svg>
          ) : (
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 16 16"
              focusable="false"
              aria-hidden="true"
              className="btn--theme__light-icon"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z"></path>
              <path d="M10.794 3.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387a1.734 1.734 0 0 0-1.097 1.097l-.387 1.162a.217.217 0 0 1-.412 0l-.387-1.162A1.734 1.734 0 0 0 9.31 6.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387a1.734 1.734 0 0 0 1.097-1.097l.387-1.162zM13.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.156 1.156 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.156 1.156 0 0 0-.732-.732l-.774-.258a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732L13.863.1z"></path>
            </svg>
          )}
        </button>
      </div>
    </motion.header>
  );
}
