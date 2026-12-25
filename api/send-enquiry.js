import { emailIsSetUp, sendEmail } from '../functions/sendEmail.js';
import { MAX_LENGTH, trimEnquiry, validateEnquiry } from '../src/lib/enquiry.js';

// The address the Contact page form posts to: /api/send-enquiry.
// Vercel only runs functions from this "api" folder; the email itself is
// written and sent by functions/sendEmail.js.

const reply = (status, error) => Response.json(error ? { error } : { ok: true }, { status });

const sameSite = (request) => {
  const origin = request.headers.get('origin');
  return URL.canParse(origin) && new URL(origin).host === request.headers.get('host');
};

// Temporary: says which setting name the site cannot find. Never includes a value
// or any other name found in Vercel. Remove once enquiries arrive.
const settingState = (name) => {
  if (name in process.env) return process.env[name].trim() ? 'found' : 'empty';
  const letters = (text) => text.toUpperCase().replace(/[^A-Z]/g, '');
  const misspelled = Object.keys(process.env).some((key) => letters(key) === letters(name));
  return misspelled ? 'name misspelled' : 'not found';
};
const settingsReport = () => ({
  environment: process.env.VERCEL_ENV ?? 'local',
  EMAIL_USER: settingState('EMAIL_USER'),
  EMAIL_APP_PASSWORD: settingState('EMAIL_APP_PASSWORD'),
});

export async function POST(request) {
  if (!sameSite(request)) return reply(403, 'wrong-site');

  let body;
  try {
    body = await request.json();
  } catch {
    return reply(400, 'invalid');
  }
  // "website" is a hidden field that only spam bots fill in.
  if (!body || typeof body !== 'object' || body.website) return reply(400, 'invalid');

  const enquiry = trimEnquiry({
    ...Object.fromEntries(Object.keys(MAX_LENGTH).map((key) => [key, String(body[key] ?? '')])),
    consent: body.consent === true,
  });
  const tooLong = Object.keys(MAX_LENGTH).some((key) => enquiry[key].length > MAX_LENGTH[key]);
  if (tooLong || Object.keys(validateEnquiry(enquiry)).length) return reply(400, 'invalid');

  if (!emailIsSetUp()) {
    return Response.json({ error: 'not-set-up', settings: settingsReport() }, { status: 503 });
  }

  try {
    await sendEmail(enquiry);
  } catch (error) {
    // Seen in Vercel > Logs. Leaves out the visitor's details on purpose.
    console.error('Enquiry email failed:', error.code, error.responseCode);
    return reply(502, 'not-sent');
  }
  return reply(200);
}
