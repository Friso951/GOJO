import { Resend } from "resend";

// Lazy singleton — not instantiated at build/import time
let _resend: Resend | null = null;
function getResend(): Resend {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}

export const FROM_EMAIL = "Restaurant Gojo <no-reply@restaurantgojo.nl>";

function getAdminEmail(): string {
  return process.env.ADMIN_EMAIL ?? "info@restaurantgojo.nl";
}

export async function sendReservationConfirmation({
  to,
  name,
  date,
  time,
  guests,
}: {
  to: string;
  name: string;
  date: string;
  time: string;
  guests: number;
}) {
  return getResend().emails.send({
    from: FROM_EMAIL,
    to,
    subject: "Reservation Confirmed – Restaurant Gojo",
    html: `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #faf7f2; padding: 40px;">
        <h1 style="color: #591202; font-size: 28px; margin-bottom: 8px;">Restaurant Gojo</h1>
        <p style="color: #b47413; font-size: 14px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 32px;">Ethiopian Restaurant · Leeuwarden</p>
        <h2 style="color: #1a1a1a; font-size: 20px;">Your reservation is confirmed</h2>
        <p style="color: #1a1a1a;">Dear ${name},</p>
        <p style="color: #1a1a1a;">We are delighted to welcome you at Restaurant Gojo.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 24px 0;">
          <tr><td style="padding: 8px 0; color: #b47413; font-weight: bold;">Date</td><td style="padding: 8px 0; color: #1a1a1a;">${date}</td></tr>
          <tr><td style="padding: 8px 0; color: #b47413; font-weight: bold;">Time</td><td style="padding: 8px 0; color: #1a1a1a;">${time}</td></tr>
          <tr><td style="padding: 8px 0; color: #b47413; font-weight: bold;">Guests</td><td style="padding: 8px 0; color: #1a1a1a;">${guests}</td></tr>
        </table>
        <p style="color: #1a1a1a;">📍 Weerd 22, 8911 HM Leeuwarden</p>
        <p style="color: #666; font-size: 13px; margin-top: 32px;">Need to cancel or change your reservation? Reply to this email or call us.</p>
      </div>
    `,
  });
}

export async function sendAdminReservationNotification({
  name,
  email,
  phone,
  date,
  time,
  guests,
  specialRequests,
}: {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}) {
  return getResend().emails.send({
    from: FROM_EMAIL,
    to: getAdminEmail(),
    subject: `New Reservation – ${name} – ${date} ${time}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>New Reservation Received</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 6px 0; font-weight: bold;">Name</td><td>${name}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td>${email}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td>${phone}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Date</td><td>${date}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Time</td><td>${time}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Guests</td><td>${guests}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Special Requests</td><td>${specialRequests ?? "None"}</td></tr>
        </table>
      </div>
    `,
  });
}

export async function sendContactNotification({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return getResend().emails.send({
    from: FROM_EMAIL,
    to: getAdminEmail(),
    subject: `Contact Form: ${subject}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>New Contact Message</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr />
        <p>${message.replace(/\n/g, "<br/>")}</p>
      </div>
    `,
  });
}
