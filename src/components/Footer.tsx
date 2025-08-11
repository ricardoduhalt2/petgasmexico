import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';

const FooterContainer = styled.footer`
  position: relative;
  overflow: hidden;
  padding: 40px 0 0;
  background: #0a1a0f;
  color: #ffffff;
`;

const FooterContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterMain = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 40px;
  padding: 40px 0 30px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
    text-align: center;
  }
`;

const FooterBrand = styled.div`
  max-width: 400px;

  img {
    height: 50px;
    width: auto;
    margin-bottom: 15px;
    display: block;
  }

  p {
    color: #a0aec0;
    font-size: 0.9rem;
    line-height: 1.5;
    margin: 10px 0 0;
  }
`;

const FooterSocial = styled.div`
  h4 {
    color: #fff;
    font-size: 0.9rem;
    font-weight: 600;
    margin: 0 0 15px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 12px;

  a {
    width: 32px;
    height: 32px;
    border-radius: 6px;
    background: rgba(255,255,255,0.05);
    color: #a0aec0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: all 0.2s ease;
    font-size: 0.9rem;

    &:hover {
      background: rgba(124, 218, 36, 0.1);
      color: #7cda24;
      transform: translateY(-2px);
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255,255,255,0.08);
  padding: 20px 0;
  margin-top: 20px;
`;

const FooterBottomContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: #718096;
  font-size: 0.8rem;
  margin: 0;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 15px;

  a {
    color: #7cda24;
    text-decoration: none;
    font-size: 0.8rem;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.8;
    }
  }
`;

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterContent>
        <FooterMain>
          <FooterBrand>
            <a href="#inicio">
              <img 
                src="https://images.unsplash.com/photo-1662201966782-395ada85ec09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxsb2dvJTIwY29tcGFueSUyMGdyZWVuJTIwdGVjaG5vbG9neXxlbnwwfDJ8fGdyZWVufDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85" 
                alt="PETGAS Logo - Deep on Unsplash" 
              />
            </a>
            <p>
              Transformando residuos en energía limpia y sostenible para un futuro mejor.
            </p>
          </FooterBrand>

          <FooterSocial>
            <h4>Conéctate</h4>
            <SocialLinks>
              <a href="https://twitter.com/petgasmx" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a href="https://instagram.com/petgasmx/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="https://www.youtube.com/@PETGASMX" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FontAwesomeIcon icon={faYoutube} />
              </a>
            </SocialLinks>
          </FooterSocial>
        </FooterMain>

        <FooterBottom>
          <FooterBottomContent>
            <Copyright>
              &copy; {currentYear} PETGAS. Todos los derechos reservados.
            </Copyright>
            <FooterLinks>
              <a href="#contacto">Contacto</a>
            </FooterLinks>
          </FooterBottomContent>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;