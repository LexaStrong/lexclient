import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { to, name, subject, message } = body;

    // 1. Validate required fields
    if (!to || typeof to !== 'string' || !to.trim()) {
      return NextResponse.json(
        { success: false, error: 'Recipient email ("to") is required.' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(to.trim())) {
      return NextResponse.json(
        { success: false, error: 'Invalid recipient email format.' },
        { status: 400 }
      );
    }

    if (!subject || typeof subject !== 'string' || !subject.trim()) {
      return NextResponse.json(
        { success: false, error: 'Email subject is required.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json(
        { success: false, error: 'Email message content is required.' },
        { status: 400 }
      );
    }

    // 2. Check API Key
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey || resendApiKey.includes('your_api_key')) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Resend API key is not configured on the server. Please set RESEND_API_KEY in .env.local' 
        },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);
    const recipientName = name?.trim() || 'Valued Client';
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // 3. Plain-text version
    const textContent = `Hello ${recipientName},\n\n${cleanMessage}\n\n---\nLextech Solutions\nTechnology that works. Partners you can trust.\nAccra, Ghana | info@lextechgh.com`;

    // 4. HTML version (Clean, responsive branded email layout)
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${cleanSubject}</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #334155;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background-color: #0f172a; padding: 28px 32px; text-align: left;">
                      <div style="font-size: 18px; font-weight: 700; color: #ffffff; letter-spacing: -0.5px;">
                        LEXTECH SOLUTIONS
                      </div>
                      <div style="font-size: 12px; color: #94a3b8; margin-top: 4px;">
                        Technology that works. Partners you can trust.
                      </div>
                    </td>
                  </tr>

                  <!-- Main Content -->
                  <tr>
                    <td style="padding: 32px 32px 24px 32px;">
                      <h2 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 700; color: #0f172a;">
                        Hello ${recipientName},
                      </h2>
                      
                      <div style="font-size: 15px; line-height: 1.7; color: #334155; white-space: pre-line;">
                        ${cleanMessage}
                      </div>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f8fafc; padding: 24px 32px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; line-height: 1.6;">
                      <div><strong>Lextech Solutions</strong> · Accra, Ghana</div>
                      <div style="margin-top: 4px;">
                        Email: <a href="mailto:info@lextechgh.com" style="color: #2563eb; text-decoration: none;">info@lextechgh.com</a> · WhatsApp: <a href="https://wa.me/233535548343" style="color: #16a34a; text-decoration: none;">+233 53 554 8343</a>
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // 5. Dispatch email via Resend SDK
    const { data, error } = await resend.emails.send({
      from: 'Lextech Solutions <onboarding@resend.dev>',
      to: [to.trim()],
      subject: cleanSubject,
      text: textContent,
      html: htmlContent,
    });

    if (error) {
      console.error('Resend API Error:', error);
      return NextResponse.json(
        { 
          success: false, 
          error: error.message || 'Failed to send email through Resend.',
          details: error 
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Email sent successfully.',
        id: data?.id,
        to: to.trim(),
        subject: cleanSubject,
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error('Email Route Unexpected Error:', err);
    const errorMessage = err instanceof Error ? err.message : 'Internal server error while sending email.';
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
