import {
  createBookingActionToken,
  verifyBookingActionToken,
  type BookingEmailSummary,
} from "@/lib/email-tokens";
import {
  buildClientBookingApprovedEmail,
  buildClientBookingReceivedEmail,
  buildClientBookingRejectedEmail,
  buildOwnerBookingAcceptedEmail,
  buildOwnerBookingRequestEmail,
  type OwnerBookingAcceptedEmailParams,
} from "@/lib/email-templates";

const DEFAULT_OWNER_EMAILS = [
  "sanjorjomarkangelo020727@gmail.com",
  "Cartaxiph@gmail.com",
];

function parseOwnerEmails(): string[] {
  const fromEnv = (process.env.OWNER_EMAIL || "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  const merged: string[] = [];
  const seen = new Set<string>();
  for (const email of [...fromEnv, ...DEFAULT_OWNER_EMAILS]) {
    const key = email.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(email);
    }
  }
  return merged;
}

export const OWNER_EMAILS = parseOwnerEmails();
export const OWNER_EMAIL = OWNER_EMAILS[0];
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "CarTaxi PH <onboarding@resend.dev>";

export { verifyBookingActionToken, type BookingEmailSummary };

export function verifyBookingAcceptToken(bookingId: string, token: string) {
  return verifyBookingActionToken(bookingId, token, "accept");
}

async function sendResendEmail(params: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set; skipping email send to", params.to);
    return { ok: false, error: "RESEND_API_KEY is not configured." };
  }

  const recipients = Array.isArray(params.to) ? params.to : [params.to];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: recipients,
        subject: params.subject,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend API error:", res.status, errText);
      return { ok: false, error: errText };
    }

    return { ok: true };
  } catch (err) {
    console.error("Failed to call Resend API:", err);
    return { ok: false, error: err instanceof Error ? err.message : "Unknown email error" };
  }
}

export async function sendOwnerBookingNotification(
  booking: BookingEmailSummary,
  baseUrl: string,
): Promise<{ ok: boolean; error?: string }> {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const acceptToken = createBookingActionToken(booking, "accept");
  const rejectToken = createBookingActionToken(booking, "reject");
  const encodedId = encodeURIComponent(booking.id);

  const acceptUrl = `${cleanBase}/api/bookings/${encodedId}/accept?token=${encodeURIComponent(acceptToken)}`;
  const rejectUrl = `${cleanBase}/api/bookings/${encodedId}/reject?token=${encodeURIComponent(rejectToken)}`;
  const adminUrl = `${cleanBase}/admin`;

  const { subject, html } = buildOwnerBookingRequestEmail({
    booking,
    acceptUrl,
    rejectUrl,
    adminUrl,
  });

  return sendResendEmail({
    to: OWNER_EMAILS,
    subject,
    html,
    replyTo: booking.customer.email,
  });
}

export async function sendClientBookingReceivedEmail(params: {
  referenceNumber: string;
  vehicleName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  customerName: string;
  customerEmail: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, html } = buildClientBookingReceivedEmail(params);
  return sendResendEmail({
    to: params.customerEmail,
    subject,
    html,
    replyTo: OWNER_EMAIL,
  });
}

export async function sendClientBookingApprovedEmail(params: {
  referenceNumber: string;
  vehicleName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  durationDays: number;
  customerName: string;
  customerEmail: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, html } = buildClientBookingApprovedEmail(params);
  return sendResendEmail({
    to: params.customerEmail,
    subject,
    html,
    replyTo: OWNER_EMAIL,
  });
}

export async function sendClientBookingRejectedEmail(params: {
  referenceNumber: string;
  vehicleName: string;
  pickupDate: string;
  pickupTime: string;
  customerName: string;
  customerEmail: string;
  siteUrl: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { subject, html } = buildClientBookingRejectedEmail(params);
  return sendResendEmail({
    to: params.customerEmail,
    subject,
    html,
    replyTo: OWNER_EMAIL,
  });
}

export async function sendOwnerBookingAcceptedEmail(
  params: OwnerBookingAcceptedEmailParams,
): Promise<{ ok: boolean; error?: string }> {
  const { subject, html } = buildOwnerBookingAcceptedEmail(params);
  return sendResendEmail({
    to: OWNER_EMAILS,
    subject,
    html,
    replyTo: params.customerEmail,
  });
}
