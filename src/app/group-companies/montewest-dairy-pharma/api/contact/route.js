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
    service: "MONTEWEST DAIRY PHARMA Contact & Technical Support API",
    status: "operational",
  });
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "montewest-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions. Please wait a few minutes or message our WhatsApp Veterinary Desk.",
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
    const organization = sanitizeText(body.organization || "", 160);
    const city = sanitizeText(body.city || "Lahore", 80);
    const department = sanitizeText(body.department || "Sales & Technical Support", 120);
    const message = sanitizeText(body.message, 5000);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name (at least 2 characters)." },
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
      organization,
      city,
      department,
      ...(body.additionalFields && typeof body.additionalFields === "object" ? body.additionalFields : {}),
    });

    const referenceId = `MW-INQ-${Date.now().toString(36).toUpperCase()}`;

    const configured = isDatabaseConfigured();
    const db = await connectDB();
    let record = null;
    if (db) {
      record = await CompanyContact.create({
        companySlug: "montewest-dairy-pharma",
        companyName: "MONTEWEST DAIRY PHARMA",
        fullName,
        email,
        phone,
        subject: `Montewest Inquiry [${department}]: ${organization || fullName}`,
        message,
        additionalFields: { ...additionalFields, referenceId },
      });
    } else if (configured) {
      return NextResponse.json(
        {
          success: false,
          message: "Service database temporarily unavailable. Please contact our technical desk via WhatsApp.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        referenceId,
        persisted: Boolean(record),
        message:
          "Thank you for contacting MONTEWEST DAIRY PHARMA. Our veterinary technical and commercial team will respond within one business day.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /montewest-dairy-pharma/contact] Error:", error);
    const formatted = formatApiError(error, "Unable to process your inquiry. Please try again.");
    return NextResponse.json({ success: false, message: formatted.message }, { status: formatted.status });
  }
}
