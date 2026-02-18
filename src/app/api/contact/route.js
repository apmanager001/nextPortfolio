import nodemailer from "nodemailer";

function validatePayload({ name, email, message }) {
  if (!name || !email || !message) {
    return "Missing required fields.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Invalid email address.";
  }

  if (message.trim().length < 10) {
    return "Message too short.";
  }

  return null;
}

function createTransporter() {
  const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.com";
  const port = Number(process.env.ZOHO_SMTP_PORT || 465);
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;

  if (!user || !pass) {
    throw new Error("SMTP credentials are not configured");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    const validationError = validatePayload({ name, email, message });
    if (validationError) {
      return new Response(JSON.stringify({ error: validationError }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const transporter = createTransporter();

    const to = process.env.CONTACT_RECIPIENT || "contact@robertfoley.us";
    const from =
      process.env.ZOHO_SMTP_FROM || process.env.ZOHO_SMTP_USER || to;

    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject: `New message from ${name} via robertfoley.dev`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Contact form error", error);
    return new Response(JSON.stringify({ error: "Server error." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
