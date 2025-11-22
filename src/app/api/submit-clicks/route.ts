import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { count } = await req.json();

    if (typeof count !== "number") {
      return NextResponse.json({ error: "Invalid count" }, { status: 400 });
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const to = process.env.EMAIL_TO ?? user;

    if (!user || !pass || !to) {
      return NextResponse.json(
        { error: "Email env vars not configured" },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });

    await transporter.sendMail({
      from: user,
      to,
      subject: "Your Punishment Report",
      text: `Rahul beat you ${count} times. You should be ashamed of yourself bitchhhhhhhhh`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("submit-clicks error", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
