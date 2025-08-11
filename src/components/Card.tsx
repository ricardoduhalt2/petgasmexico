import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

const CardContainer = styled.div<{ variant?: 'glass' | 'solid' | 'gradient' }>`
  background: ${props => {
    switch (props.variant) {
      case 'glass':
        return 'rgba(255, 255, 255, 0.1)';
      case 'gradient':
        return 'linear-gradient(135deg, rgba(17, 145, 75, 0.1), rgba(124, 218, 36, 0.1))';
      default:
        return 'white';
    }
  }};
  border: 1px solid ${props => props.variant === 'glass' ? 'rgba(255, 255, 255, 0.2)' : '#e0f0e6'};
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  backdrop-filter: ${props => props.variant === 'glass' ? 'blur(10px)' : 'none'};
  -webkit-backdrop-filter: ${props => props.variant === 'glass' ? 'blur(10px)' : 'none'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    border-color: ${props => props.variant === 'glass' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(17, 145, 75, 0.3)'};
  }
`;

const CardIcon = styled.div<{ color?: string }>`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: ${props => props.color || 'linear-gradient(135deg, #11914B, #7CDA24)'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin: 0 auto 25px;
  box-shadow: 0 8px 20px rgba(17, 145, 75, 0.3);
  transition: all 0.3s ease;

  ${CardContainer}:hover & {
    transform: scale(1.1);
    box-shadow: 0 15px 30px rgba(17, 145, 75, 0.4);
  }
`;

const CardTitle = styled.h3<{ color?: string }>`
  font-size: 1.4rem;
  color: ${props => props.color || '#0a4b2a'};
  margin-bottom: 15px;
  font-weight: 700;
  text-align: center;
  font-family: 'Montserrat', sans-serif;
`;

const CardDescription = styled.p<{ color?: string }>`
  color: ${props => props.color || '#4a6b57'};
  line-height: 1.6;
  margin: 0;
  flex-grow: 1;
  text-align: center;
  font-size: 1rem;
`;

const CardBadge = styled.span<{ color?: string }>`
  background: ${props => props.color || '#11914b'};
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-top: 15px;
  display: inline-block;
  align-self: center;
`;

const CardGrid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin: 40px 0;

  @media (min-width: 1200px) {
    grid-template-columns: repeat(${props => props.columns || 3}, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

interface CardProps {
  icon?: IconDefinition;
  iconColor?: string;
  title: string;
  description: string;
  badge?: string;
  badgeColor?: string;
  variant?: 'glass' | 'solid' | 'gradient';
  titleColor?: string;
  descriptionColor?: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  icon,
  iconColor,
  title,
  description,
  badge,
  badgeColor,
  variant = 'solid',
  titleColor,
  descriptionColor,
  className
}) => {
  return (
    <CardContainer variant={variant} className={className}>
      {icon && (
        <CardIcon color={iconColor}>
          <FontAwesomeIcon icon={icon} />
        </CardIcon>
      )}
      <CardTitle color={titleColor}>{title}</CardTitle>
      <CardDescription color={descriptionColor}>{description}</CardDescription>
      {badge && (
        <CardBadge color={badgeColor}>{badge}</CardBadge>
      )}
    </CardContainer>
  );
};

export { Card, CardGrid };
export default Card;