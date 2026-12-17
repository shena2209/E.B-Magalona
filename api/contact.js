function parseBody(req) {
  if (typeof req.body === "string") {
    const contentType = req.headers["content-type"] || "";
    if (contentType.includes("application/json")) return JSON.parse(req.body);
    return Object.fromEntries(new URLSearchParams(req.body));
  }
  return req.body && typeof req.body === "object" ? req.body : {};
}

function sendJson(res, status, body) {
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  let body;
  try {
    body = parseBody(req);
  } catch {
    return sendJson(res, 400, { error: "Please submit a valid message." });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return sendJson(res, 200, { ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !message ||
    message.length > 2000
  ) {
    return sendJson(res, 400, { error: "Check the form fields and try again." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !recipient) {
    console.error("Contact form is missing RESEND_API_KEY or CONTACT_TO_EMAIL.");
    return sendJson(res, 503, {
      error: "Email delivery is not configured yet. Please try again later.",
    });
  }

  const sender = process.env.CONTACT_FROM_EMAIL || "E.B. Magalona Guide <onboarding@resend.dev>";
  const safeName = name.replace(/[\r\n]+/g, " ");
  let resendResponse;

  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Website inquiry from ${safeName}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
  } catch (error) {
    console.error("Could not reach the email delivery service:", error);
    return sendJson(res, 502, { error: "Email delivery failed. Please try again later." });
  }

  if (!resendResponse.ok) {
    console.error(
      `Email delivery service returned ${resendResponse.status}:`,
      await resendResponse.text(),
    );
    return sendJson(res, 502, { error: "Email delivery failed. Please try again later." });
  }

  return sendJson(res, 200, { ok: true });
}
