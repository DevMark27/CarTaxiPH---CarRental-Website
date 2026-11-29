import { readBookings, writeBookings } from "@/lib/bookings";
import {
  sendClientBookingApprovedEmail,
  sendOwnerBookingAcceptedEmail,
  verifyBookingAcceptToken,
} from "@/lib/email";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHtmlPage(title: string, heading: string, message: string, isError = false) {
  const accent = isError ? "#DC2626" : "#16A34A";
  return new Response(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)} — CarTaxi PH</title>
</head>
<body style="margin:0;padding:40px 16px;font-family:Arial,Helvetica,sans-serif;background:#f4f4f5;color:#18181b;">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.06);">
    <div style="background:#151515;color:#ffffff;padding:20px 24px;">
      <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${accent};font-weight:700;">CarTaxi PH Admin Action</p>
      <h1 style="margin:6px 0 0;font-size:20px;">${escapeHtml(heading)}</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">${escapeHtml(message)}</p>
      <a href="/admin" style="display:inline-block;background:#2563EB;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:10px 18px;border-radius:999px;">Go to Admin Dashboard</a>
    </div>
  </div>
</body>
</html>`,
    {
      status: isError ? 400 : 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    },
  );
}

function renderConfirmPage(params: {
  id: string;
  token: string;
  referenceNumber: string;
  customerName: string;
  vehicleName: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
}) {
  const actionUrl = `/api/bookings/${encodeURIComponent(params.id)}/accept`;
  return new Response(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Confirm Booking Acceptance — CarTaxi PH</title>
</head>
<body style="margin:0;padding:40px 16px;font-family:Arial,Helvetica,sans-serif;background:#f4f4f5;color:#18181b;">
  <div style="max-width:540px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.06);">
    <div style="background:#151515;color:#ffffff;padding:22px 24px;">
      <p style="margin:0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#a1a1aa;font-weight:700;">Confirmation Required</p>
      <h1 style="margin:6px 0 0;font-size:20px;">Accept this booking request?</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#27272a;">
        Please confirm that you want to accept this reservation. Once confirmed, a confirmation email will be sent to the client.
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:22px;background:#fafafa;border:1px solid #e4e4e7;border-radius:8px;">
        <tr><td style="padding:9px 14px;color:#71717a;width:130px;">Reference</td><td style="padding:9px 14px;font-weight:600;">${escapeHtml(params.referenceNumber)}</td></tr>
        <tr><td style="padding:9px 14px;color:#71717a;border-top:1px solid #e4e4e7;">Client</td><td style="padding:9px 14px;border-top:1px solid #e4e4e7;font-weight:600;">${escapeHtml(params.customerName)}</td></tr>
        <tr><td style="padding:9px 14px;color:#71717a;border-top:1px solid #e4e4e7;">Vehicle</td><td style="padding:9px 14px;border-top:1px solid #e4e4e7;">${escapeHtml(params.vehicleName)}</td></tr>
        <tr><td style="padding:9px 14px;color:#71717a;border-top:1px solid #e4e4e7;">Route</td><td style="padding:9px 14px;border-top:1px solid #e4e4e7;">${escapeHtml(params.pickupLocation)} &rarr; ${escapeHtml(params.dropoffLocation)}</td></tr>
        <tr><td style="padding:9px 14px;color:#71717a;border-top:1px solid #e4e4e7;">Schedule</td><td style="padding:9px 14px;border-top:1px solid #e4e4e7;">${escapeHtml(params.pickupDate)} at ${escapeHtml(params.pickupTime)}</td></tr>
      </table>

      <form method="POST" action="${escapeHtml(actionUrl)}" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <input type="hidden" name="token" value="${escapeHtml(params.token)}" />
        <button type="submit" style="cursor:pointer;border:none;background:#2563EB;color:#ffffff;font-size:14px;font-weight:700;padding:12px 24px;border-radius:999px;">
          Yes, Accept Booking
        </button>
        <a href="/admin" style="display:inline-block;border:1px solid #d4d4d8;background:#ffffff;color:#18181b;text-decoration:none;font-size:13px;font-weight:600;padding:11px 20px;border-radius:999px;">
          Cancel
        </a>
      </form>
    </div>
  </div>
</body>
</html>`,
    {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    },
  );
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const url = new URL(request.url);
  const token = url.searchParams.get("token") || "";

  const verified = verifyBookingAcceptToken(id, token);
  if (!verified) {
    return renderHtmlPage(
      "Invalid Link",
      "Invalid or Expired Approval Link",
      "This booking approval link is invalid or has expired. Please review the booking in the Admin Dashboard.",
      true,
    );
  }

  const bookings = readBookings();
  const current = bookings.find((b) => b.id === id);

  if (current?.status === "CONFIRMED") {
    return renderHtmlPage(
      "Already Accepted",
      "Booking Already Confirmed",
      `Reservation ${current.referenceNumber} for ${current.customer.fullName} was already confirmed.`,
    );
  }
  if (current?.status === "REJECTED") {
    return renderHtmlPage(
      "Booking Rejected",
      "Booking Was Previously Rejected",
      `Reservation ${current.referenceNumber} is currently marked as REJECTED. Update it in the Admin Dashboard if needed.`,
      true,
    );
  }

  return renderConfirmPage({
    id,
    token,
    referenceNumber: current?.referenceNumber ?? verified.ref,
    customerName: current?.customer.fullName ?? verified.name,
    vehicleName: current?.vehicleName ?? verified.vehicle,
    pickupLocation: current?.pickupLocation ?? verified.pickupLoc,
    dropoffLocation: current?.dropoffLocation ?? verified.dropoffLoc,
    pickupDate: current?.pickupDate ?? verified.pickupDate,
    pickupTime: current?.pickupTime ?? verified.pickupTime,
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const url = new URL(request.url);
  let token = url.searchParams.get("token") || "";
  if (!token) {
    try {
      const formData = await request.formData();
      token = String(formData.get("token") || "");
    } catch {
      token = "";
    }
  }

  const verified = verifyBookingAcceptToken(id, token);
  if (!verified) {
    return renderHtmlPage(
      "Invalid Link",
      "Invalid or Expired Approval Link",
      "This booking approval link is invalid or has expired. Please review the booking in the Admin Dashboard.",
      true,
    );
  }

  let referenceNumber = verified.ref;
  let vehicleName = verified.vehicle;
  let vehicleCategory: string | undefined;
  let arrangement: string | undefined;
  let pickupLocation = verified.pickupLoc;
  let pickupAddress: string | undefined;
  let dropoffLocation = verified.dropoffLoc;
  let pickupDate = verified.pickupDate;
  let pickupTime = verified.pickupTime;
  let returnDate = verified.returnDate;
  let returnTime = verified.returnTime;
  let durationDays = verified.days;
  let estimatedTotal: number | undefined;
  let customerName = verified.name;
  let customerEmail = verified.email;
  let customerMobile: string | undefined;

  const bookings = readBookings();
  const idx = bookings.findIndex((b) => b.id === id);

  if (idx !== -1) {
    const current = bookings[idx];
    if (current.status === "CONFIRMED") {
      return renderHtmlPage(
        "Already Accepted",
        "Booking Already Confirmed",
        `Reservation ${current.referenceNumber} for ${current.customer.fullName} was already confirmed.`,
      );
    }
    if (current.status === "REJECTED") {
      return renderHtmlPage(
        "Booking Rejected",
        "Booking Was Previously Rejected",
        `Reservation ${current.referenceNumber} is currently marked as REJECTED. Update it in the Admin Dashboard if needed.`,
        true,
      );
    }

    bookings[idx] = {
      ...current,
      status: "CONFIRMED",
      updatedAt: new Date().toISOString(),
    };
    writeBookings(bookings);

    referenceNumber = current.referenceNumber;
    vehicleName = current.vehicleName;
    vehicleCategory = current.vehicleCategory;
    arrangement = current.arrangement;
    pickupLocation = current.pickupLocation;
    pickupAddress = current.pickupAddress;
    dropoffLocation = current.dropoffLocation;
    pickupDate = current.pickupDate;
    pickupTime = current.pickupTime;
    returnDate = current.returnDate;
    returnTime = current.returnTime;
    durationDays = current.durationDays;
    estimatedTotal = current.estimatedTotal;
    customerName = current.customer.fullName;
    customerEmail = current.customer.email;
    customerMobile = current.customer.mobile;
  }

  const emailResult = await sendClientBookingApprovedEmail({
    referenceNumber,
    vehicleName,
    pickupLocation,
    dropoffLocation,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    durationDays,
    customerName,
    customerEmail,
  });

  await sendOwnerBookingAcceptedEmail({
    referenceNumber,
    customerName,
    customerEmail,
    customerMobile,
    vehicleName,
    vehicleCategory,
    arrangement,
    pickupLocation,
    pickupAddress,
    dropoffLocation,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    estimatedTotal,
  });

  if (!emailResult.ok) {
    return renderHtmlPage(
      "Booking Accepted (Email Warning)",
      "Booking Accepted — Client Email Not Sent",
      `Reservation ${referenceNumber} has been accepted, but the confirmation email to ${customerEmail} could not be sent (${emailResult.error || "check RESEND_API_KEY / verified sender domain"}).`,
      true,
    );
  }

  return renderHtmlPage(
    "Booking Accepted",
    "Booking Accepted & Client Notified!",
    `Reservation ${referenceNumber} for ${customerName} (${vehicleName}) is now CONFIRMED, and an approval email has been sent to ${customerEmail}.`,
  );
}
