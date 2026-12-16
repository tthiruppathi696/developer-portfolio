/**
 * Contact form validation and submission service.
 *
 * Separated from Contact.jsx so an email provider (e.g., EmailJS, Formspree,
 * or a custom API endpoint) can be connected later without changing UI code.
 *
 * IMPORTANT: In frontend-only mode (EMAIL_PROVIDER_CONFIGURED = false),
 * this service validates the payload honestly and informs the user that no
 * email backend is connected yet instead of pretending an email was delivered.
 */

const EMAIL_PROVIDER_CONFIGURED = false;

export function validateContactForm(fields) {
  const errors = {};
  const name = fields.name.trim();
  const email = fields.email.trim();
  const subject = fields.subject.trim();
  const message = fields.message.trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  } else if (message.length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export async function submitContactMessage(payload) {
  // Future EmailJS integration example:
  // if (EMAIL_PROVIDER_CONFIGURED) {
  //   return emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, PUBLIC_KEY);
  // }

  if (!EMAIL_PROVIDER_CONFIGURED) {
    return {
      status: 'unconfigured',
      delivered: false,
      title: 'Form validated (Frontend-only mode)',
      message:
        'No email delivery service is connected yet, so this message was not sent over the network. Connect EmailJS or a form endpoint in src/services/contactService.js when deploying, or reach out using the direct contact links.',
      payload,
    };
  }

  return {
    status: 'sent',
    delivered: true,
    title: 'Message sent',
    message: 'Thank you for reaching out. Your message has been sent successfully.',
  };
}
