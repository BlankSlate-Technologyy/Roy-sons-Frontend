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
      service: "max-pak-contact",
      company: "Max Pak Corporation",
      dbConfigured: configured,
      dbConnected: Boolean(db),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "max-pak-contact", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many RFQ submissions from your connection. Please wait a few minutes before trying again.",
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
    const cleanMessage = sanitizeText(message, 5000);

    if (!applicantName || applicantName.length < 2) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your full name (at least 2 characters).",
        },
        { status: 400 }
      );
    }

    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid corporate email address.",
        },
        { status: 400 }
      );
    }

    if (!cleanMessage) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter your Bill of Quantities (BOQ), material specifications, or procurement inquiry.",
        },
        { status: 400 }
      );
    }

    const cleanSubject = sanitizeText(
      subject || "Max Pak Industrial Procurement RFQ",
      200
    );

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
            "Our procurement database is temporarily unavailable. Please try again shortly or call our Lahore RFQ Desk at 0092-42-38924737.",
        },
        { status: 503 }
      );
    }

    let contactDoc = null;
    if (db) {
      contactDoc = await CompanyContact.create({
        companySlug: "max-pak-corrpration",
        companyName: "Max Pak Corporation",
        fullName: applicantName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        additionalFields: safeAdditionalFields,
      });
    }

    console.log(
      `[API /max-pak-corrpration/contact] RFQ received from ${cleanEmail} (${applicantName}) | persisted=${Boolean(contactDoc)}`
    );

    return NextResponse.json(
      {
        success: true,
        persisted: Boolean(contactDoc),
        message:
          "Your industrial RFQ has been registered successfully. Our procurement engineering team will send itemized pricing and MTC documentation within 24 hours.",
        data: contactDoc,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Max Pak Contact API Error:", error);
    const formatted = formatApiError(
      error,
      "Failed to process your RFQ submission. Please try again."
    );
    return NextResponse.json(
      { success: false, message: formatted.message },
      { status: formatted.status }
    );
  }
}
