import { NextResponse } from "next/server";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import CompanyContact from "@/lib/models/CompanyContact";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, fullName, email, phone, service, subject, message, ...rest } = body;

    const applicantName = fullName || name;
    if (!applicantName || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    let contactDoc = null;
    const configured = isDatabaseConfigured();
    if (configured) {
      const db = await connectDB();
      if (db) {
        contactDoc = await CompanyContact.create({
          companySlug: "desert-development",
          companyName: "Desert Development Corporation",
          fullName: applicantName,
          email,
          phone: phone || "",
          subject: service || subject || "Environmental Inquiry",
          message,
          additionalFields: rest,
        });
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your land assessment inquiry has been received successfully. Our engineering desk will contact you within 48 hours.",
        data: contactDoc || {
          fullName: applicantName,
          email,
          subject: service || subject || "Environmental Inquiry",
          createdAt: new Date().toISOString(),
          mode: "fallback",
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Desert Development Contact API Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to process message." },
      { status: 500 }
    );
  }
}
