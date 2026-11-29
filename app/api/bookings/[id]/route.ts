import { NextResponse } from "next/server";
import {
  isAdminAuthorized,
  readBookings,
  writeBookings,
  type BookingStatus,
} from "@/lib/bookings";
import { sendClientBookingApprovedEmail, sendClientBookingRejectedEmail } from "@/lib/email";

const VALID_STATUSES = new Set<BookingStatus>([
  "PENDING ADMIN CONFIRMATION",
  "CONFIRMED",
  "REJECTED",
  "COMPLETED",
]);

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  const bookings = readBookings();
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  const current = bookings[idx];
  const nextStatus = body.status as BookingStatus | undefined;
  if (nextStatus && !VALID_STATUSES.has(nextStatus)) {
    return NextResponse.json({ error: "Invalid booking status." }, { status: 400 });
  }

  const updated = {
    ...current,
    status: nextStatus ?? current.status,
    assignedDriver:
      typeof body.assignedDriver === "string"
        ? body.assignedDriver.trim() || undefined
        : current.assignedDriver,
    paymentInstructions:
      typeof body.paymentInstructions === "string"
        ? body.paymentInstructions.trim() || undefined
        : current.paymentInstructions,
    adminNotes:
      typeof body.adminNotes === "string"
        ? body.adminNotes.trim() || undefined
        : current.adminNotes,
    updatedAt: new Date().toISOString(),
  };

  bookings[idx] = updated;
  writeBookings(bookings);

  if (current.status !== "CONFIRMED" && updated.status === "CONFIRMED") {
    await sendClientBookingApprovedEmail({
      referenceNumber: updated.referenceNumber,
      vehicleName: updated.vehicleName,
      pickupLocation: updated.pickupLocation,
      dropoffLocation: updated.dropoffLocation,
      pickupDate: updated.pickupDate,
      pickupTime: updated.pickupTime,
      returnDate: updated.returnDate,
      returnTime: updated.returnTime,
      durationDays: updated.durationDays,
      customerName: updated.customer.fullName,
      customerEmail: updated.customer.email,
    });
  } else if (current.status !== "REJECTED" && updated.status === "REJECTED") {
    const origin = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
    await sendClientBookingRejectedEmail({
      referenceNumber: updated.referenceNumber,
      vehicleName: updated.vehicleName,
      pickupDate: updated.pickupDate,
      pickupTime: updated.pickupTime,
      customerName: updated.customer.fullName,
      customerEmail: updated.customer.email,
      siteUrl: origin,
    });
  }

  return NextResponse.json({ booking: updated });
}
