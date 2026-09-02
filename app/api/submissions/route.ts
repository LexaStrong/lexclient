import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { Resend } from 'resend';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.fullName || !data.email || (!data.primaryGoal && (!data.goals || data.goals.length === 0))) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const resend = (resendApiKey && !resendApiKey.includes('your_api_key') && !resendApiKey.includes('YOUR_RESEND_KEY')) 
      ? new Resend(resendApiKey) 
      : null;

    if (!resend) {
      console.warn("⚠️ Skipping email notification: RESEND_API_KEY is not configured in .env.local");
    }

    const hasSupabaseConfig = 
      Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && 
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder") &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("placeholder"));

    const goalsList = Array.isArray(data.goals) && data.goals.length > 0
      ? data.goals
      : (data.primaryGoal ? [data.primaryGoal] : ["brochure"]);

    const primaryGoal = data.primaryGoal || goalsList[0] || "Custom Project";

    let rowId = crypto.randomUUID();
    let createdAt = new Date().toISOString();
    const referenceNumber = `LEX-2026-${rowId.slice(0, 8).toUpperCase()}`;

    if (hasSupabaseConfig) {
      // 1. Save to Supabase and retrieve generated row (using server admin client)
      const { data: insertedRow, error: dbError } = await supabaseAdmin
        .from('submissions')
        .insert([
          {
            reference_number: referenceNumber,
            full_name: data.fullName,
            email: data.email,
            business_name: data.businessName || '',
            primary_goal: primaryGoal,
            budget_band: data.budgetBand,
            target_date: data.dateFlexible ? 'Flexible' : data.targetDate,
            raw_data: {
              ...data,
              goals: goalsList,
              primaryGoal,
            },
          }
        ])
        .select('id, created_at')
        .single();

      if (dbError) {
        console.error("Supabase Error:", dbError);
        return NextResponse.json({ 
          error: `Database error: ${dbError.message || dbError.details || "Failed to save submission."}` 
        }, { status: 500 });
      }

      if (insertedRow?.id) {
        rowId = insertedRow.id;
      }
      if (insertedRow?.created_at) {
        createdAt = insertedRow.created_at;
      }
    } else {
      console.warn("⚠️ No Supabase credentials configured in .env.local. Running in local demo mode.");
    }

    // 2. Send Emails via Resend (if configured)
    if (resend) {
      // 2A. Team Alert Email
      try {
        await resend.emails.send({
          from: 'Lextech Portal <onboarding@resend.dev>',
          to: ['lextechgh@gmail.com'],
          subject: `[${referenceNumber}] New Inquiry: ${data.businessName || data.fullName}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #0f172a; padding: 24px; color: #ffffff;">
                <p style="margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8;">Lextech Solutions Portal</p>
                <h1 style="margin: 6px 0 0 0; font-size: 20px; font-weight: 700; color: #ffffff;">New Project Discovery Received</h1>
                <p style="margin: 6px 0 0 0; font-size: 13px; color: #38bdf8; font-weight: 600;">Reference: ${referenceNumber}</p>
              </div>
              
              <div style="padding: 24px;">
                <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                  <h3 style="margin-top: 0; font-size: 14px; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px;">Client Contact</h3>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Name:</strong> ${data.fullName}</p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Email:</strong> <a href="mailto:${data.email}" style="color: #2563eb;">${data.email}</a></p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Phone / WhatsApp:</strong> <a href="https://wa.me/${(data.phone || '').replace(/[^0-9]/g, '')}" style="color: #16a34a;">${data.phone || 'Not provided'}</a></p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Business:</strong> ${data.businessName || 'N/A'}</p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Location:</strong> ${data.location || 'N/A'}</p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Preferred Contact:</strong> ${data.preferredContact || 'Email / WhatsApp'}</p>
                </div>

                <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                  <h3 style="margin-top: 0; font-size: 14px; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px;">Project Scope</h3>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Objectives:</strong> ${goalsList.join(", ")}</p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Budget Band:</strong> ${data.budgetBand || 'Not specified'}</p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Timeline:</strong> ${data.dateFlexible ? 'Flexible' : (data.targetDate || 'Flexible')}</p>
                  <p style="margin: 4px 0; font-size: 13px;"><strong>Design Style:</strong> ${data.stylePreference || 'Not specified'}</p>
                </div>

                <div style="margin-top: 24px; text-align: center;">
                  <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://lexclient-zeta.vercel.app'}/admin" style="display: inline-block; background-color: #0f172a; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600;">
                    Open Admin Dashboard →
                  </a>
                </div>
              </div>
            </div>
          `
        });
      } catch (teamEmailErr) {
        console.error("Error sending team notification email:", teamEmailErr);
      }

      // 2B. Client Confirmation Email
      try {
        await resend.emails.send({
          from: 'Lextech Solutions <onboarding@resend.dev>',
          to: [data.email],
          subject: `We received your project discovery [${referenceNumber}] | Lextech Solutions`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
              <div style="background-color: #0f172a; padding: 28px 24px; color: #ffffff; text-align: center;">
                <div style="display: inline-block; width: 40px; height: 40px; line-height: 40px; border-radius: 8px; background-color: #2563eb; color: #ffffff; font-weight: bold; font-size: 20px; margin-bottom: 12px;">L</div>
                <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff;">Project Request Received!</h1>
                <p style="margin: 8px 0 0 0; font-size: 13px; color: #94a3b8;">Thank you for trusting Lextech Solutions with your project.</p>
              </div>

              <div style="padding: 24px 28px; line-height: 1.6; color: #334155; font-size: 14px;">
                <p>Hello <strong>${data.fullName}</strong>,</p>
                <p>We've successfully received your project discovery details for <strong>${data.businessName || 'your business'}</strong>.</p>
                
                <div style="background-color: #f1f5f9; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 4px; margin: 20px 0;">
                  <span style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px;">Your Tracking Reference</span>
                  <div style="font-size: 18px; font-weight: bold; color: #0f172a; margin-top: 2px;">${referenceNumber}</div>
                </div>

                <h3 style="font-size: 15px; color: #0f172a; margin-top: 24px; margin-bottom: 8px;">What happens next?</h3>
                <ol style="padding-left: 20px; margin: 0; color: #475569;">
                  <li style="margin-bottom: 8px;"><strong>Review:</strong> Our technical team will review your requirements against our technology blueprints.</li>
                  <li style="margin-bottom: 8px;"><strong>Discovery Follow-up:</strong> We will reach out via <strong>${data.preferredContact || 'Email or WhatsApp'}</strong> within 1 business day.</li>
                  <li style="margin-bottom: 8px;"><strong>Custom Scope:</strong> We'll present a tailored solution architecture and transparent quote.</li>
                </ol>

                <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #64748b;">
                  <p style="margin: 0 0 4px 0;">Need immediate assistance? Chat with us directly on WhatsApp:</p>
                  <p style="margin: 0;"><a href="https://wa.me/233535548343?text=Hi%20Lextech%2C%20I'm%20following%20up%20on%20my%20submission%20${referenceNumber}" style="color: #16a34a; font-weight: bold; text-decoration: none;">+233 53 554 8343 (WhatsApp)</a> · <a href="mailto:info@lextechgh.com" style="color: #2563eb; text-decoration: none;">info@lextechgh.com</a></p>
                </div>
              </div>

              <div style="background-color: #f8fafc; padding: 16px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0;">
                Lextech Solutions · Accra, Ghana · Technology that works. Partners you can trust.
              </div>
            </div>
          `
        });
      } catch (clientEmailErr) {
        console.error("Error sending client confirmation email:", clientEmailErr);
      }
    }

    return NextResponse.json({
      success: true,
      id: rowId,
      referenceNumber,
      createdAt,
    });
  } catch (error) {
    console.error("Submission API Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  const expectedSecret = process.env.TEAM_API_SECRET || "lextech_secure_team_token_2026";

  if (!secret || secret !== expectedSecret) {
    return NextResponse.json({ error: "Wrong Password." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || supabaseUrl.includes("placeholder") || !serviceRoleKey || serviceRoleKey.includes("placeholder")) {
    return NextResponse.json({ 
      enquiries: [],
      warning: "Supabase is not configured yet in .env.local"
    });
  }

  const { createClient } = await import('@supabase/supabase-js');
  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

  const { data, error } = await supabaseAdmin
    .from('submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiries: data || [] });
}

