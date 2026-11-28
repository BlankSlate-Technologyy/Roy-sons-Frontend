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
  const configured = isDatabaseConfigured();
  const db = configured ? await connectDB() : null;
  return NextResponse.json(
    {
      success: true,
      service: "roys-roys-contact",
      dbConfigured: configured,
      dbConnected: Boolean(db),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "roys-roys-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many submissions from your connection. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const { data: body, error: parseError } = await parseJsonBody(req);
    if (parseError) {
      return NextResponse.json({ success: false, message: parseError }, { status: 400 });
    }

    const {
      name,
      fullName,
      company,
      email,
      phone,
      service,
      subject,
      inquiryType,
      message,
      additionalFields,
      ...rest
    } = body;

    const applicantName = sanitizeText(fullName || name, 120);
    const cleanEmail = sanitizeText(email, 254).toLowerCase();
    const cleanMessage = sanitizeText(message, 5000);

    if (!applicantName || applicantName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid institutional or personal email address." },
        { status: 400 }
      );
    }

    if (!cleanMessage || cleanMessage.length < 5) {
      return NextResponse.json(
        { success: false, message: "Please describe your project requirements or inquiry details." },
        { status: 400 }
      );
    }

    const cleanSubject = sanitizeText(
      subject || inquiryType || service || "Healthcare & Institutional Inquiry",
      200
    );
    const cleanPhone = sanitizeText(phone, 40);
    const cleanCompany = sanitizeText(company, 160);
    const cleanAdditional = sanitizeAdditionalFields({
      ...(cleanCompany ? { company: cleanCompany } : {}),
      ...(additionalFields && typeof additionalFields === "object" ? additionalFields : {}),
      ...rest,
    });

    const configured = isDatabaseConfigured();
    const db = await connectDB();

    if (configured && !db) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Our database is temporarily unavailable. Please try again shortly or call our Lahore UAN desk directly.",
        },
        { status: 503 }
      );
    }

    let contactDoc = null;
    if (db) {
      contactDoc = await CompanyContact.create({
        companySlug: "roys-roys",
        companyName: "Roys & Roys International",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: cleanAdditional,
      });
    }

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(contactDoc),
        message:
          "Your institutional inquiry has been received. Our healthcare engineering directorate will respond within 24 hours.",
        data: contactDoc,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Roys & Roys Contact API Error:", error);
    const formatted = formatApiError(error, "Failed to process your inquiry. Please try again.");
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
