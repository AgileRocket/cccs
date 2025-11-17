import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type } = body

    // Handle different form types
    if (type === 'application') {
      return handleApplicationSubmission(body)
    } else if (type === 'contact') {
      return handleContactForm(body)
    } else {
      // Default to contact form for backward compatibility
      return handleContactForm(body)
    }
  } catch (error) {
    console.error('Email error:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}

async function handleApplicationSubmission(body: Record<string, string>) {
  const {
    parentFirstName,
    parentLastName,
    email,
    phone,
    studentFirstName,
    studentLastName,
    studentGrade,
    studentAge,
    startDate,
    howDidYouHear,
    message,
  } = body

  // Validation
  if (!parentFirstName || !parentLastName || !email || !phone ||
      !studentFirstName || !studentLastName || !studentGrade || !studentAge || !startDate) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 }
    )
  }

  const emailBody = `
New Application Submission
========================

PARENT/GUARDIAN INFORMATION:
----------------------------
Name: ${parentFirstName} ${parentLastName}
Email: ${email}
Phone: ${phone}

STUDENT INFORMATION:
--------------------
Name: ${studentFirstName} ${studentLastName}
Grade Applying For: ${studentGrade}
Age: ${studentAge}
Desired Start Date: ${startDate}

ADDITIONAL INFORMATION:
-----------------------
How They Heard About Us: ${howDidYouHear || 'Not specified'}

Questions/Comments:
${message || 'None provided'}

========================
Please follow up with this family within 1-2 business days.
  `.trim()

  const data = await resend.emails.send({
    from: 'CCCS Warriors Admissions <onboarding@resend.dev>',
    to: ['office@cccswarriors.org'], // Replace with actual admissions email
    subject: `New Application: ${studentFirstName} ${studentLastName} - Grade ${studentGrade}`,
    replyTo: email,
    text: emailBody,
  })

  return NextResponse.json(data)
}

async function handleContactForm(body: Record<string, string>) {
  const { name, email, message, subject } = body

  // Validation
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 }
    )
  }

  const emailBody = `
New Contact Form Submission
===========================

From: ${name}
Email: ${email}
${subject ? `Subject: ${subject}` : ''}

Message:
${message}

===========================
Please respond to this inquiry.
  `.trim()

  const data = await resend.emails.send({
    from: 'CCCS Warriors Website <onboarding@resend.dev>',
    to: ['office@cccswarriors.org'], // Replace with actual contact email
    subject: subject || `Contact Form: ${name}`,
    replyTo: email,
    text: emailBody,
  })

  return NextResponse.json(data)
}
