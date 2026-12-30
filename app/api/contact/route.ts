import { NextResponse } from "next/server";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  createGmailTransporter,
  escapeHtml,
  getGmailConfig,
  markOtpNonceUsed,
  validateEmailAddress,
  verifyOtpToken,
} from "@/lib/contact-otp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      message?: unknown;
      website?: unknown;
      otp?: unknown;
      otpToken?: unknown;
    };

    // Silently ignore honeypot spam submissions
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const otp = typeof body.otp === "string" ? body.otp.trim() : "";
    const otpToken = typeof body.otpToken === "string" ? body.otpToken.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    if (name.length > 120 || email.length > 200 || message.length > 5000) {
      return NextResponse.json(
        { error: "Input exceeds maximum allowed length." },
        { status: 400 }
      );
    }

    const validation = await validateEmailAddress(email);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { gmailUser, gmailAppPassword } = getGmailConfig();
    if (!gmailAppPassword) {
      return NextResponse.json(
        {
          error:
            "Gmail service is not configured yet. Please add GMAIL_APP_PASSWORD in your environment variables, or use the Copy Email button.",
        },
        { status: 503 }
      );
    }

    if (!otp || !otpToken) {
      return NextResponse.json(
        {
          error:
            "Please verify your email address with the 6-digit code before sending your message.",
        },
        { status: 400 }
      );
    }

    const verification = verifyOtpToken(
      validation.normalizedEmail,
      otp,
      otpToken,
      gmailAppPassword
    );
    if (!verification.ok) {
      return NextResponse.json({ error: verification.error }, { status: 400 });
    }

    const transporter = createGmailTransporter(gmailUser, gmailAppPassword);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(validation.normalizedEmail);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: PERSONAL_INFO.email,
      replyTo: `${name} <${validation.normalizedEmail}>`,
      subject: `Portfolio Inquiry from ${name}`,
      text: `New verified message from your portfolio contact form\n\nName: ${name}\nEmail: ${validation.normalizedEmail} (Verified via 6-digit OTP)\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
          <h2 style="margin: 0 0 12px; color: #0891b2;">New Portfolio Message</h2>
          <p style="margin: 0 0 6px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 16px;">
            <strong>Email:</strong>
            <a href="mailto:${safeEmail}">${safeEmail}</a>
            <span style="display: inline-block; margin-left: 8px; padding: 2px 8px; border-radius: 999px; background: #dcfce7; color: #166534; font-size: 12px; font-weight: 600;">
              Verified
            </span>
          </p>
          <div style="padding: 16px; border-radius: 10px; background: #f8fafc; border: 1px solid #e2e8f0;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    markOtpNonceUsed(verification.nonce, verification.exp);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form send error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to send message. Please try again or copy the email address directly.",
      },
      { status: 500 }
    );
  }
}
