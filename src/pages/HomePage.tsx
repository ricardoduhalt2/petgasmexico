import React from 'react';
import styled from 'styled-components';
import HeroSection from '../components/HeroSection';
import { Card, CardGrid } from '../components/Card';
import { faLeaf, faLightbulb, faRecycle, faUsers, faShieldAlt, faChartLine } from '@fortawesome/free-solid-svg-icons';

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

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const SectionTitle = styled.h2`
  font-family: 'Montserrat', sans-serif;
  font-size: 2.8rem;
  color: #ffffff;
  font-weight: 800;
  margin-bottom: 15px;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);

  &::after {
    content: '';
    display: block;
    width: 100px;
    height: 4px;
    background: linear-gradient(90deg, #11914b, #7cda24);
    margin: 20px auto 0;
    border-radius: 2px;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.9);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.7;
  text-shadow: 0 1px 3px rgba(0,0,0,0.3);
`;

const StatsSection = styled(Section)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-top: 40px;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 30px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
    border-color: rgba(124, 218, 36, 0.5);
  }
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: 800;
  color: #7cda24;
  margin-bottom: 10px;
  font-family: 'Poppins', sans-serif;
`;

const StatLabel = styled.div`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
`;

const ProcessSection = styled(Section)`
  background: linear-gradient(135deg, rgba(17, 145, 75, 0.1), rgba(124, 218, 36, 0.05));
`;

const HomePage: React.FC = () => {
  return (
    <PageContainer>
      <HeroSection
        title="Transformando Residuos en Energía Limpia"
        subtitle="Pioneros en la conversión de plásticos en combustibles sostenibles para un futuro más verde"
        backgroundImage="https://images.unsplash.com/photo-1601125791528-ecf29ca06f6c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw1fHxlbnZpcm9ubWVudCUyMHRlY2hub2xvZ3klMjBncmVlbiUyMGVuZXJneXxlbnwwfDB8fGdyZWVufDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85"
        showBadge={true}
        showCTA={true}
        ctaText="Conoce Más"
        ctaHref="#proceso"
        showWave={true}
      />

      <StatsSection id="estadisticas">
        <Container>
          <SectionHeader>
            <SectionTitle>Nuestro Impacto</SectionTitle>
            <SectionSubtitle>
              Cifras que demuestran nuestro compromiso con el medio ambiente
            </SectionSubtitle>
          </SectionHeader>

          <StatsGrid>
            <StatCard>
              <StatNumber>500+</StatNumber>
              <StatLabel>Toneladas de Plástico Procesadas</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>1M+</StatNumber>
              <StatLabel>Litros de Combustible Producidos</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>85%</StatNumber>
              <StatLabel>Reducción de Emisiones CO₂</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>50+</StatNumber>
              <StatLabel>Comunidades Beneficiadas</StatLabel>
            </StatCard>
          </StatsGrid>
        </Container>
      </StatsSection>

      <ProcessSection id="proceso">
        <Container>
          <SectionHeader>
            <SectionTitle>Nuestro Proceso</SectionTitle>
            <SectionSubtitle>
              Tecnología avanzada para transformar residuos en energía limpia
            </SectionSubtitle>
          </SectionHeader>

          <CardGrid columns={3}>
            <Card
              icon={faRecycle}
              iconColor="linear-gradient(135deg, #4CAF50, #8BC34A)"
              title="Recolección y Clasificación"
              description="Recolectamos y clasificamos diferentes tipos de plásticos para optimizar el proceso de conversión."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faLightbulb}
              iconColor="linear-gradient(135deg, #FF9800, #FFC107)"
              title="Procesamiento Térmico"
              description="Utilizamos tecnología de pirólisis para descomponer los plásticos a nivel molecular."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faLeaf}
              iconColor="linear-gradient(135deg, #2196F3, #03A9F4)"
              title="Combustible Limpio"
              description="Obtenemos combustibles de alta calidad con menor impacto ambiental que los tradicionales."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
          </CardGrid>
        </Container>
      </ProcessSection>

      <Section id="valores">
        <Container>
          <SectionHeader>
            <SectionTitle>Nuestros Valores</SectionTitle>
            <SectionSubtitle>
              Los principios que guían cada una de nuestras acciones
            </SectionSubtitle>
          </SectionHeader>

          <CardGrid columns={3}>
            <Card
              icon={faLeaf}
              iconColor="linear-gradient(135deg, #4CAF50, #8BC34A)"
              title="Sostenibilidad"
              description="Comprometidos con el medio ambiente y el desarrollo sostenible en cada uno de nuestros procesos."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faLightbulb}
              iconColor="linear-gradient(135deg, #FFC107, #FF9800)"
              title="Innovación"
              description="Buscamos constantemente nuevas formas de mejorar y optimizar nuestros procesos y tecnologías."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faUsers}
              iconColor="linear-gradient(135deg, #2196F3, #03A9F4)"
              title="Trabajo en Equipo"
              description="Valoramos la colaboración y el trabajo conjunto para alcanzar nuestros objetivos comunes."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faShieldAlt}
              iconColor="linear-gradient(135deg, #F44336, #E91E63)"
              title="Calidad"
              description="Nos esforzamos por ofrecer productos y servicios de la más alta calidad a nuestros clientes."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faChartLine}
              iconColor="linear-gradient(135deg, #9C27B0, #673AB7)"
              title="Transparencia"
              description="Mantenemos comunicación abierta y honesta con todos nuestros stakeholders."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
            <Card
              icon={faRecycle}
              iconColor="linear-gradient(135deg, #00BCD4, #009688)"
              title="Responsabilidad"
              description="Asumimos la responsabilidad de nuestro impacto en el medio ambiente y la sociedad."
              variant="glass"
              titleColor="#ffffff"
              descriptionColor="rgba(255, 255, 255, 0.8)"
            />
          </CardGrid>
        </Container>
      </Section>
    </PageContainer>
  );
};

export default HomePage;