import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/contact-schema';

export const runtime = 'nodejs';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_COOLDOWN_MS = 60 * 1000;

const ipRequests = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function isDuplicateSubmission(key: string, now: number): boolean {
  for (const [k, ts] of recentSubmissions.entries()) {
    if (now - ts > DUPLICATE_COOLDOWN_MS) {
      recentSubmissions.delete(k);
    }
  }
  const last = recentSubmissions.get(key);
  if (last && now - last < DUPLICATE_COOLDOWN_MS) {
    return true;
  }
  recentSubmissions.set(key, now);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        ok: false,
        error: 'Please check the form fields and try again.',
        fieldErrors: {
          name: fieldErrors.name?.[0],
          email: fieldErrors.email?.[0],
          message: fieldErrors.message?.[0],
        },
      },
      { status: 400 }
    );
  }

  const { name, email, message, website, startedAt } = parsed.data;

  // Basic spam protection: honeypot + minimum form fill time
  if (website && website.length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Submission rejected.' },
      { status: 400 }
    );
  }

  const now = Date.now();
  if (typeof startedAt === 'number' && now - startedAt < 1200) {
    return NextResponse.json(
      { ok: false, error: 'Please wait a moment before submitting.' },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      { ok: false, error: 'Too many messages sent recently. Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'manthanilake@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Contact form email service is not configured on the server yet. Please email manthanilake@gmail.com directly.',
      },
      { status: 503 }
    );
  }

  const dedupeKey = JSON.stringify([email.toLowerCase(), message]);
  if (isDuplicateSubmission(dedupeKey, now)) {
    return NextResponse.json(
      { ok: false, error: 'Duplicate message detected. Please wait before sending again.' },
      { status: 429 }
    );
  }

  try {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <hr style="margin: 16px 0; border: none; border-top: 1px solid #e5e7eb;" />
            <p style="white-space: pre-wrap;">${safeMessage}</p>
          </div>
        `,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!resendRes.ok) {
      recentSubmissions.delete(dedupeKey);
      const errText = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errText);
      return NextResponse.json(
        {
          ok: false,
          error: 'Failed to deliver your message right now. Please try again or email directly.',
        },
        { status: 502 }
      );
    }

    const data = await resendRes.json().catch(() => null);
    return NextResponse.json({ ok: true, id: data?.id ?? null }, { status: 200 });
  } catch (err) {
    recentSubmissions.delete(dedupeKey);
    console.error('Contact API error:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'Unable to reach email service. Please try again later.',
      },
      { status: 502 }
    );
  }
}
