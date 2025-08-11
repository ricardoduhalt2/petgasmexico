import React from 'react';
import styled from 'styled-components';
import HeroSection from '../components/HeroSection';
import ContactForm from '../components/ContactForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';
import { faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';

const PageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a4b2a 0%, #11914B 50%, #0a4b2a 100%);
  background-attachment: fixed;
`;

const Section = styled.section<{ background?: string }>`
  padding: 80px 0;
  position: relative;
  background: ${props => props.background || 'transparent'};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 40px;
  align-items: start;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const ContactInfo = styled.div`
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(6px);
  padding: 30px;
`;

const InfoTitle = styled.h2`
  margin: 0 0 8px;
  color: #0a4b2a;
  font-weight: 800;
  font-size: 1.8rem;
  font-family: 'Montserrat', sans-serif;
`;

const InfoSubtitle = styled.p`
  margin: 0 0 30px;
  color: #4a6b57;
  line-height: 1.6;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 20px;
  border: 1px solid rgba(10, 75, 42, 0.08);
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
  }
`;

const InfoIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #11914B, #7CDA24);
  color: #fff;
  box-shadow: 0 6px 14px rgba(17, 145, 75, 0.25);
  flex-shrink: 0;
  font-size: 1.1rem;
`;

const InfoContent = styled.div`
  flex: 1;

  h3 {
    margin: 0 0 5px;
    color: #0a4b2a;
    font-weight: 700;
    font-size: 1rem;
  }

  p, a {
    margin: 0;
    color: #4a6b57;
    font-size: 0.9rem;
    line-height: 1.4;
    text-decoration: none;

    &:hover {
      color: #11914B;
    }
  }
`;

const SocialSection = styled.div`
  border-top: 1px solid rgba(10, 75, 42, 0.1);
  padding-top: 25px;
  margin-top: 25px;

  h3 {
    margin: 0 0 15px;
    color: #0a4b2a;
    font-weight: 700;
    font-size: 1.1rem;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 12px;

  a {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: rgba(17, 145, 75, 0.1);
    color: #11914B;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: all 0.3s ease;
    font-size: 1.1rem;

    &:hover {
      background: #11914B;
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(17, 145, 75, 0.3);
    }
  }
`;

const WhatsAppButton = styled.a`
  position: fixed;
  bottom: 30px;
  left: 30px;
  width: 60px;
  height: 60px;
  background: #25D366;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 8px 25px rgba(37, 211, 102, 0.6);
  }

  &::after {
    content: '¡Hola! ¿En qué podemos ayudarte?';
    position: absolute;
    left: calc(100% + 15px);
    top: 50%;
    transform: translateY(-50%);
    background: white;
    color: #333;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 500;
    white-space: nowrap;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    z-index: 10000;

    &::before {
      content: '';
      position: absolute;
      right: 100%;
      top: 50%;
      transform: translateY(-50%);
      border: 8px solid transparent;
      border-right-color: white;
    }
  }

  &:hover::after {
    opacity: 1;
    visibility: visible;
    left: calc(100% + 10px);
  }

  @media (max-width: 768px) {
    bottom: 20px;
    left: 20px;
    width: 55px;
    height: 55px;
    font-size: 1.3rem;

    &::after {
      display: none;
    }
  }
`;

const ContactPage: React.FC = () => {
  const handleFormSubmit = async (formData: any) => {
    // Simulate form submission
    console.log('Form submitted:', formData);
    
    // Here you would typically send the data to your backend
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // For demo purposes, we'll just log the data
    return Promise.resolve();
  };

  return (
    <PageContainer>
      <HeroSection
        title="Contáctanos"
        subtitle="Estamos aquí para responder tus preguntas y ayudarte con lo que necesites"
        backgroundImage="https://images.unsplash.com/photo-1601125791528-ecf29ca06f6c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxlbnZpcm9ubWVudCUyMHRlY2hub2xvZ3klMjBncmVlbiUyMGVuZXJneXxlbnwwfDB8fGdyZWVufDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85"
        showBadge={true}
        showCTA={true}
        ctaText="Escríbenos"
        ctaHref="#contacto"
        showWave={true}
      />

      <Section id="contacto" background="rgba(247, 251, 248, 0.1)">
        <Container>
          <ContactGrid>
            <ContactInfo>
              <InfoTitle>Información de Contacto</InfoTitle>
              <InfoSubtitle>
                Ponte en contacto con nosotros a través de cualquiera de estos medios
              </InfoSubtitle>

              <InfoGrid>
                <InfoItem>
                  <InfoIcon>
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                  </InfoIcon>
                  <InfoContent>
                    <h3>Dirección</h3>
                    <p>Ciudad de México, México</p>
                  </InfoContent>
                </InfoItem>

                <InfoItem>
                  <InfoIcon>
                    <FontAwesomeIcon icon={faPhone} />
                  </InfoIcon>
                  <InfoContent>
                    <h3>Teléfono</h3>
                    <a href="tel:+522295484549">+52 229 548 4549</a>
                  </InfoContent>
                </InfoItem>

                <InfoItem>
                  <InfoIcon>
                    <FontAwesomeIcon icon={faEnvelope} />
                  </InfoIcon>
                  <InfoContent>
                    <h3>Correo Electrónico</h3>
                    <a href="mailto:contacto@petgas.com.mx">contacto@petgas.com.mx</a>
                  </InfoContent>
                </InfoItem>

                <InfoItem>
                  <InfoIcon>
                    <FontAwesomeIcon icon={faClock} />
                  </InfoIcon>
                  <InfoContent>
                    <h3>Horario de Atención</h3>
                    <p>Lunes a Viernes: 9:00 AM - 6:00 PM<br />Sábados: 9:00 AM - 2:00 PM</p>
                  </InfoContent>
                </InfoItem>
              </InfoGrid>

              <SocialSection>
                <h3>Síguenos en Redes Sociales</h3>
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
              </SocialSection>
            </ContactInfo>

            <ContactForm onSubmit={handleFormSubmit} />
          </ContactGrid>
        </Container>
      </Section>

      <WhatsAppButton 
        href="https://wa.me/522295484549" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Chatea con nosotros por WhatsApp"
      >
        <FontAwesomeIcon icon={faPhone} />
      </WhatsAppButton>
    </PageContainer>
  );
};

export default ContactPage;