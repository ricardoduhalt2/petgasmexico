import React from 'react';
import styled from 'styled-components';

const HeroContainer = styled.section<{ backgroundImage?: string }>`
  position: relative;
  min-height: 70vh;
  display: flex;
  align-items: center;
  color: #fff;
  overflow: hidden;
  margin-top: 110px;
  background: ${props => props.backgroundImage 
    ? `linear-gradient(135deg, rgba(10,75,42,.75) 0%, rgba(17,145,75,.75) 40%, rgba(124,218,36,.75) 100%), url(${props.backgroundImage}) center/cover no-repeat`
    : 'linear-gradient(135deg, #0a4b2a 0%, #11914B 50%, #0a4b2a 100%)'
  };
`;

const HeroBackground = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
`;

const HeroBackgroundLayer = styled.div<{ delay?: number }>`
  position: absolute;
  inset: -10%;
  opacity: 0.25;
  transform: scale(1.1);
  filter: saturate(1.05) contrast(1.05);
  animation: heroDrift 40s linear infinite;
  animation-delay: ${props => props.delay || 0}s;

  @keyframes heroDrift {
    0%, 100% { transform: translate3d(0,0,0) scale(1.1); }
    50% { transform: translate3d(0,-10px,0) scale(1.12); }
  }
`;

const HeroGradient = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(135deg, rgba(10,75,42,.75) 0%, rgba(17,145,75,.75) 40%, rgba(124,218,36,.75) 100%);
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const HeroBadge = styled.div`
  width: 140px;
  height: 140px;
  margin: 0 auto 14px;
  position: relative;
  filter: drop-shadow(0 6px 18px rgba(0,0,0,.25));
  animation: float 6s ease-in-out infinite;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  .pulse {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    box-shadow: 0 0 0 0 rgba(124,218,36, .5);
    animation: pulseRing 2.8s infinite;
  }

  @keyframes pulseRing {
    0% { box-shadow: 0 0 0 0 rgba(124,218,36,.55); }
    70% { box-shadow: 0 0 0 25px rgba(124,218,36,0); }
    100% { box-shadow: 0 0 0 0 rgba(124,218,36,0); }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
`;

const HeroTitle = styled.h1`
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2.2rem, 3.5vw, 3.2rem);
  font-weight: 800;
  margin: 6px 0 10px;
  text-shadow: 0 2px 10px rgba(0,0,0,.25);
  color: white;
`;

const HeroSubtitle = styled.p`
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  opacity: 0.95;
  margin: 0 auto 18px;
  max-width: 760px;
  line-height: 1.6;
  text-shadow: 0 1px 4px rgba(0,0,0,.25);
  color: white;
`;

const HeroCTA = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #0a4b2a;
  background: #fff;
  border-radius: 999px;
  padding: 10px 18px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(0,0,0,.2);
  transition: transform .25s ease, box-shadow .25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(0,0,0,.28);
  }
`;

const HeroWave = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  color: #fff;
  z-index: 2;

  svg {
    width: 100%;
    height: 60px;
    fill: currentColor;
  }
`;

interface HeroSectionProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  showBadge?: boolean;
  showCTA?: boolean;
  ctaText?: string;
  ctaHref?: string;
  showWave?: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  backgroundImage,
  showBadge = true,
  showCTA = false,
  ctaText = "Escríbenos",
  ctaHref = "#contacto",
  showWave = false
}) => {
  return (
    <HeroContainer backgroundImage={backgroundImage}>
      <HeroBackground>
        <HeroBackgroundLayer delay={0} />
        <HeroBackgroundLayer delay={1} />
        <HeroBackgroundLayer delay={2} />
      </HeroBackground>
      <HeroGradient />
      
      <HeroContent>
        {showBadge && (
          <HeroBadge>
            <img 
              src="https://images.unsplash.com/photo-1662201966782-395ada85ec09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxsb2dvJTIwY29tcGFueSUyMGdyZWVuJTIwdGVjaG5vbG9neXxlbnwwfDJ8fGdyZWVufDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85" 
              alt="PETGAS Logo - Deep on Unsplash" 
            />
            <span className="pulse"></span>
          </HeroBadge>
        )}
        
        <HeroTitle>{title}</HeroTitle>
        <HeroSubtitle>{subtitle}</HeroSubtitle>
        
        {showCTA && (
          <HeroCTA href={ctaHref}>
            <span>{ctaText}</span>
            <i className="fas fa-arrow-down"></i>
          </HeroCTA>
        )}
      </HeroContent>

      {showWave && (
        <HeroWave>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,64L60,69.3C120,75,240,85,360,85.3C480,85,600,75,720,58.7C840,43,960,21,1080,16C1200,11,1320,21,1380,26.7L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z" fill="currentColor" opacity="0.9"></path>
          </svg>
        </HeroWave>
      )}
    </HeroContainer>
  );
};

export default HeroSection;