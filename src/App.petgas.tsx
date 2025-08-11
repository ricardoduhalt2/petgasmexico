import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import styled from 'styled-components';
import { theme } from './theme/theme';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';

// Global Styles
const GlobalStyle = styled.div`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: ${props => props.theme.typography.fontFamilyBody};
    line-height: ${props => props.theme.typography.lineHeights.normal};
    color: ${props => props.theme.colors.textPrimary};
    background-color: ${props => props.theme.colors.backgroundLight};
    overflow-x: hidden;
  }

  a {
    text-decoration: none;
    color: inherit;
    transition: ${props => props.theme.transitions.base};
  }

  ul {
    list-style: none;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Font Awesome Icons */
  .fas, .fab {
    font-family: 'Font Awesome 6 Free', 'Font Awesome 6 Brands';
  }

  /* Scrollbar Styling */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.backgroundLight};
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.primary};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.colors.secondary};
  }

  /* Animations */
  ${props => props.theme.animations.gradientBG}
  ${props => props.theme.animations.float}
  ${props => props.theme.animations.pulse}
  ${props => props.theme.animations.marquee}

  /* Accessibility */
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Focus styles for accessibility */
  *:focus {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }

  /* Skip link for accessibility */
  .skip-link {
    position: absolute;
    top: -40px;
    left: 6px;
    background: ${props => props.theme.colors.primary};
    color: white;
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: ${props => props.theme.zIndex.skipLink};

    &:focus {
      top: 6px;
    }
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding-top: ${props => props.theme.components.header.height + props.theme.components.header.marqueeHeight};
`;

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('es');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
    // Here you would typically implement language switching logic
    console.log(`Language changed to: ${lang}`);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Router>
        <AppContainer>
          <a href="#main-content" className="skip-link">
            Saltar al contenido principal
          </a>
          
          <Header
            isScrolled={isScrolled}
            isMobileMenuOpen={isMobileMenuOpen}
            onMobileMenuToggle={handleMobileMenuToggle}
            currentLanguage={currentLanguage}
            onLanguageChange={handleLanguageChange}
          />

          <MainContent id="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/equipo" element={<TeamPage />} />
              <Route path="/contacto" element={<ContactPage />} />
              {/* Add more routes as needed */}
            </Routes>
          </MainContent>

          <Footer />
        </AppContainer>
      </Router>
    </ThemeProvider>
  );
};

export default App;