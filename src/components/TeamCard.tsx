import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faTwitter, faGithub } from '@fortawesome/free-brands-svg-icons';

const TeamCardContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  perspective: 1000px;
  cursor: pointer;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-5px) scale(1.02);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(17, 145, 75, 0.4);
  }
`;

const TeamCardInner = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.8s;
  transform-style: preserve-3d;

  ${TeamCardContainer}:hover & {
    transform: rotateY(180deg);
  }
`;

const TeamCardSide = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
  text-align: center;
`;

const TeamCardFront = styled(TeamCardSide)`
  background: linear-gradient(135deg, #0a4b2a 0%, #11914B 50%, #0a4b2a 100%);
  background-size: 200% 200%;
  color: #ffffff;
  animation: gradientFlow 12s ease infinite;

  @keyframes gradientFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

const TeamCardBack = styled(TeamCardSide)`
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)),
              url('https://images.unsplash.com/photo-1610304979129-0d65767e3402?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBhdHRlcm4lMjBjb3Jwb3JhdGV8ZW58MHwwfHxibHVlfDE3NTQ0MjYzMzR8MA&ixlib=rb-4.1.0&q=85') center/cover;
  background-size: cover;
  background-position: center;
  color: #ffffff;
  transform: rotateY(180deg);
`;

const TeamAvatar = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  border: 3px solid rgba(255, 255, 255, 0.15);
  overflow: hidden;
  position: relative;
  z-index: 2;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  .fas, .fab {
    font-size: 3rem;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const TeamName = styled.h3`
  font-size: 1.3rem;
  margin: 20px 0 10px 0;
  color: #ffffff;
  line-height: 1.3;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.5px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
`;

const TeamPosition = styled.p`
  color: #ffc107;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 5px;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  padding-bottom: 8px;
  display: inline-block;

  &::after {
    content: '';
    position: absolute;
    width: 40px;
    height: 2px;
    background: linear-gradient(90deg, #ffc107, transparent);
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }
`;

const TeamDivision = styled.span`
  background: #11914b;
  color: white;
  padding: 3px 12px;
  border-radius: 15px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-top: 5px;
  display: inline-block;
`;

const TeamContact = styled.div`
  margin: 20px 0;

  a {
    color: #7cda24;
    text-decoration: none;
    transition: color 0.3s ease;
    display: block;
    margin: 8px 0;
    font-size: 0.9rem;

    &:hover {
      color: #ffffff;
      text-decoration: underline;
    }
  }
`;

const TeamSocial = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      background: #11914b;
      transform: translateY(-3px);
    }
  }
`;

interface TeamMember {
  name: string;
  position: string;
  division?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
}

interface TeamCardProps {
  member: TeamMember;
  className?: string;
}

const TeamCard: React.FC<TeamCardProps> = ({ member, className }) => {
  return (
    <TeamCardContainer className={className}>
      <TeamCardInner>
        <TeamCardFront>
          <TeamAvatar>
            {member.avatar ? (
              <img src={member.avatar} alt={member.name} />
            ) : (
              <FontAwesomeIcon icon={faEnvelope} />
            )}
          </TeamAvatar>
          <TeamName>{member.name}</TeamName>
          <TeamPosition>{member.position}</TeamPosition>
          {member.division && <TeamDivision>{member.division}</TeamDivision>}
        </TeamCardFront>

        <TeamCardBack>
          <TeamName>{member.name}</TeamName>
          <TeamPosition>{member.position}</TeamPosition>
          
          <TeamContact>
            {member.email && (
              <a href={`mailto:${member.email}`}>
                <FontAwesomeIcon icon={faEnvelope} /> {member.email}
              </a>
            )}
            {member.phone && (
              <a href={`tel:${member.phone}`}>
                <FontAwesomeIcon icon={faPhone} /> {member.phone}
              </a>
            )}
          </TeamContact>

          <TeamSocial>
            {member.linkedin && (
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            )}
            {member.twitter && (
              <a href={member.twitter} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faTwitter} />
              </a>
            )}
            {member.github && (
              <a href={member.github} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} />
              </a>
            )}
          </TeamSocial>
        </TeamCardBack>
      </TeamCardInner>
    </TeamCardContainer>
  );
};

export default TeamCard;
export type { TeamMember };