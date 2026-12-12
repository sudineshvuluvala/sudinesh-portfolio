import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

export function isEmailServiceConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

export function formatIstTimestamp(date = new Date()) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(date);
}

/**
 * Send a contact form message via EmailJS using the configured template variables:
 * name, email, title, message, time.
 */
export async function sendContactEmail(formData) {
  if (!isEmailServiceConfigured()) {
    if (import.meta.env.DEV) {
      console.error('[EmailService] Missing EmailJS environment configuration.');
    }
    const configError = new Error('Email service is not configured.');
    configError.code = 'CONFIG_MISSING';
    throw configError;
  }

  const templateParams = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    title: formData.subject.trim(),
    message: formData.message.trim(),
    time: formatIstTimestamp(new Date()),
  };

  try {
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      PUBLIC_KEY
    );

    if (response.status !== 200) {
      const statusError = new Error('Email service returned an unexpected status.');
      statusError.status = response.status;
      throw statusError;
    }

    return response;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error('[EmailService] Transmission failed:', {
        status: error?.status ?? 'network_or_client',
        text: error?.text || error?.message || 'Unknown error',
      });
    }
    throw error;
  }
}
