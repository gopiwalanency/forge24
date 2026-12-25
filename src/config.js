// Site settings. Anything left empty is hidden on the site, so nothing
// unconfirmed is ever published as fact.
export const CONFIG = {
  // Contact email. The capability profile has two spellings:
  //   forge24.media@gmail.com (cover) and forge.24media@gmail.com (contact page).
  // Confirm which is correct, then put it here.
  email: '',

  // WhatsApp number with country code, digits only, e.g. '919800000000'.
  whatsapp: '',
  whatsappMessage: "Hello FORGE24, I'd like to talk about PR and communications.",

  // Full profile URLs. Leave empty to hide.
  socials: { LinkedIn: '', Instagram: '', X: '', YouTube: '' },

  // Enquiry form delivery. The site posts to a form service. Either:
  //   Formspree: endpoint 'https://formspree.io/f/XXXXXXX', accessKey ''
  //   Web3Forms: endpoint 'https://api.web3forms.com/submit', accessKey 'your-access-key'
  // Until an endpoint is set, the form tells visitors it can't send yet. It
  // never shows a false "sent" message.
  form: { endpoint: '', accessKey: '' },
};

const waNumber = CONFIG.whatsapp.replace(/\D/g, '');
export const WHATSAPP_URL = waNumber
  ? `https://wa.me/${waNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`
  : '';
