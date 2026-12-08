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
    service: "MONTEWEST DAIRY PHARMA Veterinary Pharmacovigilance & Adverse Reaction API",
    status: "operational",
  });
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "montewest-pv", {
      limit: 12,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, message: "Too many reports submitted. For urgent safety concerns, call our QA hotline." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const { data: body, error: parseError } = await parseJsonBody(req);
    if (parseError) {
      return NextResponse.json({ success: false, message: parseError }, { status: 400 });
    }

    const reporterName = sanitizeText(body.reporterName || body.fullName, 120);
    const reporterRole = sanitizeText(body.reporterRole || "Veterinarian (DVM)", 80);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const productName = sanitizeText(body.productName, 180);
    const batchNumber = sanitizeText(body.batchNumber || "", 80);
    const species = sanitizeText(body.species || "Dairy Cattle", 80);
    const reportCategory = sanitizeText(body.reportCategory || "Suspected Adverse Event", 100);
    const description = sanitizeText(body.description || body.message, 5000);

    if (!reporterName || reporterName.length < 2) {
      return NextResponse.json({ success: false, message: "Please provide the reporter's name." }, { status: 400 });
    }
    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ success: false, message: "Please provide a valid email address." }, { status: 400 });
    }
    if (!productName || productName.length < 2) {
      return NextResponse.json({ success: false, message: "Please specify the product name." }, { status: 400 });
    }
    if (!description || description.length < 10) {
      return NextResponse.json(
        { success: false, message: "Please describe the clinical event, onset timing, and animals affected." },
        { status: 400 }
      );
    }

    const caseNumber = `MW-PV-${Date.now().toString(36).toUpperCase()}`;

    const additionalFields = sanitizeAdditionalFields({
      caseNumber,
      reporterRole,
      productName,
      batchNumber,
      species,
      reportCategory,
      animalsAffected: sanitizeText(body.animalsAffected || "", 60),
      location: sanitizeText(body.location || "", 120),
    });

    const configured = isDatabaseConfigured();
    const db = await connectDB();
    let record = null;
    if (db) {
      record = await CompanyContact.create({
        companySlug: "montewest-dairy-pharma",
        companyName: "MONTEWEST DAIRY PHARMA",
        fullName: reporterName,
        email,
        phone,
        subject: `Pharmacovigilance Case ${caseNumber}: ${reportCategory} — ${productName}`,
        message: description,
        additionalFields,
      });
    } else if (configured) {
      return NextResponse.json(
        { success: false, message: "Database temporarily unavailable. Please email pharmacovigilance@montewestdairypharma.com." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        caseNumber,
        persisted: Boolean(record),
        message: `Pharmacovigilance safety report (${caseNumber}) has been logged with MONTEWEST Quality Assurance for urgent veterinary review and regulatory tracking.`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /montewest-dairy-pharma/pharmacovigilance] Error:", error);
    const formatted = formatApiError(error, "Unable to log pharmacovigilance report.");
    return NextResponse.json({ success: false, message: formatted.message }, { status: formatted.status });
  }
}
