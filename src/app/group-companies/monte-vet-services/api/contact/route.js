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
    service: "MONTE VET SERVICES Contact & Inquiry API",
    status: "operational",
  });
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "monte-vet-contact", {
      limit: 12,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions. Please wait a few minutes or contact our desk on WhatsApp.",
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const { data: body, error: parseError } = await parseJsonBody(req);
    if (parseError) {
      return NextResponse.json({ success: false, message: parseError }, { status: 400 });
    }

    const fullName = sanitizeText(body.fullName || body.name, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const branch = sanitizeText(body.branch || "Lahore Flagship Veterinary Hospital", 120);
    const topic = sanitizeText(body.topic || body.subject || "General Veterinary Inquiry", 160);
    const message = sanitizeText(body.message, 5000);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { success: false, message: "Please include your inquiry details (at least 5 characters)." },
        { status: 400 }
      );
    }

    const additionalFields = sanitizeAdditionalFields({
      branch,
      topic,
      ...(body.additionalFields && typeof body.additionalFields === "object" ? body.additionalFields : {}),
    });

    const configured = isDatabaseConfigured();
    const db = await connectDB();
    if (configured && !db) {
      return NextResponse.json(
        {
          success: false,
          message: "Database temporarily unavailable. Please call our veterinary desk or message us on WhatsApp.",
        },
        { status: 503 }
      );
    }

    let record = null;
    if (db) {
      record = await CompanyContact.create({
        companySlug: "monte-vet-services",
        companyName: "MONTE VET SERVICES",
        fullName,
        email,
        phone,
        subject: `Monte Vet Inquiry: ${topic}`,
        message,
        additionalFields,
      });
    }

    console.log(`[API /monte-vet-services/contact] Inquiry from ${fullName} (${email}) | ${topic}`);

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(record),
        message:
          "Thank you for contacting MONTE VET SERVICES. A veterinary care coordinator will reply to you within 2 hours during clinic hours (or immediately for urgent cases).",
        data: record,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /monte-vet-services/contact] Error:", error);
    const formatted = formatApiError(error, "Failed to send message. Please try again.");
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
