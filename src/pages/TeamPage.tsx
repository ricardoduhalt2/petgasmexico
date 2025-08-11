import React from 'react';
import styled from 'styled-components';
import HeroSection from '../components/HeroSection';
import TeamCard, { TeamMember } from '../components/TeamCard';
import { Card, CardGrid } from '../components/Card';
import { faLeaf, faLightbulb, faUsers, faShieldAlt } from '@fortawesome/free-solid-svg-icons';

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

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-top: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const ValuesSection = styled(Section)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const TeamPage: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      name: "Daniel Rodríguez Gutiérrez",
      position: "Director General",
      division: "Dirección General",
      avatar: "https://i.pravatar.cc/150?img=1",
      email: "drg@petgas.com.mx",
      phone: "+52 55 1234 5678",
      linkedin: "https://linkedin.com/in/daniel-rodriguez"
    },
    {
      name: "José de Jesús Escoto Romero",
      position: "Director Comercial",
      division: "Área Comercial",
      avatar: "https://i.pravatar.cc/150?img=2",
      email: "jescoto@petgas.com.mx",
      linkedin: "https://linkedin.com/in/jose-escoto"
    },
    {
      name: "Jesús Manuel Escoto Faces",
      position: "Director de Mercadotecnia y Vinculación Global",
      division: "Vinculación Global",
      avatar: "https://i.pravatar.cc/150?img=3",
      email: "jef@petgas.com.mx",
      linkedin: "https://linkedin.com/in/jesus-escoto"
    },
    {
      name: "Andoni Álvarez Heiling",
      position: "Director Jurídico",
      division: "Área Legal",
      avatar: "https://i.pravatar.cc/150?img=4",
      email: "legal@petgas.com.mx",
      linkedin: "https://linkedin.com/in/andoni-alvarez"
    },
    {
      name: "Diego Escoto Yunes",
      position: "Director de Desarrollo Global",
      division: "Vinculación Global",
      avatar: "https://i.pravatar.cc/150?img=5",
      email: "descoto@petgas.com.mx",
      linkedin: "https://linkedin.com/in/diego-escoto"
    },
    {
      name: "Fabio Baca Padilla",
      position: "Director Desarrollo Tecnológico",
      division: "Tecnología",
      avatar: "https://i.pravatar.cc/150?img=6",
      email: "fbaca@petgas.com.mx",
      github: "https://github.com/fabio-baca",
      linkedin: "https://linkedin.com/in/fabio-baca"
    },
    {
      name: "Lic. Carlos Oscar Parraguirre Diaz",
      position: "CIO",
      division: "Chief Information Officer",
      avatar: "https://i.pravatar.cc/150?img=7",
      email: "copd@petgas.com.mx",
      phone: "+52 2292202548",
      linkedin: "https://linkedin.com/in/carlos-parraguirre"
    },
    {
      name: "Kathia Liahut Lopez",
      position: "Responsable Área Química",
      division: "Investigación",
      avatar: "https://i.pravatar.cc/150?img=8",
      email: "quimica@petgas.com.mx",
      phone: "+52 55 1234 5683",
      linkedin: "https://linkedin.com/in/kathia-liahut"
    },
    {
      name: "Christopher Trapp",
      position: "Miembro del consejo",
      division: "Consejo Directivo",
      email: "christopher.trapp@petgas.com.mx",
      phone: "+52 55 1234 5686",
      linkedin: "https://linkedin.com/in/christopher-trapp"
    }
  ];

  return (
    <PageContainer>
      <HeroSection
        title="Directivos de PETGAS"
        subtitle="Conoce al equipo directivo que lidera nuestra misión de transformar residuos plásticos en energía limpia y sostenible"
        backgroundImage="https://images.unsplash.com/photo-1610304979129-0d65767e3402?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBhdHRlcm4lMjBjb3Jwb3JhdGV8ZW58MHwwfHxibHVlfDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85"
        showBadge={true}
        showWave={true}
      />

      <Section id="equipo">
        <Container>
          <SectionHeader>
            <SectionTitle>Nuestro Equipo</SectionTitle>
            <SectionSubtitle>
              Profesionales comprometidos con la innovación y la sostenibilidad
            </SectionSubtitle>
          </SectionHeader>

          <TeamGrid>
            {teamMembers.map((member, index) => (
              <TeamCard key={index} member={member} />
            ))}
          </TeamGrid>
        </Container>
      </Section>

      <ValuesSection id="valores">
        <Container>
          <SectionHeader>
            <SectionTitle>Nuestros Valores</SectionTitle>
            <SectionSubtitle>
              En PETGAS nos regimos por principios fundamentales que guían cada una de nuestras acciones
            </SectionSubtitle>
          </SectionHeader>

          <CardGrid columns={4}>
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
          </CardGrid>
        </Container>
      </ValuesSection>
    </PageContainer>
  );
};

export default TeamPage;