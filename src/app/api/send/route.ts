import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

const Email = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email({ message: "Please enter a valid email address." }),
  message: z.string().trim().min(2, "Please enter a message."),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = Email.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Please check your input fields.";
      return Response.json({ error: firstIssue }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json(
        {
          error: `Email service is not configured yet. Please email directly at ${config.email}.`,
          missingApiKey: true,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { data: resendData, error: resendError } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [config.email],
      replyTo: parsed.data.email,
      subject: `Portfolio inquiry from ${parsed.data.fullName}`,
      react: EmailTemplate({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        message: parsed.data.message,
      }),
    });

    if (resendError) {
      return Response.json(
        {
          error: resendError.message || `Could not send email. Please reach out at ${config.email}.`,
        },
        { status: 500 }
      );
    }

    return Response.json(resendData);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send message. Please try again.";
    return Response.json({ error: message }, { status: 500 });
  }
}
