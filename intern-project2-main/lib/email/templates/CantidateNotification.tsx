import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components"

interface CandidateNotificationEmailProps {
  candidateName: string
  challengeName: string
  challengeUrl: string
  expiresAt: Date
  hoursToStart: number
}

export default function CandidateNotificationEmail({
  candidateName,
  challengeName,
  challengeUrl,
  expiresAt,
  hoursToStart,
}: CandidateNotificationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>You&#39;ve been invited to complete the {challengeName} challenge</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Hello {candidateName}! 👋</Heading>

          <Text style={text}>
            You&#39;ve been invited to complete the coding challenge:{" "}
            <strong>{challengeName}</strong>
          </Text>

          <Section style={buttonContainer}>
            <Link style={button} href={challengeUrl}>
              Start Challenge
            </Link>
          </Section>

          <Text style={text}>
            ⏰ You have <strong>{hoursToStart} hours</strong> to start this challenge.
          </Text>

          <Text style={text}>
            The invitation expires on: <strong>{expiresAt?.toLocaleString()}</strong>
          </Text>

          <Text style={footer}>Good luck! 🚀</Text>
        </Container>
      </Body>
    </Html>
  )
}

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
}

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
}

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "40px 0",
  padding: "0",
  textAlign: "center" as const,
}

const text = {
  color: "#333",
  fontSize: "16px",
  lineHeight: "26px",
  textAlign: "left" as const,
  padding: "0 40px",
}

const buttonContainer = {
  padding: "27px 0",
  textAlign: "center" as const,
}

const button = {
  backgroundColor: "#000",
  borderRadius: "5px",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 24px",
}

const footer = {
  color: "#8898aa",
  fontSize: "14px",
  lineHeight: "24px",
  textAlign: "center" as const,
  padding: "0 40px",
  marginTop: "32px",
}
