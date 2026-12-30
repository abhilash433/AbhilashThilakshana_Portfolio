import { NextResponse } from "next/server";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  checkOtpSendCooldown,
  createGmailTransporter,
  createOtpToken,
  escapeHtml,
  generateOtpCode,
  getGmailConfig,
  recordOtpSent,
  validateEmailAddress,
} from "@/lib/contact-otp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      website?: unknown;
    };

    // Silently ignore honeypot spam submissions
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, otpToken: "", expiresInSeconds: 600 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!email) {
      return NextResponse.json(
        { error: "Please enter your email address first." },
        { status: 400 }
      );
    }

    if (email.length > 200 || name.length > 120) {
      return NextResponse.json(
        { error: "Input exceeds maximum allowed length." },
        { status: 400 }
      );
    }

    const validation = await validateEmailAddress(email);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const cooldown = checkOtpSendCooldown(validation.normalizedEmail);
    if (!cooldown.allowed) {
      return NextResponse.json(
        {
          error: `Please wait ${cooldown.retryAfterSeconds}s before requesting another code.`,
          retryAfterSeconds: cooldown.retryAfterSeconds,
        },
        { status: 429 }
      );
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

    const otp = generateOtpCode();
    const { token: otpToken } = createOtpToken(
      validation.normalizedEmail,
      otp,
      gmailAppPassword
    );

    const transporter = createGmailTransporter(gmailUser, gmailAppPassword);
    const greeting = name ? `Hi ${escapeHtml(name)},` : "Hi,";

    await transporter.sendMail({
      from: `"${PERSONAL_INFO.fullName} Portfolio" <${gmailUser}>`,
      to: validation.normalizedEmail,
      subject: `${otp} is your verification code — ${PERSONAL_INFO.fullName}`,
      text: `${name ? `Hi ${name},` : "Hi,"}\n\nUse this 6-digit code to verify your email and send your message on ${PERSONAL_INFO.navBrand}:\n\n${otp}\n\nThis code expires in 10 minutes. If you did not request this, you can safely ignore this email.`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 520px; margin: 0 auto;">
          <h2 style="margin: 0 0 12px; color: #0891b2;">Verify Your Email</h2>
          <p style="margin: 0 0 16px;">${greeting}</p>
          <p style="margin: 0 0 16px;">
            Enter the 6-digit verification code below to confirm your email address and send your message to <strong>${escapeHtml(PERSONAL_INFO.fullName)}</strong>:
          </p>
          <div style="margin: 20px 0; padding: 18px 24px; border-radius: 12px; background: #0f172a; color: #22d3ee; font-family: 'Courier New', monospace; font-size: 30px; font-weight: 700; letter-spacing: 8px; text-align: center;">
            ${otp}
          </div>
          <p style="margin: 0; font-size: 13px; color: #475569;">
            This code expires in <strong>10 minutes</strong>. If you didn't request this code, you can ignore this email.
          </p>
        </div>
      `,
    });

    recordOtpSent(validation.normalizedEmail);

    return NextResponse.json({
      ok: true,
      otpToken,
      expiresInSeconds: 600,
    });
  } catch (err) {
    console.error("Send OTP error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to send verification code. Please check your email address and try again.",
      },
      { status: 500 }
    );
  }
}
