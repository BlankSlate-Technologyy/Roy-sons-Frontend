import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import CompanyContact from "@/lib/models/CompanyContact";
import {
  checkRateLimit,
  formatApiError,
  isValidEmail,
  parseJsonBody,
  sanitizeAdditionalFields,
  sanitizeText,
} from "@/lib/api-utils";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      endpoint: "/group-companies/neom-city/api/contact",
      company: "Neom City Corporation",
      databaseConfigured: isDatabaseConfigured(),
      status: "healthy",
    },
    { status: 200 }
  );
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "neom-city-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many inquiry requests. Please wait a few minutes and try again.",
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

    const { name, fullName, email, phone, subject, message, additionalFields, ...rest } = body;
    const applicantName = sanitizeText(fullName || name, 120);
    const cleanEmail = sanitizeText(email, 254).toLowerCase();
    const cleanPhone = sanitizeText(phone, 40);
    const cleanSubject =
      sanitizeText(subject, 200) || "Smart City Master Planning & Concession Inquiry";
    const cleanMessage = sanitizeText(message, 4000);

    if (!applicantName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message: "Full name, official email, and project scope/message are required.",
        },
        { status: 400 }
      );
    }

    if (applicantName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Full name must be at least 2 characters long." },
        { status: 400 }
      );
    }

    if (!isValidEmail(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid official email address." },
        { status: 400 }
      );
    }

    const mergedMeta =
      additionalFields && typeof additionalFields === "object"
        ? { ...rest, ...additionalFields }
        : rest;
    const cleanAdditionalFields = sanitizeAdditionalFields(mergedMeta);

    const db = await connectDB();
    if (!db && isDatabaseConfigured()) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Database service is temporarily unavailable. Please try again shortly or call our urban planning desk.",
        },
        { status: 503 }
      );
    }

    if (db) {
      const contactDoc = await CompanyContact.create({
        companySlug: "neom-city",
        companyName: "Neom City Corporation",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: cleanAdditionalFields,
      });

      return NextResponse.json(
        {
          success: true,
          persisted: true,
          message:
            "Your urban planning & concession inquiry has been registered. Our principal master planning directorate will contact you within 24 hours.",
          data: {
            id: contactDoc._id,
            companySlug: contactDoc.companySlug,
            submittedAt: contactDoc.submittedAt,
          },
        },
        { status: 201 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        persisted: false,
        message:
          "Your urban planning & concession inquiry has been received. Our principal master planning directorate will contact you within 24 hours.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Neom City Contact API Error:", error);
    const { status, message } = formatApiError(
      error,
      "Failed to submit urban planning inquiry. Please try again."
    );
    return NextResponse.json({ success: false, message }, { status });
  }
}
