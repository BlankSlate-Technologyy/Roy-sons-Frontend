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
  return NextResponse.json(
    {
      success: true,
      service: "Swiss Hut Hospitality & Tourism Reservations API",
      status: "operational",
      databaseConfigured: isDatabaseConfigured(),
    },
    { status: 200 }
  );
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "swiss-huts-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many reservation requests. Please try again in a few minutes.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const { data: body, error: parseError } = await parseJsonBody(req);
    if (parseError) {
      return NextResponse.json(
        { success: false, message: parseError },
        { status: 400 }
      );
    }

    const {
      name,
      fullName,
      email,
      phone,
      subject,
      message,
      additionalFields,
      ...rest
    } = body;

    const applicantName = sanitizeText(fullName || name, 120);
    const cleanEmail = sanitizeText(email, 254).toLowerCase();
    const cleanPhone = sanitizeText(phone, 40);
    const cleanSubject = sanitizeText(
      subject || "Swiss Hut Hospitality Reservation Inquiry",
      200
    );
    const cleanMessage = sanitizeText(message, 5000);

    if (!applicantName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message: "Lead guest name, valid email address, and stay details are required.",
        },
        { status: 400 }
      );
    }

    if (applicantName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Guest name must be at least 2 characters long.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    const safeAdditionalFields = sanitizeAdditionalFields({
      ...(additionalFields && typeof additionalFields === "object"
        ? additionalFields
        : {}),
      ...rest,
    });

    const configured = isDatabaseConfigured();
    const db = await connectDB();
    if (configured && !db) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Reservations system temporarily unavailable. Please try again shortly or call our 24/7 concierge at 0092-42-38924737.",
        },
        { status: 503 }
      );
    }

    let contactDoc = null;
    if (db) {
      contactDoc = await CompanyContact.create({
        companySlug: "swiss-huts",
        companyName: "Swiss Hut Hospitality & Tourism (Pvt) Ltd",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: safeAdditionalFields,
      });
    }

    console.log(
      `[API /swiss-huts/contact] Reservation/Inquiry received from ${cleanEmail} (${applicantName})`
    );

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(contactDoc),
        message:
          "Your reservation inquiry has been registered. Our 24/7 Swiss Hut Concierge will contact you shortly with availability and seasonal rates.",
        data: contactDoc,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /swiss-huts/contact] Error:", error);
    const formatted = formatApiError(
      error,
      "Failed to process reservation request. Please try again."
    );
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
