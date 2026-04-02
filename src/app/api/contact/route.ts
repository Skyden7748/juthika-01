import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

const RECIPIENT = 'sarada12t@gmail.com'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { name, email, phone, enquiryType, message, productName } = body

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }

  try {
    await resend.emails.send({
      from: 'Juthika Enquiry <onboarding@resend.dev>',
      to: RECIPIENT,
      replyTo: email,
      subject: `New Enquiry — ${enquiryType || 'General'} | ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8" />
            <style>
              body { font-family: Georgia, serif; background: #FAF7F2; margin: 0; padding: 0; }
              .wrap { max-width: 560px; margin: 40px auto; background: #fff; border: 1px solid #E0D8CC; border-radius: 8px; overflow: hidden; }
              .header { background: #7A1B1B; padding: 32px 40px; }
              .header h1 { color: #FAF7F2; font-size: 22px; margin: 0; letter-spacing: 0.1em; font-weight: 400; }
              .header p { color: #C4A882; font-size: 12px; margin: 6px 0 0; letter-spacing: 0.2em; text-transform: uppercase; }
              .body { padding: 36px 40px; }
              .field { margin-bottom: 24px; }
              .label { font-size: 10px; letter-spacing: 0.22em; text-transform: uppercase; color: #8A8A8A; margin-bottom: 6px; font-family: Arial, sans-serif; }
              .value { font-size: 15px; color: #1C1C1C; line-height: 1.6; }
              .message-box { background: #FAF7F2; border-left: 3px solid #7A1B1B; padding: 16px 20px; border-radius: 4px; }
              .footer { border-top: 1px solid #E0D8CC; padding: 20px 40px; text-align: center; }
              .footer p { font-size: 11px; color: #8A8A8A; font-family: Arial, sans-serif; margin: 0; }
            </style>
          </head>
          <body>
            <div class="wrap">
              <div class="header">
                <h1>Juthika by Momita</h1>
                <p>New Customer Enquiry</p>
              </div>
              <div class="body">
                <div class="field">
                  <div class="label">Product</div>
                  <div class="value">${productName || 'General Enquiry'}</div>
                </div>
                <div class="field">
                  <div class="label">From</div>
                  <div class="value">${name}</div>
                </div>
                <div class="field">
                  <div class="label">Email</div>
                  <div class="value">${email}</div>
                </div>
                ${phone ? `<div class="field"><div class="label">Phone</div><div class="value">${phone}</div></div>` : ''}
                <div class="field">
                  <div class="label">Enquiry Type</div>
                  <div class="value">${enquiryType || 'General Enquiry'}</div>
                </div>
                <div class="field">
                  <div class="label">Message</div>
                  <div class="message-box value">${message.replace(/\n/g, '<br/>')}</div>
                </div>
              </div>
              <div class="footer">
                <p>Reply directly to this email to respond to ${name}.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[contact] Resend error:', err)
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 })
  }
}
