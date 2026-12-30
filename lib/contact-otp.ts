import crypto from "node:crypto";
import dns from "node:dns/promises";
import nodemailer from "nodemailer";
import { PERSONAL_INFO } from "@/data/portfolio";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const OTP_REGEX = /^\d{6}$/;
export const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
export const OTP_COOLDOWN_MS = 45 * 1000; // 45 seconds between resends
const MAX_VERIFY_ATTEMPTS = 5;

const DISPOSABLE_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "burnermail.io",
  "dispostable.com",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "guerrillamailblock.com",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "mytemp.email",
  "sharklasers.com",
  "temp-mail.org",
  "tempail.com",
  "tempmail.com",
  "throwawaymail.com",
  "trashmail.com",
  "trashmail.net",
  "yopmail.com",
  "yopmail.fr",
]);

interface OtpTokenPayload {
  email: string;
  exp: number;
  nonce: string;
}

// Best-effort in-memory guards (stateless HMAC token still guarantees security across cold starts)
const otpSendCooldowns = new Map<string, number>();
const usedNonces = new Map<string, number>();
const failedVerifyAttempts = new Map<string, { count: number; exp: number }>();

function pruneMaps(now: number) {
  for (const [key, expiresAt] of otpSendCooldowns) {
    if (expiresAt <= now) otpSendCooldowns.delete(key);
  }
  for (const [nonce, expiresAt] of usedNonces) {
    if (expiresAt <= now) usedNonces.delete(nonce);
  }
  for (const [nonce, entry] of failedVerifyAttempts) {
    if (entry.exp <= now) failedVerifyAttempts.delete(nonce);
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getGmailConfig(): {
  gmailUser: string;
  gmailAppPassword: string | undefined;
} {
  const gmailUser = process.env.GMAIL_USER?.trim() || PERSONAL_INFO.email;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  return { gmailUser, gmailAppPassword };
}

export function createGmailTransporter(
  gmailUser: string,
  gmailAppPassword: string
) {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });
}

function getSigningKey(fallbackSecret: string): Buffer {
  const rawSecret = process.env.OTP_SECRET?.trim() || fallbackSecret;
  return crypto
    .createHash("sha256")
    .update(`portfolio-contact-otp-v1:${rawSecret}`)
    .digest();
}

function computeOtpHmac(
  normalizedEmail: string,
  exp: number,
  nonce: string,
  otp: string,
  fallbackSecret: string
): string {
  const key = getSigningKey(fallbackSecret);
  return crypto
    .createHmac("sha256", key)
    .update(`${normalizedEmail}|${exp}|${nonce}|${otp}`)
    .digest("hex");
}

export async function validateEmailAddress(
  email: string
): Promise<{ ok: true; normalizedEmail: string } | { ok: false; error: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const domain = normalizedEmail.split("@")[1];
  if (!domain || DISPOSABLE_DOMAINS.has(domain)) {
    return {
      ok: false,
      error:
        "Disposable or temporary email addresses are not allowed. Please use a real email address.",
    };
  }

  try {
    const mxRecords = await dns.resolveMx(domain);
    const hasValidMx = mxRecords.some(
      (record) => record.exchange && record.exchange.trim().length > 0
    );
    if (!hasValidMx) {
      return {
        ok: false,
        error:
          "This email domain does not accept emails. Please check for typos.",
      };
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOTFOUND" || code === "ENODATA" || code === "ENOTIMP") {
      return {
        ok: false,
        error:
          "This email domain could not be found. Please check your email address for typos.",
      };
    }
    // Transient DNS failures (e.g. ETIMEOUT, EAI_AGAIN) fall through to OTP email delivery
  }

  return { ok: true, normalizedEmail };
}

export function checkOtpSendCooldown(normalizedEmail: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  pruneMaps(now);
  const until = otpSendCooldowns.get(normalizedEmail);
  if (until && until > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((until - now) / 1000),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordOtpSent(normalizedEmail: string): void {
  const now = Date.now();
  pruneMaps(now);
  otpSendCooldowns.set(normalizedEmail, now + OTP_COOLDOWN_MS);
}

export function generateOtpCode(): string {
  return crypto.randomInt(100000, 1000000).toString();
}

export function createOtpToken(
  normalizedEmail: string,
  otp: string,
  fallbackSecret: string
): { token: string; expiresAt: number } {
  const exp = Date.now() + OTP_EXPIRY_MS;
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload: OtpTokenPayload = { email: normalizedEmail, exp, nonce };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = computeOtpHmac(
    normalizedEmail,
    exp,
    nonce,
    otp,
    fallbackSecret
  );
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: exp,
  };
}

export function verifyOtpToken(
  email: string,
  otp: string,
  token: string,
  fallbackSecret: string
):
  | { ok: true; nonce: string; exp: number }
  | { ok: false; error: string } {
  const now = Date.now();
  pruneMaps(now);

  const normalizedEmail = email.trim().toLowerCase();
  const cleanOtp = otp.trim();

  if (!OTP_REGEX.test(cleanOtp)) {
    return {
      ok: false,
      error: "Please enter the 6-digit verification code sent to your email.",
    };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return {
      ok: false,
      error: "Invalid verification session. Please request a new code.",
    };
  }

  const [encodedPayload, providedSig] = parts;
  if (!/^[a-f0-9]{64}$/i.test(providedSig)) {
    return {
      ok: false,
      error: "Invalid verification session. Please request a new code.",
    };
  }

  let payload: OtpTokenPayload;
  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<OtpTokenPayload>;

    if (
      typeof parsed.email !== "string" ||
      typeof parsed.exp !== "number" ||
      typeof parsed.nonce !== "string"
    ) {
      return {
        ok: false,
        error: "Invalid verification session. Please request a new code.",
      };
    }
    payload = { email: parsed.email, exp: parsed.exp, nonce: parsed.nonce };
  } catch {
    return {
      ok: false,
      error: "Invalid verification session. Please request a new code.",
    };
  }

  if (payload.email !== normalizedEmail) {
    return {
      ok: false,
      error:
        "Email address changed after sending the code. Please request a new verification code.",
    };
  }

  if (now > payload.exp) {
    return {
      ok: false,
      error: "Verification code has expired. Please request a new code.",
    };
  }

  if (usedNonces.has(payload.nonce)) {
    return {
      ok: false,
      error:
        "This verification code has already been used. Please request a new code.",
    };
  }

  const attempts = failedVerifyAttempts.get(payload.nonce);
  if (attempts && attempts.count >= MAX_VERIFY_ATTEMPTS) {
    return {
      ok: false,
      error:
        "Too many incorrect attempts. Please request a new verification code.",
    };
  }

  const expectedSig = computeOtpHmac(
    payload.email,
    payload.exp,
    payload.nonce,
    cleanOtp,
    fallbackSecret
  );

  const providedBuf = Buffer.from(providedSig, "hex");
  const expectedBuf = Buffer.from(expectedSig, "hex");

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    failedVerifyAttempts.set(payload.nonce, {
      count: (attempts?.count ?? 0) + 1,
      exp: payload.exp,
    });
    return {
      ok: false,
      error:
        "Incorrect verification code. Please check the 6-digit code in your inbox.",
    };
  }

  return { ok: true, nonce: payload.nonce, exp: payload.exp };
}

export function markOtpNonceUsed(nonce: string, exp: number): void {
  usedNonces.set(nonce, exp);
  failedVerifyAttempts.delete(nonce);
}
