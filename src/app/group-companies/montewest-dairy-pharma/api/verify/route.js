import { NextResponse } from "next/server";
import { lookupBatchOrQr, VERIFIABLE_BATCHES } from "../../data/knowledge-batches-data";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code") || "";

  if (!code.trim()) {
    return NextResponse.json({
      success: true,
      message: "Provide a ?code= batch number or QR code to verify.",
      sampleCodes: VERIFIABLE_BATCHES.map((b) => ({
        batchNumber: b.batchNumber,
        qrCode: b.qrCode,
        status: b.status,
      })),
    });
  }

  const record = lookupBatchOrQr(code);
  if (!record) {
    return NextResponse.json(
      {
        success: true,
        found: false,
        status: "NOT_FOUND_WARNING",
        queriedCode: code.trim(),
        message:
          "No matching batch or QR serial was found in MONTEWEST DAIRY PHARMA’s registry. Do not administer unverified products—double-check the printed code or report suspected counterfeit stock immediately.",
      },
      { status: 200 }
    );
  }

  return NextResponse.json({
    success: true,
    found: true,
    status: record.status,
    queriedCode: code.trim(),
    verifiedAt: new Date().toISOString(),
    batch: record,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const code = String(body?.code || "").trim();
    if (!code) {
      return NextResponse.json(
        { success: false, message: "Please enter a batch number or QR serial code." },
        { status: 400 }
      );
    }

    const record = lookupBatchOrQr(code);
    if (!record) {
      return NextResponse.json({
        success: true,
        found: false,
        status: "NOT_FOUND_WARNING",
        queriedCode: code,
        message:
          "Unrecognized batch or QR serial. Please verify the printed label carefully or report suspected counterfeit stock to MONTEWEST Quality Assurance.",
      });
    }

    return NextResponse.json({
      success: true,
      found: true,
      status: record.status,
      queriedCode: code,
      verifiedAt: new Date().toISOString(),
      batch: record,
    });
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON payload." }, { status: 400 });
  }
}
