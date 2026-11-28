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

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "inverse-union-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions. Please try again in a few minutes.",
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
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
      company,
      service,
      subject,
      message,
      additionalFields,
      ...rest
    } = body;

    const applicantName = sanitizeText(fullName || name, 120);
    const cleanEmail = sanitizeText(email, 254).toLowerCase();
    const cleanPhone = sanitizeText(phone, 40);
    const cleanSubject = sanitizeText(
      subject || service || "Inverse & Union International Trade Inquiry",
      200
    );
    const cleanMessage = sanitizeText(message, 5000);

    if (!applicantName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please fill in all required fields (Name, Email, and Cargo/Trade Specifications).",
        },
        { status: 400 }
      );
    }

    if (applicantName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Contact name must be at least 2 characters long.",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid corporate email address.",
        },
        { status: 400 }
      );
    }

    const safeAdditionalFields = sanitizeAdditionalFields({
      ...(company ? { company } : {}),
      ...(service ? { service } : {}),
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
            "Database temporarily unavailable. Please try again shortly or call our trade desk.",
        },
        { status: 503 }
      );
    }

    let contactDoc = null;
    if (db) {
      contactDoc = await CompanyContact.create({
        companySlug: "inverse-union",
        companyName: "Inverse & Union Trading",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: safeAdditionalFields,
      });
    }

    console.log(
      `[API /inverse&union/api/contact] Inquiry from ${cleanEmail} (${applicantName})`
    );

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(contactDoc),
        message:
          "Thank you! Your international trade inquiry has been received. Our procurement desk will respond with a proforma assessment within 24 hours.",
        data: contactDoc,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Inverse & Union Contact API Error:", error);
    const formatted = formatApiError(
      error,
      "Failed to process trade inquiry. Please try again."
    );
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
