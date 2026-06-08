import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const resendApiKey = process.env.RESEND_API_KEY;
    const resend = (resendApiKey && resendApiKey !== 're_YOUR_RESEND_KEY_HERE') 
      ? new Resend(resendApiKey) 
      : null;

    if (!resend) {
      console.warn("⚠️ Skipping email notification: RESEND_API_KEY is not configured in .env.local");
    }

    // 1. Save to Supabase
    const { error: dbError } = await supabase
      .from('submissions')
      .insert([
        {
          full_name: data.fullName,
          email: data.email,
          business_name: data.businessName || '',
          primary_goal: data.primaryGoal,
          budget_band: data.budgetBand,
          target_date: data.dateFlexible ? 'Flexible' : data.targetDate,
          raw_data: data, // JSONB column to store all wizard data
        }
      ]);

    if (dbError) {
      console.error("Supabase Error:", dbError);
      return NextResponse.json({ error: "Failed to save submission." }, { status: 500 });
    }

    // 2. Send Email via Resend (if configured)
    if (resend) {
      try {
        await resend.emails.send({
          from: 'onboarding@resend.dev',
          to: 'lextechgh@gmail.com',
          subject: `New Project Inquiry: ${data.businessName || data.fullName}`,
          html: `
            <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
              <h1 style="color: #1e40af;">New Project Inquiry</h1>
              <p>You have a new submission from the LexClient Portal.</p>
              
              <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-top: 20px;">
                <h3 style="margin-top: 0;">Contact Details</h3>
                <p><strong>Name:</strong> ${data.fullName}</p>
                <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
                <p><strong>Phone:</strong> ${data.phone}</p>
                <p><strong>Business:</strong> ${data.businessName}</p>
                <p><strong>Location:</strong> ${data.location}</p>
                ${data.socialTag ? `<p><strong>Social Media:</strong> ${data.socialTag}</p>` : ''}
                <p><strong>Preferred Contact:</strong> ${data.preferredContact}</p>
              </div>

              <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-top: 20px;">
                <h3 style="margin-top: 0;">Project Overview</h3>
                <p><strong>Goal:</strong> ${data.primaryGoal}</p>
                <p><strong>Budget:</strong> ${data.budgetBand}</p>
                <p><strong>Timeline:</strong> ${data.dateFlexible ? 'Flexible' : data.targetDate}</p>
                <p><strong>Style Preference:</strong> ${data.stylePreference}</p>
              </div>

              <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-top: 20px;">
                <h3 style="margin-top: 0;">Raw Data (All Answers)</h3>
                <pre style="background-color: #e2e8f0; padding: 15px; border-radius: 4px; overflow-x: auto; font-size: 12px;">${JSON.stringify(data, null, 2)}</pre>
              </div>
            </div>
          `
        });
      } catch (emailError) {
        console.error("Resend Error:", emailError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Submission API Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  // Simple security check: require a secret token in the URL to view leads
  // Example: /api/submissions?secret=my_team_password
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  if (secret !== process.env.TEAM_API_SECRET) {
    return NextResponse.json({ error: "Unauthorized. Missing or invalid secret token." }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    return NextResponse.json({ error: "Missing SUPABASE_SERVICE_ROLE_KEY in .env.local" }, { status: 500 });
  }

  // Create an admin client to bypass the Row-Level Security (RLS) we set earlier
  const { createClient } = await import('@supabase/supabase-js');
  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

  const { data, error } = await supabaseAdmin
    .from('submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiries: data });
}
