import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &.scrolled {
    background: rgba(0, 0, 0, 0.85);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }
`;

const MarqueeContainer = styled.div`
  background: linear-gradient(45deg, #1a5f2f, #2ecc71, #f1c40f, #e67e22);
  background-size: 300% 300%;
  color: white;
  padding: 12px 0;
  min-height: 50px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1001;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.25);
  animation: gradientBG 5s ease infinite;
  display: flex;
  align-items: center;
  overflow: hidden;

  @keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

const MarqueeContent = styled.div`
  display: flex;
  align-items: center;
  white-space: nowrap;
  animation: marquee 50s linear infinite;
  padding: 8px 0;
  font-family: 'Montserrat', 'Arial', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  width: 100%;
  min-width: max-content;

  @keyframes marquee {
    0% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
  }

  &:hover {
    animation-play-state: paused;
  }
`;

const MarqueeLogo = styled.img`
  height: 30px;
  margin: 0 20px;
  animation: logoFloat 3s ease-in-out infinite;
  filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.3));
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);

  @keyframes logoFloat {
    0%, 100% {
      transform: translateY(0) scale(1);
      filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.3));
    }
    50% {
      transform: translateY(-5px) scale(1.05);
      filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.4));
    }
  }

  &:hover {
    transform: scale(1.15) rotate(5deg);
    filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.8));
    animation-play-state: paused;
  }
`;

const HeaderInner = styled.div`
  max-width: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 50px;
  height: 60px;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  margin-right: auto;
  padding-left: 20px;

  img {
    height: 50px;
    width: auto;
    max-width: none;
    object-fit: contain;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.2));
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;

  @media (max-width: 992px) {
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 400px;
    height: 100vh;
    background: rgba(17, 145, 75, 0.98);
    backdrop-filter: blur(15px);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 1000;
    padding: 80px 20px 40px;
    box-shadow: -5px 0 30px rgba(0, 0, 0, 0.2);

    &.active {
      right: 0;
    }
  }
`;

const Menu = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2px;
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-radius: 12px;
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  @media (max-width: 992px) {
    flex-direction: column;
    width: 100%;
    gap: 15px;
    background: transparent;
    border: none;
    box-shadow: none;
    padding: 0;
  }
`;

const MenuItem = styled.li`
  position: relative;
  margin: 0;

  @media (max-width: 992px) {
    width: 100%;
  }
`;

const MenuLink = styled.a`
  color: rgba(255, 255, 255, 0.95);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  padding: 6px 14px;
  border-radius: 6px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  z-index: 1;
  display: block;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  white-space: nowrap;
  border: 1px solid transparent;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    z-index: -1;
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform: scale(0.95);
  }

  &:hover::before {
    opacity: 1;
    transform: scale(1);
  }

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
  }

  &.highlight {
    background: linear-gradient(45deg, #1a5f2f, #2ecc71, #f1c40f, #e67e22);
    background-size: 300% 300%;
    color: #fff !important;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    padding: 14px 28px;
    margin-left: 10px;
    border-radius: 50px;
    position: relative;
    overflow: hidden;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    animation: gradientBG 8s ease infinite;
    box-shadow: 0 8px 25px rgba(26, 95, 47, 0.3);
    border: none;
    cursor: pointer;
    font-size: 0.85rem;
    text-shadow: 0 1px 3px rgba(0,0,0,0.3);

    &:hover {
      transform: translateY(-3px) scale(1.03);
      box-shadow: 0 12px 30px rgba(46, 204, 113, 0.5);
      animation: gradientBG 4s ease infinite;
      filter: brightness(1.05);
    }
  }

  @media (max-width: 992px) {
    width: 100%;
    text-align: center;
    padding: 15px 20px;
    font-size: 1.1rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);

    &:hover {
      transform: translateX(10px);
    }

    &.highlight {
      margin-top: 20px;
      background: linear-gradient(45deg, #ff9a9e, #fad0c4);
      margin-left: 0;

      &:hover {
        transform: translateX(10px) scale(1.02);
      }
    }
  }
`;

const MobileMenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  width: 40px;
  height: 30px;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-end;
  cursor: pointer;
  z-index: 1001;
  padding: 5px;
  position: relative;
  color: white;

  @media (max-width: 992px) {
    display: flex;
  }
`;

const LanguageSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-left: 10px;
`;

const LanguageFlag = styled.button`
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.95);
  font-size: 0.75rem;
  font-weight: 500;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #7CDA24;
  }

  &.active {
    background: rgba(124, 218, 36, 0.2);
    color: #7CDA24;
  }
