// Rules for the enquiry form. Used by the form and by functions/sendEmail.js,
// so the website and the server always check the same things.
export const EMPTY_ENQUIRY = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
  consent: false,
};

export const MAX_LENGTH = { name: 100, email: 200, phone: 20, company: 150, service: 100, message: 5000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-\s\d]{7,20}$/;

export function trimEnquiry(values) {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]),
  );
}

export function validateEnquiry(values) {
  const errors = {};
  if (values.name.length < 2) errors.name = 'Enter your full name.';
  if (!EMAIL.test(values.email)) errors.email = 'Enter a valid email address, like name@company.com.';
  if (!PHONE.test(values.phone) || values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Enter a phone number with country code, like +91 98xxxxxxxx.';
  }
  if (!values.service) errors.service = 'Choose what you would like help with.';
  if (values.message.length < 20) errors.message = 'Tell us a little more: at least 20 characters.';
  if (!values.consent) errors.consent = 'Please tick the box so we can use your details to reply.';
  return errors;
}
