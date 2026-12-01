import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { saveMessage } from "@/lib/messages-store";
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
      const firstIssue =
        parsed.error.issues[0]?.message || "Please check your input fields.";
      return Response.json({ error: firstIssue }, { status: 400 });
    }

    // 1. Always save message for the /admin inbox
    const { saved, storageMode } = await saveMessage(parsed.data);

    // 2. Optionally forward via Resend if RESEND_API_KEY is configured
    let emailed = false;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const { error: resendError } = await resend.emails.send({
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
        if (!resendError) {
          emailed = true;
        } else {
          console.warn("Resend delivery warning:", resendError.message);
        }
      } catch (mailErr) {
        console.warn("Resend delivery error:", mailErr);
      }
    }

    return Response.json({
      success: true,
      id: saved.id,
      storageMode,
      emailed,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to save message. Please try again.";
    return Response.json({ error: message }, { status: 500 });
  }
}
