import nodemailer from 'nodemailer';

// Emails an enquiry from the Contact page form to the FORGE24 inbox.
//
// Private settings, kept in Vercel and never in this code (see README.md):
//   EMAIL_USER          the Gmail address that sends the email
//   EMAIL_APP_PASSWORD  that account's Google "app password"
//   EMAIL_TO            who receives enquiries (optional, EMAIL_USER if empty)

export const emailIsSetUp = () => Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD);

function gmail() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      // Google shows app passwords with spaces in them.
      pass: process.env.EMAIL_APP_PASSWORD.replace(/\s/g, ''),
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
}

const oneLine = (text) => text.replace(/\s+/g, ' ');

export async function sendEmail(enquiry, transport = gmail()) {
  const name = oneLine(enquiry.name);
  const service = oneLine(enquiry.service);

  await transport.sendMail({
    from: { name: 'FORGE24 Website', address: process.env.EMAIL_USER },
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    // Pressing "Reply" in Gmail answers the visitor.
    replyTo: { name, address: enquiry.email },
    subject: `New enquiry: ${service} (${name})`,
    text: [
      'New enquiry from the FORGE24 website',
      '',
      `Name: ${name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${oneLine(enquiry.phone)}`,
      `Company / Brand: ${oneLine(enquiry.company) || 'Not given'}`,
      `Needs help with: ${service}`,
      'Consent: Given on the website form',
      '',
      'Message:',
      enquiry.message,
    ].join('\n'),
  });
}
