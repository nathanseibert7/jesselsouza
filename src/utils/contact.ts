/**
 * Pure utility functions for contact formatting, WhatsApp links, and form validation.
 */

export interface ContactFormData {
  name: string;
  phone: string;
  courseInterest: string;
  experienceLevel?: string;
  notes?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

/**
 * Strips non-digit characters from a phone number and ensures country code 55.
 */
export function sanitizePhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('55') && digits.length >= 12) {
    return digits;
  }
  return `55${digits}`;
}

/**
 * Validates the contact form fields.
 */
export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Record<string, string> = {};

  const cleanName = data.name.trim();
  if (!cleanName) {
    errors.name = 'Por favor, informe seu nome.';
  } else if (cleanName.length < 2) {
    errors.name = 'O nome deve ter pelo menos 2 caracteres.';
  }

  const cleanPhone = data.phone.replace(/\D/g, '');
  if (!cleanPhone) {
    errors.phone = 'Por favor, informe seu telefone ou WhatsApp.';
  } else if (cleanPhone.length < 10 || cleanPhone.length > 11) {
    errors.phone = 'Informe um número válido com DDD (ex: 51 99543-1799).';
  }

  if (!data.courseInterest || data.courseInterest.trim() === '') {
    errors.courseInterest = 'Por favor, selecione a modalidade de interesse.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a WhatsApp URL with a pre-composed greeting message.
 */
export function buildWhatsAppLink(
  targetPhone: string,
  data?: Partial<ContactFormData>
): string {
  const sanitizedTarget = sanitizePhoneNumber(targetPhone);
  
  if (!data || (!data.name && !data.courseInterest)) {
    const defaultMsg = encodeURIComponent(
      'Olá, Jessel! Gostaria de receber mais informações sobre as aulas de canto.'
    );
    return `https://wa.me/${sanitizedTarget}?text=${defaultMsg}`;
  }

  const lines: string[] = [
    `Olá, Jessel! Meu nome é ${data.name?.trim() || 'Visitante'}.`,
    `Tenho interesse no curso de: ${data.courseInterest || 'Canto'}.`,
  ];

  if (data.experienceLevel) {
    lines.push(`Nível de experiência: ${data.experienceLevel}.`);
  }

  if (data.notes && data.notes.trim()) {
    lines.push(`Mensagem: "${data.notes.trim()}".`);
  }

  lines.push('Poderia me informar sobre horários e valores disponíveis?');

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${sanitizedTarget}?text=${encodedText}`;
}
