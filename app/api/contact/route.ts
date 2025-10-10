import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
  website: z.string().optional(), // honeypot: must stay empty
});

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });
    }

    // Honeypot trip = silently accept but do nothing
    if (parsed.data.website) return NextResponse.json({ ok: true });

    const resend = new Resend(process.env.RESEND_API_KEY);
    const to = process.env.TO_EMAIL ?? "iamjayant246@gmail.com";

    await resend.emails.send({
      from: "Portfolio <portfolio@resend.dev>",
      to,
      subject: `New message from ${parsed.data.name}`,
      text: `${parsed.data.message}\n\nFrom: ${parsed.data.name} <${parsed.data.email}>`,
      // ✅ Correct typing:
      replyTo: parsed.data.email,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
