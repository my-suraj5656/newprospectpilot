import sgMail from "@sendgrid/mail";

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export async function sendEmail(to: string, content: string) {
  if (!process.env.SENDGRID_API_KEY) {
    console.log("[Mock Email Sent]", { to, content });
    return { success: true };
  }

  const msg = {
    to,
    from: "no-reply@prospectpilot.com",
    subject: "Let's grow your business",
    text: content,
  };

  try {
    await sgMail.send(msg);
    return { success: true };
  } catch (error) {
    console.error("Email send failed:", error);
    return { success: false, error };
  }
}