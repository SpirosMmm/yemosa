import { NextResponse } from "next/server";
import { Resend } from "resend";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const clean = String(email || "").trim().toLowerCase();

    if (!clean || !isValidEmail(clean)) {
      return NextResponse.json({ ok: false, error: "Βάλε σωστό email." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.NOTIFY_TO_EMAIL;
    const from = process.env.FROM_EMAIL;

    // debug (χωρίς να δείχνει secrets)
    console.log("ENV CHECK:", {
      hasApiKey: Boolean(apiKey),
      notifyTo,
      from,
    });

    if (!apiKey || !notifyTo || !from) {
      return NextResponse.json(
        { ok: false, error: "Λείπουν env vars (RESEND_API_KEY / NOTIFY_TO_EMAIL / FROM_EMAIL)." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const result = await resend.emails.send({
      from,
      to: notifyTo,
      subject: "Νέα εγγραφή στο yemosa.clb",
      html: `<p>New subscriber: <b>${clean}</b></p>`,
    });

    // Αν η resend γυρίσει error object
    // @ts-ignore
    if ((result as any)?.error) {
      // @ts-ignore
      console.error("RESEND ERROR OBJ:", (result as any).error);
      // @ts-ignore
      return NextResponse.json(
        { ok: false, error: (result as any).error.message || "Resend error" },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("SUBSCRIBE ERROR:", e);
    return NextResponse.json(
      { ok: false, error: e?.message || "Server error" },
      { status: 500 }
    );
  }
}
