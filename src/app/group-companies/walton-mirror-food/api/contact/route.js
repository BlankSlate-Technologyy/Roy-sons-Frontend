import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import CompanyContact from "@/lib/models/CompanyContact";
import {
  parseJsonBody,
  sanitizeText,
  isValidEmail,
  sanitizeAdditionalFields,
  checkRateLimit,
} from "@/lib/api-utils";

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "walton-food-contact", { limit: 15, windowMs: 10 * 60 * 1000 });
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, message: "Too many submissions. Please try again in a few minutes." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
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
    const cleanMessage = sanitizeText(message, 5000);

    if (!applicantName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields (Name, Email, and Message/Scope)." },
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
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanSubject = sanitizeText(subject || "Food Manufacturing & Processing Inquiry", 200);
    const safeAdditional = sanitizeAdditionalFields({
      ...(additionalFields && typeof additionalFields === "object" ? additionalFields : {}),
      ...rest,
    });

    const configured = isDatabaseConfigured();
    const db = await connectDB();

    if (configured && !db) {
      return NextResponse.json(
        {
          success: false,
          message: "Database temporarily unavailable. Please try again shortly or contact our commercial desk directly.",
        },
        { status: 503 }
      );
    }

    let contactDoc = null;
    if (db) {
      contactDoc = await CompanyContact.create({
        companySlug: "walton-mirror-food",
        companyName: "Walton & Mirror Food (Pvt) Ltd.",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: safeAdditional,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your food manufacturing inquiry has been registered. Our food science and commercial director team will contact you within 24 hours.",
        data: contactDoc || {
          companySlug: "walton-mirror-food",
          fullName: applicantName,
          email: cleanEmail,
          subject: cleanSubject,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Walton Mirror Food Contact API Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to process message." },
      { status: 500 }
    );
  }
}

