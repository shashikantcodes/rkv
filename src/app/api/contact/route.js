import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildLeadEmailHtml(payload) {
  const rows = [
    ["Full Name", payload.fullName],
    ["Phone Number", payload.phone],
    ["Business Email", payload.email],
    ["Company / Startup", payload.companyName || "Not provided"],
    ["Category", payload.category || "General Consultation"],
    ["Selected Service / Scheme", payload.serviceName || "Not specified"],
    ["Source Type", payload.sourceType || "website"],
    ["Message / Requirement", payload.message || "No additional details"],
    ["Submitted At (UTC)", payload.timestamp],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:600;color:#0f172a;width:34%;font-size:13px;">${escapeHtml(
            label
          )}</td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#ffffff;color:#334155;font-size:13px;white-space:pre-wrap;">${escapeHtml(
            val
          )}</td>
        </tr>`
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
        <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #cbd5e1;">
          <div style="background:#06081f;padding:24px 28px;border-bottom:3px solid #d4af37;">
            <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#f2c94c;font-weight:700;">
              RK VNEXA PRIVATE LIMITED
            </div>
            <h1 style="margin:6px 0 0;font-size:20px;color:#ffffff;font-weight:700;">
              New Business Consultation Lead
            </h1>
          </div>
          <div style="padding:24px 28px;">
            <table style="width:100%;border-collapse:collapse;">
              ${tableRowsHtml}
            </table>
          </div>
          <div style="padding:14px 28px;background:#06081f;color:#94a3b8;font-size:11px;">
            Automated lead notification from rkvnexa.com
          </div>
        </div>
      </body>
    </html>
  `;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName = "",
      phone = "",
      email = "",
      companyName = "",
      category = "",
      serviceName = "",
      sourceType = "website",
      message = "",
      website = "",
    } = body || {};

    // Honeypot bot check
    if (String(website).trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Enquiry received successfully.",
      });
    }

    const cleanName = String(fullName).trim();
    const cleanPhone = String(phone).trim();
    const cleanEmail = String(email).trim();

    if (!cleanName || cleanName.length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid full name." },
        { status: 400 }
      );
    }

    if (!/^[+\d\s()-]{8,18}$/.test(cleanPhone)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    const leadPayload = {
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      companyName: String(companyName).trim(),
      category: String(category).trim(),
      serviceName: String(serviceName).trim(),
      sourceType: String(sourceType).trim(),
      message: String(message).trim(),
      timestamp: new Date().toISOString(),
    };

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    // Graceful Fallback Mode when SMTP is not yet configured
    if (!smtpHost || !smtpUser || !smtpPass) {
      console.info("[RK VNEXA Lead — Preview Mode]", leadPayload);
      return NextResponse.json({
        success: true,
        mode: "preview",
        message: "Enquiry received successfully.",
      });
    }

    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const fromName = process.env.SMTP_FROM_NAME || "RK VNEXA Website";
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || smtpUser;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"${fromName}" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: cleanEmail,
      subject: `[RK VNEXA Lead] ${
        leadPayload.serviceName || leadPayload.category || "Business Consultation"
      } — ${cleanName}`,
      html: buildLeadEmailHtml(leadPayload),
    });

    return NextResponse.json({
      success: true,
      mode: "smtp",
      message: "Enquiry received successfully.",
    });
  } catch (error) {
    console.error("[/api/contact Error]", error);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process your request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

