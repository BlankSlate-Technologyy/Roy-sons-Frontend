import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import CompanyContact from "@/lib/models/CompanyContact";
import {
  parseJsonBody,
  sanitizeText,
  isValidEmail,
  sanitizeAdditionalFields,
  checkRateLimit,
  formatApiError,
} from "@/lib/api-utils";

export async function GET() {
  return NextResponse.json({
    success: true,
    service: "MONTE VET SERVICES Appointment Booking API",
    status: "operational",
  });
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "monte-vet-appointment", {
      limit: 12,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many booking requests. Please wait a few minutes or call our 24/7 desk directly.",
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const { data: body, error: parseError } = await parseJsonBody(req);
    if (parseError) {
      return NextResponse.json({ success: false, message: parseError }, { status: 400 });
    }

    const ownerName = sanitizeText(body.ownerName || body.fullName || body.name, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const petName = sanitizeText(body.petName || "Patient", 80);
    const species = sanitizeText(body.species || "Companion Pet", 80);
    const service = sanitizeText(body.service || "General Veterinary Consultation & Checkups", 160);
    const visitType = sanitizeText(body.visitType || "In Clinic Visit", 80);
    const branch = sanitizeText(body.branch || "Lahore Flagship Veterinary Hospital", 120);
    const preferredDoctor = sanitizeText(body.preferredDoctor || "First Available Specialist", 120);
    const preferredDate = sanitizeText(body.preferredDate, 40);
    const preferredTime = sanitizeText(body.preferredTime, 40);
    const urgency = sanitizeText(body.urgency || "Standard Appointment", 60);
    const symptoms = sanitizeText(body.symptoms || body.message, 4000);

    if (!ownerName || ownerName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide the owner or farm representative name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address for appointment confirmation." },
        { status: 400 }
      );
    }

    if (!phone || phone.length < 7) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!preferredDate) {
      return NextResponse.json(
        { success: false, message: "Please select a preferred appointment date." },
        { status: 400 }
      );
    }

    const bookingRef = `MVS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const summaryMessage =
      symptoms ||
      `Appointment request for ${petName} (${species}) for ${service} via ${visitType} on ${preferredDate} (${preferredTime || "Flexible time"}).`;

    const additionalFields = sanitizeAdditionalFields({
      bookingRef,
      petName,
      species,
      service,
      visitType,
      branch,
      preferredDoctor,
      preferredDate,
      preferredTime,
      urgency,
    });

    const configured = isDatabaseConfigured();
    const db = await connectDB();
    if (configured && !db) {
      return NextResponse.json(
        {
          success: false,
          message: "Booking database temporarily unavailable. Please call our 24/7 reception or message us on WhatsApp.",
        },
        { status: 503 }
      );
    }

    let record = null;
    if (db) {
      record = await CompanyContact.create({
        companySlug: "monte-vet-services",
        companyName: "MONTE VET SERVICES",
        fullName: ownerName,
        email,
        phone,
        subject: `[${bookingRef}] ${visitType}: ${service} (${species})`,
        message: summaryMessage,
        additionalFields,
      });
    }

    console.log(`[API /monte-vet-services/appointment] ${bookingRef} | ${ownerName} (${email}) | ${service}`);

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(record),
        bookingRef,
        message: `Appointment request ${bookingRef} confirmed! Our veterinary reception desk will reach out shortly via phone or WhatsApp to finalize your slot.`,
        data: {
          bookingRef,
          ownerName,
          petName,
          species,
          service,
          visitType,
          branch,
          preferredDate,
          preferredTime,
          preferredDoctor,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /monte-vet-services/appointment] Error:", error);
    const formatted = formatApiError(error, "Unable to process your appointment right now. Please try again.");
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
