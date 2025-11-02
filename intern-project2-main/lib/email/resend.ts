import { Resend } from "resend"

export const resend = new Resend(process.env.RESEND_API_KEY)

export async function send({ to, subject, html }: { to: string; subject: string; html: string }) {
  const from = process.env.RESEND_FROM_EMAIL
  if (!from) {
    throw new Error("RESEND_FROM_EMAIL is not set")
  }

  return resend.emails.send({
    from,
    to,
    subject,
    html,
  })
}
