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
    service: "MONTEWEST DAIRY PHARMA B2B Distributor, DVM Portal & Wholesale Quote API",
    status: "operational",
  });
}

export async function POST(req) {
  try {
    const rate = checkRateLimit(req, "montewest-distributor", {
      limit: 15,
      windowMs: 10 * 60 * 1000,
    });
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, message: "Rate limit exceeded. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const { data: body, error: parseError } = await parseJsonBody(req);
    if (parseError) {
      return NextResponse.json({ success: false, message: parseError }, { status: 400 });
    }

    const portalType = sanitizeText(body.portalType || "distributor", 60); // distributor | vet-doctor | wholesale-quote
    const fullName = sanitizeText(body.fullName || body.name, 120);
    const email = sanitizeText(body.email, 254).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const organization = sanitizeText(body.organization || body.clinicName || "", 160);
    const region = sanitizeText(body.region || body.city || "", 120);
    const message = sanitizeText(body.notes || body.message || "Portal submission", 4000);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!phone || phone.length < 7) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid contact phone or WhatsApp number." },
        { status: 400 }
      );
    }

    const prefixMap = {
      distributor: "MW-DIST",
      "vet-doctor": "MW-DVM",
      "wholesale-quote": "MW-RFQ",
    };
    const referenceId = `${prefixMap[portalType] || "MW-B2B"}-${Date.now().toString(36).toUpperCase()}`;

    const additionalFields = sanitizeAdditionalFields({
      portalType,
      referenceId,
      organization,
      region,
      rvmpNumber: sanitizeText(body.rvmpNumber || "", 80),
      coldChainCapacity: sanitizeText(body.coldChainCapacity || "", 160),
      drugLicenseNumber: sanitizeText(body.drugLicenseNumber || "", 80),
      speciesFocus: sanitizeText(body.speciesFocus || "", 200),
      requestedProducts: sanitizeText(body.requestedProducts || "", 600),
      estimatedVolume: sanitizeText(body.estimatedVolume || "", 120),
    });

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
        subject: `Montewest ${portalType.toUpperCase()} (${referenceId})`,
        message,
        additionalFields,
      });
    } else if (configured) {
      return NextResponse.json(
        { success: false, message: "Database temporarily unavailable. Please reach out on WhatsApp." },
        { status: 503 }
      );
    }

    const successMessages = {
      distributor: `Distributor partnership application (${referenceId}) received. Our commercial & cold-chain compliance desk will review your territory details within 24–48 hours.`,
      "vet-doctor": `Veterinary Doctor registration (${referenceId}) received. Once RVMP credentials are verified, technical monographs, dosing guides, and CME invitations will be unlocked.`,
      "wholesale-quote": `Wholesale quotation request (${referenceId}) submitted. Our B2B commercial desk will issue a formal proforma quote with cold-chain dispatch timelines.`,
    };

    return NextResponse.json(
      {
        success: true,
        referenceId,
        persisted: Boolean(record),
        message: successMessages[portalType] || `Submission (${referenceId}) received successfully.`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[API /montewest-dairy-pharma/distributor] Error:", error);
    const formatted = formatApiError(error, "Unable to complete portal submission.");
    return NextResponse.json({ success: false, message: formatted.message }, { status: formatted.status });
  }
}
