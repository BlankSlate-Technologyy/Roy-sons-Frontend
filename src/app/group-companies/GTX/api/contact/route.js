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
      service: "GTX Electric Mobility & Smart Energy Contact API",
      status: "operational",
      databaseConfigured: isDatabaseConfigured(),
    },
    { status: 200 }
  );
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "gtx-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions. Please try again in a few minutes.",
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
      subject || "GTX EV Infrastructure Inquiry",
      200
    );
    const cleanMessage = sanitizeText(message, 5000);

    if (!applicantName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message: "Full name, valid email address, and project details are required.",
        },
        { status: 400 }
      );
    }

    if (applicantName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Full name must be at least 2 characters long.",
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
            "Database temporarily unavailable. Please try again shortly or call our EV engineering desk at 0092-42-38924737.",
        },
        { status: 503 }
      );
    }

    let contactDoc = null;
    if (db) {
      contactDoc = await CompanyContact.create({
        companySlug: "GTX",
        companyName: "German Technology Xpert (GTX) (Pvt) Ltd",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: safeAdditionalFields,
      });
    }

    console.log(
      `[API /GTX/contact] Inquiry received from ${cleanEmail} (${applicantName})`
    );

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(contactDoc),
        message:
          "Your EV infrastructure inquiry has been registered. Our senior power systems engineer will contact you within 24 hours.",
        data: contactDoc,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /GTX/contact] Error:", error);
    const formatted = formatApiError(
      error,
      "Failed to submit EV infrastructure inquiry. Please try again."
    );
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