`;

interface HeaderProps {
  isScrolled?: boolean;
  isMobileMenuOpen?: boolean;
  onMobileMenuToggle?: () => void;
  currentLanguage?: string;
  onLanguageChange?: (lang: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  isScrolled = false,
  isMobileMenuOpen = false,
  onMobileMenuToggle,
  currentLanguage = 'es',
  onLanguageChange
}) => {
  return (
    <>
      <MarqueeContainer>
        <MarqueeContent>
          <span>BIENVENIDO A PETGAS MÉXICO</span>
          <MarqueeLogo 
            src="https://images.unsplash.com/photo-1662201966782-395ada85ec09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxsb2dvJTIwY29tcGFueSUyMGdyZWVuJTIwdGVjaG5vbG9neXxlbnwwfDJ8fGdyZWVufDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85" 
            alt="PETGAS Logo - Deep on Unsplash" 
          />
          <span>Transformando residuos plásticos en energía sostenible</span>
        </MarqueeContent>
      </MarqueeContainer>

      <HeaderContainer className={isScrolled ? 'scrolled' : ''}>
        <HeaderInner>
          <Logo>
            <img 
              src="https://images.unsplash.com/photo-1662201966782-395ada85ec09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxsb2dvJTIwY29tcGFueSUyMGdyZWVuJTIwdGVjaG5vbG9neXxlbnwwfDJ8fGdyZWVufDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85" 
              alt="PETGAS Logo - Deep on Unsplash" 
            />
          </Logo>

          <Nav className={isMobileMenuOpen ? 'active' : ''}>
            <Menu>
              <MenuItem>
                <MenuLink href="#inicio">INICIO</MenuLink>
              </MenuItem>
              <MenuItem>
                <MenuLink href="#equipo">EQUIPO</MenuLink>
              </MenuItem>
              <MenuItem>
                <MenuLink href="#maquinas">NUESTRAS MÁQUINAS</MenuLink>
              </MenuItem>
              <MenuItem>
                <MenuLink href="#combustibles">COMBUSTIBLES</MenuLink>
              </MenuItem>
              <MenuItem>
                <MenuLink href="#creditos">CRÉDITOS PLÁSTICOS</MenuLink>
              </MenuItem>
              <MenuItem>
                <MenuLink href="#contacto" className="highlight">CONTACTO</MenuLink>
              </MenuItem>
              <MenuItem>
                <LanguageSelector>
                  <LanguageFlag 
                    className={currentLanguage === 'es' ? 'active' : ''}
                    onClick={() => onLanguageChange?.('es')}
                  >
                    ES
                  </LanguageFlag>
                  <span style={{ color: 'rgba(255,255,255,0.5)' }}>/</span>
                  <LanguageFlag 
                    className={currentLanguage === 'en' ? 'active' : ''}
                    onClick={() => onLanguageChange?.('en')}
                  >
                    EN
                  </LanguageFlag>
                </LanguageSelector>
              </MenuItem>
            </Menu>
          </Nav>

          <MobileMenuToggle onClick={onMobileMenuToggle}>
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
          </MobileMenuToggle>
        </HeaderInner>
      </HeaderContainer>
    </>
  );
};

export default Header;