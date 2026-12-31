// Site settings. Anything left empty is hidden on the site, so nothing
// unconfirmed is ever published as fact.
export const CONFIG = {
  // Public contact email, shown in the menu, contact section, form messages and footer.
  email: 'forge24.media@gmail.com',

  // Office address, one entry per line in the footer. \u00a0 is a space that never breaks.
  address: ['A-1,\u00a0145, Rajlaxmi\u00a0Society,', 'Old\u00a0Padra\u00a0Road,', 'Vadodara, Gujarat'],
  addressUrl: 'https://www.google.com/maps/search/?api=1&query=Rajlaxmi+Society+Old+Padra+Road+Vadodara',

  // WhatsApp number with country code, digits only, e.g. '919800000000'.
  whatsapp: '',
  whatsappMessage: "Hello FORGE24, I'd like to talk about PR and communications.",

  // Full profile URLs. Leave empty to hide.
  socials: { LinkedIn: '', Instagram: '', X: '', YouTube: '' },
};

const waNumber = CONFIG.whatsapp.replace(/\D/g, '');
export const WHATSAPP_URL = waNumber
  ? `https://wa.me/${waNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`
  : '';
