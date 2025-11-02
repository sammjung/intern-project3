import { render } from "@react-email/render"
import { send } from "./resend"
import CantidateNotification from "./templates/CantidateNotification"
import { ReactElement } from "react"

type EmailTemplate = "candidate-notification"

interface EmailTemplateProps {
  "candidate-notification": {
    candidateName: string
    challengeName: string
    challengeUrl: string
    expiresAt: Date
    hoursToStart: number
  }
}

export async function sendEmail<T extends EmailTemplate>({
  to,
  subject,
  template,
  props,
}: {
  to: string
  subject: string
  template: T
  props: EmailTemplateProps[T]
}) {
  let emailComponent: ReactElement

  switch (template) {
    case "candidate-notification":
      emailComponent = CantidateNotification(props as EmailTemplateProps["candidate-notification"])
      break
    default:
      throw new Error(`Unknown email template: ${template}`)
  }

  const html = await render(emailComponent)

  return send({ to, subject, html })
}
