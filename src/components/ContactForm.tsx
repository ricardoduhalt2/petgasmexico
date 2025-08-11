import React, { useState } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const FormContainer = styled.div`
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(6px);
  padding: 30px;
`;

const FormTitle = styled.h2`
  margin: 0 0 8px;
  color: #0a4b2a;
  font-weight: 800;
  font-size: 1.8rem;
  font-family: 'Montserrat', sans-serif;
`;

const FormSubtitle = styled.p`
  margin: 0 0 25px;
  color: #4a6b57;
  line-height: 1.6;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FormLabel = styled.label`
  font-weight: 700;
  color: #0a4b2a;
  font-size: 0.9rem;
`;

const FormInput = styled.input`
  border: 1px solid #e2efe7;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 1rem;
  background: #fff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    outline: none;
    border-color: #11914B;
    box-shadow: 0 0 0 4px rgba(17, 145, 75, 0.12);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const FormSelect = styled.select`
  border: 1px solid #e2efe7;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 1rem;
  background: #fff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    outline: none;
    border-color: #11914B;
    box-shadow: 0 0 0 4px rgba(17, 145, 75, 0.12);
  }
`;

const FormTextarea = styled.textarea`
  border: 1px solid #e2efe7;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 1rem;
  background: #fff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  resize: vertical;
  min-height: 120px;

  &:focus {
    outline: none;
    border-color: #11914B;
    box-shadow: 0 0 0 4px rgba(17, 145, 75, 0.12);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 10px;

  input[type="checkbox"] {
    margin-top: 4px;
    accent-color: #11914B;
  }

  label {
    font-size: 0.9rem;
    line-height: 1.5;
    color: #4a6b57;
  }
`;

const SubmitButton = styled.button<{ isLoading?: boolean }>`
  display: inline-block;
  border: none;
  border-radius: 999px;
  padding: 15px 30px;
  cursor: pointer;
  background: linear-gradient(135deg, #11914B, #7CDA24);
  color: #fff;
  font-weight: 800;
  font-size: 1rem;
  box-shadow: 0 10px 24px rgba(17, 145, 75, 0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  margin-top: 10px;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(17, 145, 75, 0.35);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const RequiredNote = styled.p`
  color: #4a6b57;
  margin-top: 8px;
  font-size: 0.85rem;
`;

const Alert = styled.div<{ type: 'success' | 'error' }>`
  padding: 15px 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  background: ${props => props.type === 'success' ? '#d4edda' : '#f8d7da'};
  color: ${props => props.type === 'success' ? '#155724' : '#721c24'};
  border: 1px solid ${props => props.type === 'success' ? '#c3e6cb' : '#f5c6cb'};
`;

interface ContactFormProps {
  onSubmit?: (data: FormData) => Promise<void>;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  privacy: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    privacy: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAlert(null);

    try {
      if (onSubmit) {
        await onSubmit(formData);
        setAlert({ type: 'success', message: '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.' });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          privacy: false
        });
      }
    } catch (error) {
      setAlert({ type: 'error', message: 'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormContainer>
      <FormTitle>Envía un Mensaje</FormTitle>
      <FormSubtitle>
        Completa el formulario y nos pondremos en contacto contigo a la brevedad.
      </FormSubtitle>

      {alert && (
        <Alert type={alert.type}>
          {alert.message}
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <FormLabel htmlFor="name">Nombre Completo *</FormLabel>
          <FormInput
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Tu nombre completo"
          />
        </FormGroup>

        <FormGroup>
          <FormLabel htmlFor="email">Correo Electrónico *</FormLabel>
          <FormInput
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="tu@email.com"
          />
        </FormGroup>

        <FormGroup>
          <FormLabel htmlFor="phone">Teléfono</FormLabel>
          <FormInput
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+52 123 456 7890"
          />
        </FormGroup>

        <FormGroup>
          <FormLabel htmlFor="subject">Asunto *</FormLabel>
          <FormSelect
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona un asunto</option>
            <option value="cotizacion">Solicitud de Cotización</option>
            <option value="ventas">Información de Ventas</option>
            <option value="soporte">Soporte Técnico</option>
            <option value="trabajo">Bolsa de Trabajo</option>
            <option value="prensa">Prensa y Medios</option>
            <option value="otro">Otro</option>
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel htmlFor="message">Mensaje *</FormLabel>
          <FormTextarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Escribe tu mensaje aquí..."
          />
        </FormGroup>

        <CheckboxGroup>
          <input
            type="checkbox"
            id="privacy"
            name="privacy"
            checked={formData.privacy}
            onChange={handleChange}
            required
          />
          <label htmlFor="privacy">
            Acepto la <a href="#" style={{ color: '#11914B' }}>Política de Privacidad</a> *
          </label>
        </CheckboxGroup>

        <SubmitButton type="submit" disabled={isLoading} isLoading={isLoading}>
          {isLoading ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin /> Enviando...
            </>
          ) : (
            'Enviar Mensaje'
          )}
        </SubmitButton>

        <RequiredNote>* Campos obligatorios</RequiredNote>
      </Form>
    </FormContainer>
  );
};

export default ContactForm;